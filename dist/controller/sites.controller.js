"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const response_1 = __importDefault(require("../utils/response"));
const sites_validation_1 = require("../validation/sites.validation");
const prisma_1 = require("../utils/prisma");
const weather_service_1 = require("../services/weather.service");
const marine_service_1 = require("../services/marine.service");
const bigAdministrative_service_1 = require("../services/bigAdministrative.service");
exports.default = {
    async createSites(req, res) {
        try {
            const io = req.app.get("io");
            const validation = sites_validation_1.createTourismSiteSchema.safeParse(req.body);
            if (!validation.success) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: validation.error.issues,
                });
            }
            const data = validation.data;
            const normalizeTime = (value) => {
                if (!value)
                    return null;
                const normalized = value.length === 5 ? `${value}:00` : value;
                return new Date(`1970-01-01T${normalized}Z`);
            };
            // 1. Buat lokasi dan tempat wisata.
            // 1. Tentukan wilayah perairan berdasarkan koordinat.
            const marineArea = (0, marine_service_1.findMarineArea)(Number(data.latitude), Number(data.longitude));
            if (!marineArea) {
                return res.status(422).json({
                    message: "Wilayah perairan BMKG tidak ditemukan",
                });
            }
            // 2. Buat lokasi dan tempat wisata.
            const result = await prisma_1.prisma.$transaction(async (tx) => {
                const location = await tx.location.create({
                    data: {
                        address: data.address ?? null,
                        latitude: data.latitude,
                        longitude: data.longitude,
                        bmkgMarineCode: marineArea.code,
                    },
                });
                const tourismSite = await tx.tourismSite.create({
                    data: {
                        locationId: location.id,
                        name: data.name,
                        category: data.category,
                        description: data.description ?? null,
                        imageUrl: data.imageUrl ?? null,
                        status: data.status,
                        operationalStatus: data.operationalStatus,
                        capacityLimit: data.capacityLimit ?? null,
                        openingTime: normalizeTime(data.openingTime),
                        closingTime: normalizeTime(data.closingTime),
                    },
                    include: {
                        location: true,
                    },
                });
                return tourismSite;
            });
            console.log("Teest weather");
            // 2. Ambil prakiraan cuaca.
            // Jika gagal, tempat wisata tetap berhasil dibuat.
            let weather = null;
            let weatherError = null;
            try {
                await (0, weather_service_1.geocodeLocationById)(result.location.id);
                weather = await (0, weather_service_1.syncForecastByLocationId)(result.location.id);
            }
            catch (error) {
                console.error("Gagal mengambil cuaca:", error);
                weatherError =
                    error instanceof Error ? error.message : "Gagal mengambil data cuaca";
            }
            // 3. Ambil prakiraan maritim jika kode wilayah tersedia.
            let marine = null;
            let marineError = null;
            try {
                await (0, marine_service_1.syncMarineForecast)(marineArea.code);
                marine = await (0, marine_service_1.getMarineForecastByAreaCode)(marineArea.code);
                if (!marine) {
                    marineError = "Data prakiraan maritim belum tersedia di database";
                }
            }
            catch (error) {
                console.error("Gagal mengambil data maritim:", error);
                marineError =
                    error instanceof Error ? error.message : "Gagal mengambil data maritim";
            }
            // 3. Ambil kembali tempat wisata beserta lokasi terbaru.
            const updatedSite = await prisma_1.prisma.tourismSite.findUnique({
                where: {
                    id: result.id,
                },
                include: {
                    location: true,
                },
            });
            const responseData = {
                tourismSite: updatedSite ?? result,
                weather,
                weatherError,
                marine,
                marineError,
            };
            console.log(responseData);
            // 4. Kirim event realtime.
            io.emit("tourismSiteCreated", responseData);
            // 5. Kirim response.
            return response_1.default.created(res, responseData);
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to create tourism site");
        }
    },
    async getAllSites(req, res) {
        try {
            const io = req.app.get("io");
            const page = Math.max(1, Number(req.query.page ?? 1));
            const limit = Math.max(1, Number(req.query.limit ?? 10));
            const search = String(req.query.search ?? "");
            const skip = (page - 1) * limit;
            const where = {};
            if (search) {
                where.OR = [
                    {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                ];
            }
            // 1. Ambil tempat wisata dan lokasinya.
            const [sites, totalData] = await Promise.all([
                prisma_1.prisma.tourismSite.findMany({
                    where,
                    skip,
                    take: limit,
                    orderBy: {
                        createdAt: "desc",
                    },
                    include: {
                        location: true,
                    },
                }),
                prisma_1.prisma.tourismSite.count({
                    where,
                }),
            ]);
            // 2. Tentukan rentang pencarian prakiraan cuaca.
            const now = Date.now();
            const startTime = new Date(now - 24 * 60 * 60 * 1000);
            const endTime = new Date(now + 72 * 60 * 60 * 1000);
            // 3. Ambil prakiraan cuaca untuk semua lokasi pada halaman ini.
            const locationIds = sites.map((site) => site.locationId);
            const weatherLogs = locationIds.length
                ? await prisma_1.prisma.weatherLog.findMany({
                    where: {
                        locationId: {
                            in: locationIds,
                        },
                        dataType: "FORECAST",
                        provider: "BMKG",
                        validAt: {
                            not: null,
                            gte: startTime,
                            lte: endTime,
                        },
                    },
                    orderBy: {
                        validAt: "asc",
                    },
                })
                : [];
            // 4. Pilih prakiraan dengan waktu paling dekat untuk setiap lokasi.
            const nearestWeatherByLocation = new Map();
            for (const weather of weatherLogs) {
                if (!weather.validAt)
                    continue;
                const existing = nearestWeatherByLocation.get(weather.locationId);
                if (!existing || !existing.validAt) {
                    nearestWeatherByLocation.set(weather.locationId, weather);
                    continue;
                }
                const currentDifference = Math.abs(weather.validAt.getTime() - now);
                const existingDifference = Math.abs(existing.validAt.getTime() - now);
                if (currentDifference < existingDifference) {
                    nearestWeatherByLocation.set(weather.locationId, weather);
                }
            }
            // 5. Gabungkan tempat wisata dengan prakiraan cuacanya.
            const data = sites.map((site) => {
                const weather = nearestWeatherByLocation.get(site.locationId);
                return {
                    ...site,
                    weather: weather
                        ? {
                            temperature: weather.temperature != null ? Number(weather.temperature) : null,
                            humidity: weather.humidity != null ? Number(weather.humidity) : null,
                            windSpeed: weather.windSpeed != null ? Number(weather.windSpeed) : null,
                            weatherCondition: weather.weatherCondition,
                            validAt: weather.validAt,
                            provider: weather.provider,
                            dataType: weather.dataType,
                        }
                        : null,
                };
            });
            // 6. Kirim data melalui Socket.IO.
            io.emit("getAllSites", data);
            // 7. Kirim response HTTP.
            return response_1.default.success(res, {
                data,
                meta: {
                    page,
                    limit,
                    totalData,
                    totalPage: Math.ceil(totalData / limit),
                },
            }, "Successfully retrieved tourism sites");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to get all sites");
        }
    },
    async getOneSites(req, res) {
        try {
            const io = req.app.get("io");
            const { id } = req.params;
            if (!id || Array.isArray(id)) {
                return response_1.default.notFound(res, "Invalid ID");
            }
            // 1. Ambil tempat wisata beserta lokasinya.
            const result = await prisma_1.prisma.tourismSite.findUnique({
                where: {
                    id,
                },
                include: {
                    location: true,
                },
            });
            if (!result) {
                return response_1.default.notFound(res, "Data not found");
            }
            // 2. Tentukan rentang waktu pencarian prakiraan.
            const now = Date.now();
            const startTime = new Date(now - 24 * 60 * 60 * 1000);
            const endTime = new Date(now + 72 * 60 * 60 * 1000);
            // 3. Ambil prakiraan cuaca terdekat dari database.
            const weatherLogs = await prisma_1.prisma.weatherLog.findMany({
                where: {
                    locationId: result.locationId,
                    provider: "BMKG",
                    dataType: "FORECAST",
                    validAt: {
                        not: null,
                        gte: startTime,
                        lte: endTime,
                    },
                },
                orderBy: {
                    validAt: "asc",
                },
            });
            // 4. Pilih prakiraan dengan waktu paling dekat.
            const nearestWeather = weatherLogs
                .filter((weather) => weather.validAt !== null)
                .sort((a, b) => {
                const differenceA = Math.abs(a.validAt.getTime() - now);
                const differenceB = Math.abs(b.validAt.getTime() - now);
                return differenceA - differenceB;
            })[0];
            // 5. Gabungkan tempat wisata dengan data cuaca.
            const data = {
                ...result,
                weather: nearestWeather
                    ? {
                        temperature: nearestWeather.temperature != null
                            ? Number(nearestWeather.temperature)
                            : null,
                        humidity: nearestWeather.humidity != null
                            ? Number(nearestWeather.humidity)
                            : null,
                        windSpeed: nearestWeather.windSpeed != null
                            ? Number(nearestWeather.windSpeed)
                            : null,
                        weatherCondition: nearestWeather.weatherCondition,
                        validAt: nearestWeather.validAt,
                        provider: nearestWeather.provider,
                        dataType: nearestWeather.dataType,
                    }
                    : null,
            };
            // 6. Kirim event Socket.IO.
            io.emit("getOneSites", data);
            // 7. Kirim response HTTP.
            return response_1.default.success(res, data, "Successfully retrieved tourism site");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to retrieve tourism site");
        }
    },
    async updateSites(req, res) {
        try {
            const io = req.app.get("io");
            const { id } = req.params;
            // 1. Validasi ID
            if (!id || Array.isArray(id)) {
                return response_1.default.badRequest(res, "Invalid ID");
            }
            // 2. Validasi request body
            const validation = sites_validation_1.updateTourismSiteSchema.safeParse(req.body);
            if (!validation.success) {
                return response_1.default.badRequest(res, "Validation failed", validation.error.flatten().fieldErrors);
            }
            const data = validation.data;
            // 3. Ambil data tempat wisata beserta lokasinya
            const existingSite = await prisma_1.prisma.tourismSite.findUnique({
                where: { id },
                include: {
                    location: true,
                },
            });
            if (!existingSite) {
                return response_1.default.notFound(res, "Tourism site not found");
            }
            const locationId = existingSite.locationId;
            // 4. Tentukan koordinat yang akan digunakan
            const latitude = data.latitude !== undefined
                ? Number(data.latitude)
                : Number(existingSite.location.latitude);
            const longitude = data.longitude !== undefined
                ? Number(data.longitude)
                : Number(existingSite.location.longitude);
            // 5. Periksa apakah koordinat benar-benar berubah
            const coordinatesChanged = latitude !== Number(existingSite.location.latitude) ||
                longitude !== Number(existingSite.location.longitude);
            let bmkgAreaCode = existingSite.location.bmkgAreaCode;
            let bmkgMarineCode = existingSite.location.bmkgMarineCode;
            // 6. Cari kode wilayah BMKG jika koordinat berubah
            if (coordinatesChanged) {
                const [landArea, marineArea] = await Promise.all([
                    (0, bigAdministrative_service_1.findBMKGAreaByCoordinates)(latitude, longitude),
                    (0, marine_service_1.findMarineArea)(latitude, longitude),
                ]);
                bmkgAreaCode = landArea?.adm4 ?? null;
                bmkgMarineCode = marineArea?.code ?? null;
            }
            // 7. Siapkan perubahan data tempat wisata
            const updateData = {};
            if (data.name !== undefined) {
                updateData.name = data.name;
            }
            if (data.description !== undefined) {
                updateData.description = data.description;
            }
            if (data.category !== undefined) {
                updateData.category = data.category;
            }
            if (data.address !== undefined) {
                updateData.address = data.address;
            }
            if (data.imageUrl !== undefined) {
                updateData.imageUrl = data.imageUrl;
            }
            if (data.status !== undefined) {
                updateData.status = data.status;
            }
            if (data.operationalStatus !== undefined) {
                updateData.operationalStatus = data.operationalStatus;
            }
            if (data.capacityLimit !== undefined) {
                updateData.capacityLimit = data.capacityLimit;
            }
            if (data.openingTime !== undefined) {
                updateData.openingTime = data.openingTime
                    ? new Date(`1970-01-01T${data.openingTime}Z`)
                    : null;
            }
            if (data.closingTime !== undefined) {
                updateData.closingTime = data.closingTime
                    ? new Date(`1970-01-01T${data.closingTime}Z`)
                    : null;
            }
            // 8. Siapkan perubahan lokasi
            const locationData = {};
            if (data.latitude !== undefined) {
                locationData.latitude = latitude;
            }
            if (data.longitude !== undefined) {
                locationData.longitude = longitude;
            }
            if (coordinatesChanged) {
                locationData.bmkgAreaCode = bmkgAreaCode;
                locationData.bmkgMarineCode = bmkgMarineCode;
            }
            // 9. Simpan perubahan menggunakan transaksi
            await prisma_1.prisma.$transaction(async (tx) => {
                if (Object.keys(locationData).length > 0) {
                    await tx.location.update({
                        where: { id: locationId },
                        data: locationData,
                    });
                }
                await tx.tourismSite.update({
                    where: { id },
                    data: updateData,
                });
            });
            // 10. Sinkronisasi cuaca jika koordinat berubah
            const weatherSync = {
                land: "skipped",
                marine: "skipped",
            };
            if (coordinatesChanged) {
                if (bmkgAreaCode) {
                    try {
                        await (0, weather_service_1.syncForecastByLocationId)(locationId);
                        weatherSync.land = "success";
                    }
                    catch (error) {
                        weatherSync.land = "failed";
                        console.error("Land weather sync failed:", error);
                    }
                }
                else {
                    weatherSync.land = "failed";
                }
                if (bmkgMarineCode) {
                    try {
                        await (0, marine_service_1.syncMarineForecast)(bmkgMarineCode);
                        weatherSync.marine = "success";
                    }
                    catch (error) {
                        weatherSync.marine = "failed";
                        console.error("Marine weather sync failed:", error);
                    }
                }
                else {
                    weatherSync.marine = "failed";
                }
            }
            // 11. Ambil data terbaru setelah proses update
            const result = await prisma_1.prisma.tourismSite.findUnique({
                where: { id },
                include: {
                    location: true,
                },
            });
            if (!result) {
                return response_1.default.notFound(res, "Tourism site not found");
            }
            // 12. Emit event Socket.IO
            io.emit("updateSites", {
                ...result,
                weatherSync,
            });
            // 13. Response HTTP sesuai helper yang sudah ada
            return response_1.default.success(res, {
                ...result,
                weatherSync,
            }, "Success update sites");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to update tourism site");
        }
    },
    async deleteSites(req, res) {
        try {
            const io = req.app.get("io");
            const { id } = req.params;
            // 1. Validasi ID
            if (!id || Array.isArray(id)) {
                return response_1.default.badRequest(res, "Invalid ID");
            }
            // 2. Ambil site beserta informasi lokasinya
            const existingSite = await prisma_1.prisma.tourismSite.findUnique({
                where: { id },
                select: {
                    id: true,
                    name: true,
                    locationId: true,
                    location: {
                        select: {
                            bmkgMarineCode: true,
                        },
                    },
                    imageUrl: true,
                },
            });
            if (!existingSite) {
                return response_1.default.notFound(res, "Tourism site not found");
            }
            // 3. Hapus site dan data terkait dalam satu transaksi
            const result = await prisma_1.prisma.$transaction(async (tx) => {
                // Hapus tourism site
                const deletedSite = await tx.tourismSite.delete({
                    where: { id },
                });
                // Periksa apakah lokasi masih digunakan site lain
                const remainingSites = await tx.tourismSite.count({
                    where: {
                        locationId: existingSite.locationId,
                    },
                });
                let locationDeleted = false;
                let weatherLogsDeleted = 0;
                let marineAreaDeleted = false;
                let marineForecastsDeleted = 0;
                // 4. Hapus lokasi jika sudah tidak digunakan
                if (remainingSites === 0) {
                    // Hitung log cuaca sebelum cascade menghapusnya
                    weatherLogsDeleted = await tx.weatherLog.count({
                        where: {
                            locationId: existingSite.locationId,
                        },
                    });
                    await tx.location.delete({
                        where: {
                            id: existingSite.locationId,
                        },
                    });
                    locationDeleted = true;
                }
                // 5. Periksa apakah kode area laut masih digunakan lokasi lain
                const marineCode = existingSite.location.bmkgMarineCode;
                if (marineCode) {
                    const remainingLocations = await tx.location.count({
                        where: {
                            bmkgMarineCode: marineCode,
                        },
                    });
                    // 6. Hapus area laut hanya jika tidak digunakan lagi
                    if (remainingLocations === 0) {
                        const marineArea = await tx.marineArea.findUnique({
                            where: {
                                code: marineCode,
                            },
                            select: {
                                id: true,
                            },
                        });
                        if (marineArea) {
                            marineForecastsDeleted = await tx.marineForecast.count({
                                where: {
                                    areaId: marineArea.id,
                                },
                            });
                            await tx.marineArea.delete({
                                where: {
                                    id: marineArea.id,
                                },
                            });
                            marineAreaDeleted = true;
                        }
                    }
                }
                return {
                    ...deletedSite,
                    cleanup: {
                        locationDeleted,
                        weatherLogsDeleted,
                        marineAreaDeleted,
                        marineForecastsDeleted,
                    },
                };
            });
            // 7. Beri tahu client melalui Socket.IO
            io.emit("deleteSites", result);
            // 8. Response sesuai helper yang sudah tersedia
            return response_1.default.success(res, result, "Successfully deleted tourism site and cleaned up unused weather data");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to delete tourism site");
        }
    },
};
//# sourceMappingURL=sites.controller.js.map