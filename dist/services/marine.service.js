"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMarineForecastByAreaCode = exports.getMarineForecast = exports.syncMarineForecast = void 0;
exports.findMarineArea = findMarineArea;
const prisma_1 = require("../utils/prisma");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const turf_1 = require("@turf/turf");
const BMKG_MARINE_BASE_URL = "https://maritim.bmkg.go.id/marine2026-data";
// Mengubah waktu BMKG menjadi Date yang merepresentasikan UTC.
const parseBMKGDate = (value) => {
    if (!value)
        return null;
    const normalized = value.trim().replace(" UTC", "Z").replace(" ", "T");
    const date = new Date(normalized);
    if (Number.isNaN(date.getTime())) {
        throw new Error(`Format waktu BMKG tidak valid: ${value}`);
    }
    return date;
};
const getBMKGData = async (areaCode) => {
    const response = await fetch(`${BMKG_MARINE_BASE_URL}/perairan/${encodeURIComponent(areaCode)}.json`, {
        signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
        throw new Error(`BMKG mengembalikan HTTP ${response.status}`);
    }
    const data = await response.json();
    if (!data ||
        typeof data !== "object" ||
        !("code" in data) ||
        !("name" in data) ||
        !("forecast_day1" in data)) {
        throw new Error("Struktur respons BMKG tidak sesuai");
    }
    const result = data;
    if (result.code !== areaCode) {
        throw new Error(`Kode wilayah respons BMKG tidak sesuai: ${result.code}`);
    }
    return result;
};
const syncMarineForecast = async (areaCode) => {
    const data = await getBMKGData(areaCode);
    // Simpan atau perbarui metadata wilayah.
    const area = await prisma_1.prisma.marineArea.upsert({
        where: {
            code: data.code,
        },
        update: {
            name: data.name,
            noSurat: data.no_surat ?? null,
            namaPrakirawan: data.nama_prakirawan ?? null,
            namaStasiun: data.nama_stasiun ?? null,
            alamatStasiun: data.alamat_stasiun ?? null,
            telpStasiun: data.telp_stasiun ?? null,
            emailStasiun: data.email_stasiun ?? null,
            issued: parseBMKGDate(data.issued),
            validFrom: parseBMKGDate(data.valid_from),
            validTo: parseBMKGDate(data.valid_to),
        },
        create: {
            code: data.code,
            name: data.name,
            noSurat: data.no_surat ?? null,
            namaPrakirawan: data.nama_prakirawan ?? null,
            namaStasiun: data.nama_stasiun ?? null,
            alamatStasiun: data.alamat_stasiun ?? null,
            telpStasiun: data.telp_stasiun ?? null,
            emailStasiun: data.email_stasiun ?? null,
            issued: parseBMKGDate(data.issued),
            validFrom: parseBMKGDate(data.valid_from),
            validTo: parseBMKGDate(data.valid_to),
        },
    });
    // Gabungkan semua kelompok prakiraan.
    const forecasts = [
        ...(data.forecast_day1 ?? []),
        ...(data["forecast_day2-4"] ?? []),
    ];
    if (forecasts.length === 0) {
        throw new Error("BMKG tidak mengembalikan data prakiraan");
    }
    // Periksa waktu dan duplikasi sebelum menyimpan.
    const uniqueForecasts = new Map();
    for (const forecast of forecasts) {
        const time = parseBMKGDate(forecast.time);
        if (!time) {
            throw new Error("Data prakiraan tidak memiliki waktu");
        }
        uniqueForecasts.set(time.toISOString(), forecast);
    }
    // Upsert berdasarkan kombinasi wilayah dan waktu.
    await prisma_1.prisma.$transaction(Array.from(uniqueForecasts.entries()).map(([timeKey, forecast]) => {
        const time = new Date(timeKey);
        const forecastData = {
            time,
            weather: forecast.weather ?? null,
            tempAvg: forecast.temp_avg ?? null,
            rhAvg: forecast.rh_avg ?? null,
            windFrom: forecast.wind_from ?? null,
            windSpeed: forecast.wind_speed ?? null,
            windGust: forecast.wind_gust ?? null,
            waveCat: forecast.wave_cat ?? null,
            waveHeight: forecast.wave_height ?? null,
            currentTo: forecast.current_to ?? null,
            currentSpeed: forecast.current_speed ?? null,
        };
        return prisma_1.prisma.marineForecast.upsert({
            where: {
                areaId_time: {
                    areaId: area.id,
                    time,
                },
            },
            update: forecastData,
            create: {
                areaId: area.id,
                ...forecastData,
            },
        });
    }));
    return {
        areaCode: area.code,
        areaName: area.name,
        totalForecasts: uniqueForecasts.size,
        issued: data.issued ?? null,
        validFrom: data.valid_from ?? null,
        validTo: data.valid_to ?? null,
    };
};
exports.syncMarineForecast = syncMarineForecast;
// Mengambil prakiraan yang telah disimpan di PostgreSQL.
const getMarineForecast = async (areaCode) => {
    return prisma_1.prisma.marineArea.findUnique({
        where: {
            code: areaCode,
        },
        include: {
            forecasts: {
                orderBy: {
                    time: "asc",
                },
            },
        },
    });
};
exports.getMarineForecast = getMarineForecast;
const getMarineForecastByAreaCode = async (areaCode) => {
    const area = await prisma_1.prisma.marineArea.findUnique({
        where: {
            code: areaCode,
        },
        include: {
            forecasts: {
                orderBy: {
                    time: "asc",
                },
            },
        },
    });
    if (!area) {
        return null;
    }
    return area;
};
exports.getMarineForecastByAreaCode = getMarineForecastByAreaCode;
const geojsonPath = path_1.default.resolve(process.cwd(), "marine-areas.geojson");
const marineGeoJSON = JSON.parse(fs_1.default.readFileSync(geojsonPath, "utf8"));
const marineFeatures = marineGeoJSON.features;
function findMarineArea(latitude, longitude) {
    const target = (0, turf_1.point)([longitude, latitude]);
    // Prioritas pertama: cari polygon yang mencakup koordinat.
    const containingArea = marineFeatures.find((feature) => (0, turf_1.booleanPointInPolygon)(target, feature));
    if (containingArea) {
        return {
            code: containingArea.properties.ID_MAR,
            name: containingArea.properties.perairan,
            distanceKm: 0,
            method: "inside_polygon",
        };
    }
    // Jika titik berada di luar polygon, cari batas polygon terdekat.
    const candidates = marineFeatures
        .map((feature) => {
        const rings = feature.geometry.type === "Polygon"
            ? [feature.geometry.coordinates[0]]
            : feature.geometry.coordinates.map((polygon) => polygon[0]);
        let minDistance = Infinity;
        for (const ring of rings) {
            const boundary = (0, turf_1.lineString)(ring);
            const nearest = (0, turf_1.nearestPointOnLine)(boundary, target);
            const km = (0, turf_1.distance)(target, nearest, {
                units: "kilometers",
            });
            minDistance = Math.min(minDistance, km);
        }
        return {
            feature,
            distanceKm: minDistance,
        };
    })
        .sort((a, b) => a.distanceKm - b.distanceKm);
    const nearest = candidates[0];
    if (!nearest) {
        return null;
    }
    return {
        code: nearest.feature.properties.ID_MAR,
        name: nearest.feature.properties.perairan,
        distanceKm: Number(nearest.distanceKm.toFixed(2)),
        method: "nearest_boundary",
    };
}
//# sourceMappingURL=marine.service.js.map