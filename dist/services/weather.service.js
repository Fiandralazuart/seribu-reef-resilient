"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.geocodeLocationById = geocodeLocationById;
exports.syncForecastByLocationId = syncForecastByLocationId;
const prisma_1 = require("../utils/prisma");
const bigAdministrative_service_1 = require("./bigAdministrative.service");
const reverseGeocode = async (latitude, longitude) => {
    const url = new URL("https://nominatim.openstreetmap.org/reverse");
    url.searchParams.set("lat", String(latitude));
    url.searchParams.set("lon", String(longitude));
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("addressdetails", "1");
    const result = await fetch(url, {
        headers: {
            "User-Agent": "MarineTourism/1.0",
            Accept: "application/json",
        },
        signal: AbortSignal.timeout(15000),
    });
    if (!result.ok) {
        throw new Error(`Reverse geocoding gagal: HTTP ${result.status}`);
    }
    return (await result.json());
};
const validateBMKGAreaCode = async (adm4) => {
    const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");
    url.searchParams.set("adm4", adm4);
    const result = await fetch(url, {
        signal: AbortSignal.timeout(15000),
    });
    if (!result.ok) {
        throw new Error(`BMKG HTTP ${result.status}`);
    }
    const data = (await result.json());
    if (data.lokasi?.adm4 !== adm4 || !data.data?.length) {
        throw new Error("Kode wilayah BMKG tidak valid atau data tidak tersedia");
    }
    return data.lokasi;
};
const findBMKGArea = async (village, regency) => {
    const normalize = (value) => value
        .toLowerCase()
        .replace(/^(kabupaten|kab\.|kota)\s*/i, "")
        .trim();
    const areas = await prisma_1.prisma.bMKGArea.findMany({
        where: {
            village: {
                equals: village,
                mode: "insensitive",
            },
        },
    });
    return (areas.find((area) => normalize(area.regency) === normalize(regency)) ?? null);
};
/**
 * Mencari dan menyimpan kode wilayah BMKG untuk suatu lokasi.
 */
async function geocodeLocationById(locationId) {
    const location = await prisma_1.prisma.location.findUnique({
        where: { id: locationId },
    });
    if (!location) {
        throw new Error("Lokasi tidak ditemukan.");
    }
    if (location.bmkgAreaCode) {
        return location.bmkgAreaCode;
    }
    const result = await (0, bigAdministrative_service_1.findBMKGAreaByCoordinates)(Number(location.latitude), Number(location.longitude));
    await prisma_1.prisma.location.update({
        where: { id: locationId },
        data: {
            bmkgAreaCode: result.adm4,
        },
    });
    return result.adm4;
}
/**
 * Mengambil prakiraan BMKG, menyimpannya ke weather_logs,
 * dan mengembalikan prakiraan yang waktunya paling dekat
 * dengan waktu sekarang.
 */
async function syncForecastByLocationId(locationId) {
    const location = await prisma_1.prisma.location.findUnique({
        where: { id: locationId },
    });
    if (!location) {
        throw new Error("Location tidak ditemukan");
    }
    if (!location.bmkgAreaCode) {
        throw new Error("Kode wilayah BMKG belum tersedia");
    }
    const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");
    url.searchParams.set("adm4", location.bmkgAreaCode);
    const result = await fetch(url, {
        headers: {
            Accept: "application/json",
        },
        signal: AbortSignal.timeout(15000),
    });
    if (!result.ok) {
        throw new Error(`Gagal mengambil prakiraan BMKG: HTTP ${result.status}`);
    }
    const bmkgData = (await result.json());
    if (bmkgData.lokasi?.adm4 !== location.bmkgAreaCode ||
        !bmkgData.data?.length) {
        throw new Error("Data prakiraan BMKG tidak tersedia untuk lokasi ini");
    }
    const forecasts = bmkgData.data.flatMap((item) => (item.cuaca ?? []).flat());
    const fetchedAt = new Date();
    const now = Date.now();
    // Konversi local_datetime ke waktu WIB.
    const parseLocalDate = (value) => {
        if (!value)
            return null;
        const date = new Date(`${value.replace(" ", "T")}+07:00`);
        return Number.isNaN(date.getTime()) ? null : date;
    };
    // Simpan atau perbarui semua prakiraan yang valid.
    let savedCount = 0;
    for (const forecast of forecasts) {
        const validAt = parseLocalDate(forecast.local_datetime);
        if (!validAt ||
            !Number.isFinite(forecast.t) ||
            !Number.isFinite(forecast.hu)) {
            continue;
        }
        const issuedAt = parseLocalDate(forecast.analysis_date);
        const logData = {
            temperature: forecast.t ?? null,
            humidity: forecast.hu ?? null,
            windSpeed: forecast.ws ?? null,
            weatherCondition: forecast.weather_desc ?? null,
            waveHeight: null,
            recordedAt: validAt,
            source: "BMKG",
            dataType: "FORECAST",
            provider: "BMKG",
            issuedAt,
            validAt,
            fetchedAt,
        };
        const existing = await prisma_1.prisma.weatherLog.findFirst({
            where: {
                locationId,
                provider: "BMKG",
                dataType: "FORECAST",
                validAt,
            },
        });
        if (existing) {
            await prisma_1.prisma.weatherLog.update({
                where: { id: existing.id },
                data: logData,
            });
        }
        else {
            await prisma_1.prisma.weatherLog.create({
                data: {
                    locationId,
                    ...logData,
                },
            });
        }
        savedCount++;
    }
    // Pilih prakiraan yang waktunya paling dekat,
    // baik sebelum maupun sesudah waktu sekarang.
    const nearestForecast = forecasts
        .map((forecast) => ({
        forecast,
        validAt: parseLocalDate(forecast.local_datetime),
    }))
        .filter((item) => item.validAt !== null)
        .sort((a, b) => Math.abs(a.validAt.getTime() - now) - Math.abs(b.validAt.getTime() - now))[0];
    return {
        provider: "BMKG",
        savedCount,
        nearestForecast: nearestForecast
            ? {
                datetime: nearestForecast.forecast.local_datetime,
                temperature: nearestForecast.forecast.t ?? null,
                humidity: nearestForecast.forecast.hu ?? null,
                windSpeed: nearestForecast.forecast.ws ?? null,
                weatherCondition: nearestForecast.forecast.weather_desc ?? null,
            }
            : null,
    };
}
//# sourceMappingURL=weather.service.js.map