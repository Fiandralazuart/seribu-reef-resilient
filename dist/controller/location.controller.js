"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const response_1 = __importDefault(require("../utils/response"));
const prisma_1 = require("../utils/prisma");
const location_validate_1 = require("../validation/location.validate");
const marine_service_1 = require("../services/marine.service");
exports.default = {
    // CREATE LOCATION
    async createLocation(req, res) {
        try {
            // 1. Validasi input menggunakan Zod
            const data = location_validate_1.createLocationSchema.parse(req.body);
            // 2. Cari wilayah perairan BMKG berdasarkan koordinat
            const marineArea = (0, marine_service_1.findMarineArea)(Number(data.latitude), Number(data.longitude));
            if (!marineArea) {
                return response_1.default.error(res, new Error("Wilayah perairan BMKG tidak ditemukan"), "Failed to determine BMKG marine area");
            }
            // 3. Simpan lokasi beserta kode perairan BMKG
            const result = await prisma_1.prisma.location.create({
                data: {
                    address: data.address,
                    latitude: data.latitude,
                    longitude: data.longitude,
                    bmkgMarineCode: marineArea.code,
                },
            });
            // 4. Sinkronkan forecast BMKG
            let forecastSynced = false;
            try {
                await (0, marine_service_1.syncMarineForecast)(marineArea.code);
                forecastSynced = true;
            }
            catch (syncError) {
                console.error("Failed to sync marine forecast:", syncError);
            }
            // 5. Kembalikan data lokasi dan informasi wilayah BMKG
            return response_1.default.created(res, {
                ...result,
                marineArea: {
                    code: marineArea.code,
                    name: marineArea.name,
                    distanceKm: marineArea.distanceKm,
                    method: marineArea.method,
                },
                forecastSynced,
            }, "Location created successfully");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to create location");
        }
    },
    // GET ALL LOCATIONS
    async getAllLocations(req, res) {
        try {
            const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
            const page = Math.max(1, Number.parseInt(String(req.query.page ?? "1"), 10) || 1);
            const limit = Math.min(100, Math.max(1, Number.parseInt(String(req.query.limit ?? "10"), 10) || 10));
            const where = {};
            if (search) {
                where.OR = [
                    {
                        address: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                ];
            }
            const [data, totalData] = await Promise.all([
                prisma_1.prisma.location.findMany({
                    where,
                    orderBy: {
                        createdAt: "desc",
                    },
                    skip: (page - 1) * limit,
                    take: limit,
                }),
                prisma_1.prisma.location.count({
                    where,
                }),
            ]);
            return response_1.default.success(res, {
                data,
                pagination: {
                    page,
                    limit,
                    totalData,
                    totalPage: Math.ceil(totalData / limit),
                },
            }, "Locations retrieved successfully");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to retrieve locations");
        }
    },
    // GET LOCATION BY ID
    async getLocationById(req, res) {
        try {
            const { id } = location_validate_1.locationIdSchema.parse(req.params);
            const result = await prisma_1.prisma.location.findUnique({
                where: {
                    id,
                },
                include: {
                    weatherLogs: {
                        orderBy: {
                            recordedAt: "desc",
                        },
                        take: 5,
                    },
                    tourismSites: true,
                },
            });
            if (!result) {
                return response_1.default.notFound(res, "Location not found");
            }
            return response_1.default.success(res, result, "Location retrieved successfully");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to retrieve location");
        }
    },
    // UPDATE LOCATION
    async updateLocation(req, res) {
        try {
            const { id } = location_validate_1.locationIdSchema.parse(req.params);
            const data = location_validate_1.updateLocationSchema.parse(req.body);
            const updateData = {};
            if (data.address !== undefined) {
                updateData.address = data.address;
            }
            if (data.latitude !== undefined) {
                updateData.latitude = data.latitude;
            }
            if (data.longitude !== undefined) {
                updateData.longitude = data.longitude;
            }
            const result = await prisma_1.prisma.location.update({
                where: {
                    id,
                },
                data: updateData,
            });
            return response_1.default.success(res, result, "Location updated successfully");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to update location");
        }
    },
    // DELETE LOCATION
    async deleteLocation(req, res) {
        try {
            const { id } = location_validate_1.locationIdSchema.parse(req.params);
            const location = await prisma_1.prisma.location.findUnique({
                where: {
                    id,
                },
                include: {
                    _count: {
                        select: {
                            weatherLogs: true,
                            tourismSites: true,
                        },
                    },
                },
            });
            if (!location) {
                return response_1.default.notFound(res, "Location not found");
            }
            if (location._count.weatherLogs > 0 || location._count.tourismSites > 0) {
                return response_1.default.error(res, new Error("Location still has related data"), "Cannot delete location that has weather logs or tourism sites");
            }
            const result = await prisma_1.prisma.location.delete({
                where: {
                    id,
                },
            });
            return response_1.default.success(res, result, "Location deleted successfully");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to delete location");
        }
    },
};
//# sourceMappingURL=location.controller.js.map