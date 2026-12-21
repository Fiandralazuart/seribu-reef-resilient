"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMarineForecastByLocationId = exports.getMarineForecastController = exports.syncMarineForecastController = void 0;
exports.getOceanographic = getOceanographic;
exports.getOceanographicByLocation = getOceanographicByLocation;
const inaflows_service_1 = require("../services/inaflows.service");
const marine_service_1 = require("../services/marine.service");
const prisma_1 = require("../utils/prisma");
const syncMarineForecastController = async (req, res) => {
    try {
        const areaCode = req.params.areaCode;
        if (typeof areaCode !== "string" || !areaCode) {
            return res.status(400).json({
                success: false,
                message: "Kode wilayah maritim tidak valid",
            });
        }
        const result = await (0, marine_service_1.syncMarineForecast)(areaCode);
        return res.status(200).json({
            success: true,
            message: "Sinkronisasi data maritim berhasil",
            data: result,
        });
    }
    catch (error) {
        console.error("Gagal sinkronisasi data maritim:", error);
        return res.status(502).json({
            success: false,
            message: "Gagal mengambil atau menyimpan data maritim",
        });
    }
};
exports.syncMarineForecastController = syncMarineForecastController;
const getMarineForecastController = async (req, res) => {
    try {
        const { areaCode } = req.params;
        if (typeof areaCode !== "string" || !areaCode) {
            return res.status(400).json({
                success: false,
                message: "Kode wilayah maritim tidak valid",
            });
        }
        const data = await (0, marine_service_1.getMarineForecast)(areaCode);
        if (!data) {
            return res.status(404).json({
                success: false,
                message: "Wilayah maritim belum tersedia di database",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Data maritim berhasil diambil",
            data,
        });
    }
    catch (error) {
        console.error("Gagal mengambil data maritim:", error);
        return res.status(500).json({
            success: false,
            message: "Terjadi kesalahan saat mengambil data maritim",
        });
    }
};
exports.getMarineForecastController = getMarineForecastController;
const getMarineForecastByLocationId = async (req, res) => {
    try {
        const { locationId } = req.params;
        if (typeof locationId !== "string") {
            return res.status(400).json({
                success: false,
                message: "Parameter locationId tidak valid.",
            });
        }
        const location = await prisma_1.prisma.location.findUnique({
            where: { id: locationId },
        });
        if (!location) {
            return res.status(404).json({
                success: false,
                message: "Lokasi tidak ditemukan.",
            });
        }
        if (!location.bmkgMarineCode) {
            return res.status(404).json({
                success: false,
                message: "Kode wilayah laut BMKG belum tersedia.",
            });
        }
        await (0, marine_service_1.syncMarineForecast)(location.bmkgMarineCode);
        const marine = await (0, marine_service_1.getMarineForecastByAreaCode)(location.bmkgMarineCode);
        if (!marine) {
            return res.status(404).json({
                success: false,
                message: "Prakiraan cuaca laut belum tersedia.",
            });
        }
        return res.status(200).json({
            success: true,
            data: {
                marineArea: {
                    id: marine.id,
                    code: marine.code,
                    name: marine.name,
                    namaStasiun: marine.namaStasiun,
                    namaPrakirawan: marine.namaPrakirawan,
                    issued: marine.issued,
                    validFrom: marine.validFrom,
                    validTo: marine.validTo,
                },
                forecasts: marine.forecasts,
                forecastCount: marine.forecasts.length,
            },
        });
    }
    catch (error) {
        console.error("Gagal mengambil cuaca laut:", error);
        return res.status(500).json({
            success: false,
            message: "Gagal mengambil data cuaca laut.",
        });
    }
};
exports.getMarineForecastByLocationId = getMarineForecastByLocationId;
async function getOceanographic(req, res) {
    try {
        const latitude = Number(req.query.latitude);
        const longitude = Number(req.query.longitude);
        if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
            return res.status(400).json({
                message: "Latitude dan longitude harus valid",
            });
        }
        const data = await (0, inaflows_service_1.getOceanographicData)(latitude, longitude);
        return res.status(200).json({
            message: "Oceanographic data berhasil diambil",
            data,
        });
    }
    catch (error) {
        console.error("Oceanographic error:", error);
        return res.status(500).json({
            message: "Gagal mengambil data oceanographic",
        });
    }
}
async function getOceanographicByLocation(req, res) {
    try {
        const locationId = String(req.params.locationId);
        const location = await prisma_1.prisma.location.findUnique({
            where: {
                id: locationId,
            },
        });
        if (!location) {
            return res.status(404).json({
                message: "Lokasi tidak ditemukan",
            });
        }
        const oceanographicData = await (0, inaflows_service_1.getOceanographicData)(Number(location.latitude), Number(location.longitude));
        return res.status(200).json({
            message: "Oceanographic data berhasil diambil",
            location: {
                id: location.id,
                address: location.address,
                latitude: location.latitude,
                longitude: location.longitude,
            },
            data: oceanographicData,
        });
    }
    catch (error) {
        console.error("Get oceanographic data error:", error);
        return res.status(500).json({
            message: "Gagal mengambil oceanographic data",
        });
    }
}
//# sourceMappingURL=marine.controller.js.map