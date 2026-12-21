"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const response_1 = __importDefault(require("../utils/response"));
const prisma_1 = require("../utils/prisma");
const reverseGeocode_1 = __importDefault(require("../utils/reverseGeocode"));
const findBMKGArea_1 = __importDefault(require("../utils/findBMKGArea"));
const validateBMKGArearCode_1 = __importDefault(require("../utils/validateBMKGArearCode"));
exports.default = {
    // Reverse geocoding berdasarkan koordinat Location
    async geocodeLocation(req, res) {
        try {
            const locationId = req.params.locationId;
            if (typeof locationId !== "string" || !locationId.trim()) {
                return response_1.default.error(res, null, "Location ID tidak valid");
            }
            // 1. Ambil lokasi dari database
            const location = await prisma_1.prisma.location.findUnique({
                where: {
                    id: locationId,
                },
            });
            if (!location) {
                return response_1.default.error(res, null, "Location tidak ditemukan");
            }
            // 2. Konversi koordinat menjadi number
            const latitude = Number(location.latitude);
            const longitude = Number(location.longitude);
            if (!Number.isFinite(latitude) ||
                !Number.isFinite(longitude) ||
                latitude < -90 ||
                latitude > 90 ||
                longitude < -180 ||
                longitude > 180) {
                return response_1.default.error(res, null, "Koordinat tidak valid");
            }
            // 3. Reverse geocoding menggunakan Nominatim
            const geocoded = await (0, reverseGeocode_1.default)(latitude, longitude);
            console.log("[DEBUG] Coordinates:", {
                latitude,
                longitude,
            });
            const address = geocoded.address;
            if (!address) {
                return response_1.default.error(res, null, "Informasi wilayah tidak ditemukan");
            }
            const village = address.village ?? address.hamlet ?? null;
            const district = address.subdistrict ??
                address.city_district ??
                address.municipality ??
                address.town ??
                null;
            const regency = address.city ?? address.county ?? null;
            console.log("[DEBUG] Village:", village);
            console.log("[DEBUG] District:", district);
            console.log("[DEBUG] Regency:", regency);
            console.log("Geocoded display name:", geocoded.display_name);
            console.log("Geocoded address:", geocoded.address);
            console.log("Village:", village);
            console.log("Regency:", regency);
            if (!village || !regency) {
                return response_1.default.error(res, null, "Nama desa atau kabupaten tidak ditemukan dari hasil geocoding");
            }
            // 5. Cari kode adm4 secara dinamis di database lokal
            const bmkgArea = await (0, findBMKGArea_1.default)(village, regency);
            console.log("[DEBUG] BMKG area result:", bmkgArea);
            if (!bmkgArea) {
                return response_1.default.error(res, null, `Kode wilayah BMKG tidak ditemukan untuk ${village}, ${regency}`);
            }
            // 6. Validasi kode melalui API resmi BMKG
            const bmkgLocation = await (0, validateBMKGArearCode_1.default)(bmkgArea.adm4);
            // 7. Pastikan desa dan kabupaten cocok dengan data BMKG
            const normalize = (value) => value
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .replace(/^(kabupaten|kab\.?|kota administrasi|kota)\s+/i, "")
                .replace(/\s+/g, "")
                .trim();
            const villageMatches = normalize(village) === normalize(bmkgLocation.desa ?? "");
            const regencyMatches = normalize(regency) === normalize(bmkgLocation.kotkab ?? "");
            console.log("[DEBUG] Validation BMKG:", {
                geocodedVillage: village,
                bmkgVillage: bmkgLocation.desa,
                normalizedGeocodedVillage: normalize(village),
                normalizedBmkgVillage: normalize(bmkgLocation.desa ?? ""),
                geocodedRegency: regency,
                bmkgRegency: bmkgLocation.kotkab,
                normalizedGeocodedRegency: normalize(regency),
                normalizedBmkgRegency: normalize(bmkgLocation.kotkab ?? ""),
                villageMatches,
                regencyMatches,
            });
            if (!villageMatches || !regencyMatches) {
                return response_1.default.error(res, null, "Wilayah hasil geocoding tidak cocok dengan kode BMKG");
            }
            // 8. Simpan kode BMKG ke database lokasi
            const updatedLocation = await prisma_1.prisma.location.update({
                where: {
                    id: location.id,
                },
                data: {
                    bmkgAreaCode: bmkgLocation.adm4,
                },
            });
            // 9. Kembalikan informasi lokasi
            return response_1.default.success(res, {
                locationId: updatedLocation.id,
                coordinates: {
                    latitude,
                    longitude,
                },
                address: geocoded.display_name ?? null,
                administrativeArea: {
                    village: address.village ?? null,
                    municipality: address.municipality ?? null,
                    town: address.town ?? null,
                    city: address.city ?? null,
                    county: address.county ?? null,
                    state: address.state ?? null,
                    postcode: address.postcode ?? null,
                    country: address.country ?? null,
                },
                bmkgArea: {
                    adm1: bmkgLocation.adm1,
                    adm2: bmkgArea.adm2,
                    adm3: bmkgArea.adm3,
                    adm4: updatedLocation.bmkgAreaCode,
                    province: bmkgLocation.provinsi,
                    regency: bmkgLocation.kotkab,
                    district: bmkgLocation.kecamatan,
                    village: bmkgLocation.desa,
                },
            }, "Location geocoded and BMKG area code saved successfully");
        }
        catch (error) {
            console.error("Reverse geocoding error:", error);
            return response_1.default.error(res, error, "Failed to reverse geocode location");
        }
    },
    // Mengambil data prakiraan cuaca dari BMKG
    async getWeatherFromBMKG(req, res) {
        try {
            const { adm4 } = req.query;
            if (typeof adm4 !== "string" || !adm4.trim()) {
                return response_1.default.error(res, null, "Parameter adm4 wajib diisi");
            }
            const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");
            url.searchParams.set("adm4", adm4);
            const result = await fetch(url, {
                signal: AbortSignal.timeout(15000),
            });
            if (!result.ok) {
                return response_1.default.error(res, null, `Gagal mengambil data dari BMKG: HTTP ${result.status}`);
            }
            const weatherData = await result.json();
            return response_1.default.success(res, weatherData, "Success to get weather data from BMKG");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to get weather data from BMKG");
        }
    },
    // Mengambil dan menyimpan prakiraan cuaca BMKG
    async syncWeatherFromBMKG(req, res) {
        try {
            const locationId = req.params.locationId;
            if (typeof locationId !== "string" || !locationId.trim()) {
                return response_1.default.error(res, null, "Location ID tidak valid");
            }
            // 1. Mengambil lokasi dari database
            const location = await prisma_1.prisma.location.findUnique({
                where: {
                    id: locationId,
                },
            });
            if (!location) {
                return response_1.default.error(res, null, "Location tidak ditemukan");
            }
            // 2. Memastikan kode wilayah BMKG tersedia
            if (!location.bmkgAreaCode) {
                return response_1.default.error(res, null, "Kode wilayah BMKG belum diatur untuk lokasi ini");
            }
            // 3. Mengambil prakiraan dari BMKG
            const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");
            url.searchParams.set("adm4", location.bmkgAreaCode);
            const result = await fetch(url, {
                signal: AbortSignal.timeout(15000),
            });
            if (!result.ok) {
                return response_1.default.error(res, null, `Gagal mengambil data BMKG: HTTP ${result.status}`);
            }
            const weatherData = (await result.json());
            // 4. Memeriksa struktur respons
            if (!Array.isArray(weatherData.data)) {
                return response_1.default.error(res, null, "Format data prakiraan BMKG tidak sesuai");
            }
            // BMKG mengelompokkan cuaca berdasarkan beberapa periode.
            // Kita gabungkan seluruh kelompok menjadi satu array.
            const forecasts = weatherData.data.flatMap((item) => {
                if (!Array.isArray(item.cuaca)) {
                    return [];
                }
                return item.cuaca.flat();
            });
            if (forecasts.length === 0) {
                return response_1.default.error(res, null, "Data prakiraan cuaca tidak ditemukan");
            }
            // Waktu pengambilan data dari BMKG
            const fetchedAt = new Date();
            let savedCount = 0;
            // 5. Menyimpan prakiraan ke WeatherLog
            for (const forecast of forecasts) {
                if (!forecast.datetime) {
                    continue;
                }
                const validAt = new Date(forecast.datetime);
                if (Number.isNaN(validAt.getTime())) {
                    continue;
                }
                // Suhu, kelembapan, dan kecepatan angin dari BMKG
                const temperature = forecast.t != null ? Number(forecast.t) : null;
                const humidity = forecast.hu != null ? Number(forecast.hu) : null;
                const windSpeed = forecast.ws != null ? Number(forecast.ws) : null;
                // Lewati data numerik yang tidak valid
                if ((temperature !== null && !Number.isFinite(temperature)) ||
                    (humidity !== null && !Number.isFinite(humidity)) ||
                    (windSpeed !== null && !Number.isFinite(windSpeed))) {
                    continue;
                }
                // Waktu penerbitan analisis jika tersedia
                const issuedAt = forecast.analysis_date
                    ? new Date(forecast.analysis_date)
                    : null;
                const validIssuedAt = issuedAt && !Number.isNaN(issuedAt.getTime()) ? issuedAt : null;
                const weatherLogData = {
                    temperature,
                    humidity,
                    windSpeed,
                    weatherCondition: forecast.weather_desc ?? null,
                    // API prakiraan cuaca umum tidak selalu menyediakan
                    // tinggi gelombang laut.
                    waveHeight: null,
                    recordedAt: validAt,
                    source: "BMKG Prakiraan Cuaca",
                    dataType: "FORECAST",
                    provider: "BMKG",
                    issuedAt: validIssuedAt,
                    validAt,
                    fetchedAt,
                };
                // Cari data prakiraan yang sudah tersimpan untuk
                // lokasi dan waktu berlaku yang sama.
                const existing = await prisma_1.prisma.weatherLog.findFirst({
                    where: {
                        locationId: location.id,
                        provider: "BMKG",
                        dataType: "FORECAST",
                        validAt,
                    },
                });
                if (existing) {
                    await prisma_1.prisma.weatherLog.update({
                        where: {
                            id: existing.id,
                        },
                        data: weatherLogData,
                    });
                }
                else {
                    await prisma_1.prisma.weatherLog.create({
                        data: {
                            locationId: location.id,
                            ...weatherLogData,
                        },
                    });
                }
                savedCount++;
            }
            return response_1.default.success(res, {
                locationId: location.id,
                locationName: location.address,
                provider: "BMKG",
                totalForecasts: forecasts.length,
                savedCount,
                fetchedAt,
            }, "Success to synchronize weather data from BMKG");
        }
        catch (error) {
            console.error("BMKG synchronization error:", error);
            return response_1.default.error(res, error, "Failed to synchronize weather data from BMKG");
        }
    },
    // Mengambil prakiraan cuaca BMKG berdasarkan lokasi
    async getForecast(req, res) {
        try {
            const locationId = req.params.locationId;
            // 1. Validasi ID lokasi
            if (typeof locationId !== "string" || !locationId.trim()) {
                return response_1.default.error(res, null, "Location ID tidak valid");
            }
            // 2. Ambil lokasi dari database
            const location = await prisma_1.prisma.location.findUnique({
                where: {
                    id: locationId,
                },
            });
            if (!location) {
                return response_1.default.error(res, null, "Location tidak ditemukan");
            }
            console.log("\n========== DEBUG GET FORECAST ==========");
            console.log("Location ID:", location.id);
            console.log("Address:", location.address);
            console.log("Latitude:", location.latitude);
            console.log("Longitude:", location.longitude);
            console.log("BMKG Area Code:", location.bmkgAreaCode);
            console.log("BMKG Marine Code:", location.bmkgMarineCode);
            console.log("========================================\n");
            // 3. Pastikan lokasi sudah memiliki kode BMKG
            const bmkgAreaCode = location.bmkgAreaCode;
            if (!bmkgAreaCode) {
                return response_1.default.error(res, null, "Kode wilayah BMKG belum tersedia. Jalankan geocoding terlebih dahulu.");
            }
            // 4. Request prakiraan cuaca ke API BMKG
            const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");
            url.searchParams.set("adm4", bmkgAreaCode);
            const result = await fetch(url, {
                headers: {
                    Accept: "application/json",
                },
                signal: AbortSignal.timeout(15000),
            });
            if (!result.ok) {
                throw new Error(`BMKG API HTTP ${result.status}`);
            }
            const bmkgData = (await result.json());
            // 5. Validasi respons BMKG
            if (bmkgData.lokasi?.adm4 !== bmkgAreaCode || !bmkgData.data?.length) {
                return response_1.default.error(res, null, "Data prakiraan cuaca BMKG tidak tersedia untuk lokasi ini");
            }
            // 6. Gabungkan prakiraan dari seluruh kelompok data
            const forecasts = bmkgData.data.flatMap((item) => (item.cuaca ?? []).flat());
            if (forecasts.length === 0) {
                return response_1.default.error(res, null, "Data prakiraan cuaca kosong");
            }
            // 7. Simpan prakiraan cuaca ke WeatherLog
            const fetchedAt = new Date();
            const weatherLogs = forecasts
                .filter((forecast) => forecast.local_datetime &&
                Number.isFinite(forecast.t) &&
                Number.isFinite(forecast.hu))
                .map((forecast) => {
                const validAt = new Date(`${forecast.local_datetime.replace(" ", "T")}+07:00`);
                const issuedAt = forecast.analysis_date
                    ? new Date(`${forecast.analysis_date.replace(" ", "T")}+07:00`)
                    : null;
                if (Number.isNaN(validAt.getTime())) {
                    return null;
                }
                return {
                    locationId: location.id,
                    temperature: forecast.t ?? null,
                    humidity: forecast.hu ?? null,
                    windSpeed: forecast.ws ?? null,
                    weatherCondition: forecast.weather_desc ?? null,
                    waveHeight: null,
                    recordedAt: validAt,
                    source: "BMKG",
                    dataType: "FORECAST",
                    provider: "BMKG",
                    issuedAt: issuedAt && !Number.isNaN(issuedAt.getTime()) ? issuedAt : null,
                    validAt,
                    fetchedAt,
                };
            })
                .filter((log) => log !== null);
            if (weatherLogs.length === 0) {
                return response_1.default.error(res, null, "Tidak ada data prakiraan cuaca valid untuk disimpan");
            }
            // Simpan atau perbarui prakiraan cuaca
            for (const log of weatherLogs) {
                const existingLog = await prisma_1.prisma.weatherLog.findFirst({
                    where: {
                        locationId: log.locationId,
                        validAt: log.validAt,
                        dataType: "FORECAST",
                        provider: "BMKG",
                    },
                });
                if (existingLog) {
                    await prisma_1.prisma.weatherLog.update({
                        where: {
                            id: existingLog.id,
                        },
                        data: {
                            temperature: log.temperature,
                            humidity: log.humidity,
                            windSpeed: log.windSpeed,
                            weatherCondition: log.weatherCondition,
                            issuedAt: log.issuedAt,
                            fetchedAt: log.fetchedAt,
                            source: log.source,
                        },
                    });
                }
                else {
                    await prisma_1.prisma.weatherLog.create({
                        data: log,
                    });
                }
            }
            // 7. Kembalikan prakiraan cuaca
            return response_1.default.success(res, {
                locationId: location.id,
                locationAddress: location.address,
                coordinates: {
                    latitude: Number(location.latitude),
                    longitude: Number(location.longitude),
                },
                bmkgArea: bmkgData.lokasi,
                forecastCount: forecasts.length,
                forecasts,
                source: "BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)",
            }, "Prakiraan cuaca berhasil diambil");
        }
        catch (error) {
            console.error("Get weather forecast error:", error);
            return response_1.default.error(res, error, "Gagal mengambil prakiraan cuaca BMKG");
        }
    },
};
//# sourceMappingURL=weather.controller.js.map