"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOceanographicData = getOceanographicData;
const axios_1 = __importDefault(require("axios"));
const BASE_URL = "https://maritim.bmkg.go.id/pusmar/api23";
const DEPTHS = [0, 10, 25, 50, 100, 250];
const PARAMETERS = {
    S: "Salinity",
    T: "Sea Temperature",
    u: "Eastward Current",
    v: "Northward Current",
    zeta: "Sea Surface Elevation",
};
// ======================================================
// GET LATEST MODEL RUN
// ======================================================
async function getLatestModelRun() {
    const response = await axios_1.default.get(`${BASE_URL}/modelrun`);
    const modelRuns = response.data?.inaflows;
    if (!modelRuns || modelRuns.length === 0) {
        throw new Error("Model run INAFLOWS tidak tersedia");
    }
    const latestModelRun = modelRuns[modelRuns.length - 1];
    // Format:
    // 2026-11-28T00:00:00Z
    //
    // Menjadi:
    // 202611280000
    return latestModelRun
        .replace(/[-:]/g, "")
        .replace("T", "")
        .replace("Z", "")
        .substring(0, 12);
}
// ======================================================
// FETCH PARAMETER
// ======================================================
async function fetchParameter(parameter, modelRun, depth) {
    const url = `${BASE_URL}/arr_req/inaflows/` +
        `${parameter}/${modelRun}/${modelRun}/${depth}`;
    const response = await axios_1.default.get(url, {
        timeout: 60_000,
    });
    let result = response.data;
    /*
     * BMKG dapat mengembalikan:
     *
     * JSON String:
     * "[{\"data\":[...],\"header\":{},\"meta\":{}}]"
     *
     * Data juga dapat mengandung NaN, Infinity, atau -Infinity,
     * yang tidak valid dalam standar JSON.
     */
    const safeParseJSON = (data) => {
        const sanitized = data
            .replace(/\b-Infinity\b/g, "null")
            .replace(/\bInfinity\b/g, "null")
            .replace(/\bNaN\b/g, "null");
        return JSON.parse(sanitized);
    };
    // Parsing pertama jika response berupa string
    if (typeof result === "string") {
        result = safeParseJSON(result);
    }
    // Parsing kedua jika hasil parsing pertama masih berupa string
    if (typeof result === "string") {
        result = safeParseJSON(result);
    }
    if (!Array.isArray(result) || result.length === 0) {
        throw new Error(`Data INAFLOWS ${parameter} depth ${depth} tidak valid`);
    }
    const item = result[0];
    if (!item.data || !item.header) {
        throw new Error(`Struktur data INAFLOWS ${parameter} tidak lengkap`);
    }
    return {
        data: item.data,
        header: item.header,
        meta: item.meta ?? {},
    };
}
// ======================================================
// COORDINATE -> GRID
// ======================================================
function coordinatesToGrid(latitude, longitude, header) {
    /*
     * Asumsi orientasi grid:
     *
     * la1 = latitude awal / utara
     * lo1 = longitude awal / barat
     *
     * Latitude bergerak ke selatan.
     * Longitude bergerak ke timur.
     *
     * Orientasi ini perlu divalidasi dengan data aktual BMKG.
     */
    const row = Math.round((header.la1 - latitude) / header.dy);
    const column = Math.round((longitude - header.lo1) / header.dx);
    const safeRow = Math.max(0, Math.min(row, header.ny - 1));
    const safeColumn = Math.max(0, Math.min(column, header.nx - 1));
    return {
        row: safeRow,
        column: safeColumn,
    };
}
// ======================================================
// GRID -> COORDINATE
// ======================================================
function gridToCoordinates(row, column, header) {
    const latitude = header.la1 - row * header.dy;
    const longitude = header.lo1 + column * header.dx;
    return {
        latitude,
        longitude,
    };
}
// ======================================================
// DISTANCE
// ======================================================
function calculateDistance(lat1, lon1, lat2, lon2) {
    const earthRadius = 6371;
    const toRadians = (degree) => degree * (Math.PI / 180);
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const radLat1 = toRadians(lat1);
    const radLat2 = toRadians(lat2);
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(radLat1) * Math.cos(radLat2) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return earthRadius * c;
}
// ======================================================
// FIND NEAREST VALID GRID
// ======================================================
function findNearestValidGrid(data, header, latitude, longitude) {
    const { row: targetRow, column: targetColumn } = coordinatesToGrid(latitude, longitude, header);
    let bestResult = null;
    let minimumDistance = Infinity;
    /*
     * Tidak langsung mengambil index target.
     * Kita mencari nilai valid di sekitar target,
     * karena target grid bisa berupa null.
     */
    const searchRadius = 20;
    for (let row = Math.max(0, targetRow - searchRadius); row <= Math.min(header.ny - 1, targetRow + searchRadius); row++) {
        for (let column = Math.max(0, targetColumn - searchRadius); column <= Math.min(header.nx - 1, targetColumn + searchRadius); column++) {
            const index = row * header.nx + column;
            const value = data[index];
            // Skip data invalid
            if (value === null || value === undefined) {
                continue;
            }
            if (!Number.isFinite(value)) {
                continue;
            }
            const gridCoordinate = gridToCoordinates(row, column, header);
            const distanceKm = calculateDistance(latitude, longitude, gridCoordinate.latitude, gridCoordinate.longitude);
            if (distanceKm < minimumDistance) {
                minimumDistance = distanceKm;
                bestResult = {
                    row,
                    column,
                    index,
                    latitude: gridCoordinate.latitude,
                    longitude: gridCoordinate.longitude,
                    value,
                    distanceKm,
                };
            }
        }
    }
    return bestResult;
}
// ======================================================
// PROCESS PARAMETER
// ======================================================
function processParameter(parameter, depth, response, latitude, longitude) {
    const nearestGrid = findNearestValidGrid(response.data, response.header, latitude, longitude);
    return {
        code: parameter,
        name: PARAMETERS[parameter],
        unit: response.header.parameterUnit ?? null,
        depth,
        value: nearestGrid?.value ?? null,
        grid: nearestGrid
            ? {
                row: nearestGrid.row,
                column: nearestGrid.column,
                latitude: nearestGrid.latitude,
                longitude: nearestGrid.longitude,
                distanceKm: Number(nearestGrid.distanceKm.toFixed(3)),
            }
            : null,
        meta: response.meta,
    };
}
// ======================================================
// MAIN SERVICE
// ======================================================
async function getOceanographicData(latitude, longitude) {
    const modelRun = await getLatestModelRun();
    // ----------------------------------------------
    // SURFACE DATA
    // ----------------------------------------------
    const salinityResponse = await fetchParameter("S", modelRun, 0);
    const zetaResponse = await fetchParameter("zeta", modelRun, 0);
    const salinity = processParameter("S", 0, salinityResponse, latitude, longitude);
    const seaSurfaceElevation = processParameter("zeta", 0, zetaResponse, latitude, longitude);
    // ----------------------------------------------
    // DEPTH PROFILE
    // ----------------------------------------------
    const temperature = [];
    const eastwardCurrent = [];
    const northwardCurrent = [];
    for (const depth of DEPTHS) {
        // Temperature
        const temperatureResponse = await fetchParameter("T", modelRun, depth);
        temperature.push(processParameter("T", depth, temperatureResponse, latitude, longitude));
        // Eastward current
        const uResponse = await fetchParameter("u", modelRun, depth);
        eastwardCurrent.push(processParameter("u", depth, uResponse, latitude, longitude));
        // Northward current
        const vResponse = await fetchParameter("v", modelRun, depth);
        northwardCurrent.push(processParameter("v", depth, vResponse, latitude, longitude));
    }
    // ----------------------------------------------
    // RESULT
    // ----------------------------------------------
    return {
        location: {
            latitude,
            longitude,
        },
        modelrun: modelRun,
        parameters: {
            salinity,
            seaSurfaceElevation,
            temperature,
            eastwardCurrent,
            northwardCurrent,
        },
    };
}
//# sourceMappingURL=inaflows.service.js.map