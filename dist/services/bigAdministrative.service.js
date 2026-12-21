"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findBIGAdministrativeArea = findBIGAdministrativeArea;
exports.findBMKGAreaByCoordinates = findBMKGAreaByCoordinates;
const prisma_1 = require("../utils/prisma");
const BIG_LAYER_URL = "https://geoservices.big.go.id/rbi/rest/services/BATASWILAYAH/Administrasi_AR_KelDesa_10K/MapServer/0/query";
async function findBIGAdministrativeArea(latitude, longitude) {
    const params = new URLSearchParams({
        geometry: JSON.stringify({
            x: longitude,
            y: latitude,
        }),
        geometryType: "esriGeometryPoint",
        inSR: "4326",
        spatialRel: "esriSpatialRelIntersects",
        outFields: "WADMKD,WADMKC,WADMKK,WADMPR,KDEPUM",
        returnGeometry: "false",
        f: "json",
    });
    const response = await fetch(`${BIG_LAYER_URL}?${params.toString()}`, {
        signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
        throw new Error(`BIG API gagal: HTTP ${response.status}`);
    }
    const result = await response.json();
    if (result.error) {
        throw new Error(`BIG API error: ${JSON.stringify(result.error)}`);
    }
    const feature = result.features?.[0];
    if (!feature) {
        return null;
    }
    const attributes = feature.attributes;
    if (!attributes.WADMKD ||
        !attributes.WADMKC ||
        !attributes.WADMKK ||
        !attributes.WADMPR) {
        return null;
    }
    return {
        village: attributes.WADMKD,
        district: attributes.WADMKC,
        regency: attributes.WADMKK,
        province: attributes.WADMPR,
        villageCode: attributes.KDEPUM ?? undefined,
    };
}
async function findBMKGAreaByCoordinates(latitude, longitude) {
    // 1. Cari wilayah administrasi berdasarkan koordinat
    const bigArea = await findBIGAdministrativeArea(latitude, longitude);
    console.log("[WEATHER DEBUG] BIG Area:", bigArea);
    if (!bigArea) {
        throw new Error("Wilayah administrasi tidak ditemukan di BIG.");
    }
    // 2. Normalisasi nama wilayah agar konsisten
    const normalize = (value) => value
        .toLowerCase()
        .replace(/^(kabupaten|kab\.|kota)\s*/i, "")
        .replace(/\s+/g, " ")
        .trim();
    const village = normalize(bigArea.village);
    const district = normalize(bigArea.district);
    const regency = normalize(bigArea.regency);
    const province = normalize(bigArea.province);
    // 3. Cari berdasarkan nama desa, kecamatan,
    //    kabupaten, dan provinsi
    const areas = await prisma_1.prisma.bMKGArea.findMany({
        where: {
            village: {
                equals: bigArea.village,
                mode: "insensitive",
            },
        },
    });
    const matchedArea = areas.find((area) => normalize(area.district) === district &&
        normalize(area.regency) === regency &&
        normalize(area.province) === province &&
        normalize(area.village) === village);
    if (!matchedArea) {
        throw new Error(`Kode BMKG tidak ditemukan untuk ` +
            `${bigArea.village}, ${bigArea.district}, ` +
            `${bigArea.regency}, ${bigArea.province}.`);
    }
    // 4. Validasi kode menggunakan API BMKG
    const response = await fetch(`https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=${encodeURIComponent(matchedArea.adm4)}`, {
        signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
        throw new Error(`Validasi BMKG gagal: HTTP ${response.status}`);
    }
    const result = await response.json();
    if (result.lokasi?.adm4 !== matchedArea.adm4 ||
        !Array.isArray(result.data) ||
        result.data.length === 0) {
        throw new Error(`Kode BMKG ${matchedArea.adm4} tidak valid ` +
            `atau tidak memiliki data prakiraan.`);
    }
    return {
        adm4: matchedArea.adm4,
        area: matchedArea,
        bigArea,
    };
}
//# sourceMappingURL=bigAdministrative.service.js.map