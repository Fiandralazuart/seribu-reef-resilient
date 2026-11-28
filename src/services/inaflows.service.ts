import axios from "axios";

const BASE_URL = "https://maritim.bmkg.go.id/pusmar/api23";

const DEPTHS = [0, 10, 25, 50, 100, 250];

const PARAMETERS = {
	S: "Salinity",
	T: "Sea Temperature",
	u: "Eastward Current",
	v: "Northward Current",
	zeta: "Sea Surface Elevation",
} as const;

type ParameterCode = keyof typeof PARAMETERS;

interface InaflowsHeader {
	dx: number;
	dy: number;
	nx: number;
	ny: number;

	la1: number;
	la2: number;
	lo1: number;
	lo2: number;

	name: string;
	parameterUnit?: string;
	parameterNumberName?: string;
	parameterCategory?: number;
	parameterNumber?: number;
}

interface InaflowsMeta {
	baserun?: string;
	date?: string;
	depth?: string;
}

interface InaflowsItem {
	data: Array<number | null>;
	header: InaflowsHeader;
	meta: InaflowsMeta;
}

interface InaflowsResponse {
	data: Array<number | null>;
	header: InaflowsHeader;
	meta: InaflowsMeta;
}

interface GridResult {
	row: number;
	column: number;
	index: number;

	latitude: number;
	longitude: number;

	value: number;
	distanceKm: number;
}

interface ParameterResult {
	code: ParameterCode;
	name: string;
	unit: string | null;
	depth: number;

	value: number | null;

	grid: {
		row: number;
		column: number;
		latitude: number;
		longitude: number;
		distanceKm: number;
	} | null;

	meta: InaflowsMeta;
}

interface OceanographicResult {
	location: {
		latitude: number;
		longitude: number;
	};

	modelrun: string;

	parameters: {
		salinity: ParameterResult;
		seaSurfaceElevation: ParameterResult;

		temperature: ParameterResult[];
		eastwardCurrent: ParameterResult[];
		northwardCurrent: ParameterResult[];
	};
}

// ======================================================
// GET LATEST MODEL RUN
// ======================================================

async function getLatestModelRun(): Promise<string> {
	const response = await axios.get(`${BASE_URL}/modelrun`);

	const modelRuns: string[] = response.data?.inaflows;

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

async function fetchParameter(
	parameter: ParameterCode,
	modelRun: string,
	depth: number,
): Promise<InaflowsResponse> {
	const url =
		`${BASE_URL}/arr_req/inaflows/` +
		`${parameter}/${modelRun}/${modelRun}/${depth}`;

	const response = await axios.get(url, {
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

	const safeParseJSON = (data: string) => {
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

	const item: InaflowsItem = result[0];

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

function coordinatesToGrid(
	latitude: number,
	longitude: number,
	header: InaflowsHeader,
) {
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

function gridToCoordinates(
	row: number,
	column: number,
	header: InaflowsHeader,
) {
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

function calculateDistance(
	lat1: number,
	lon1: number,
	lat2: number,
	lon2: number,
): number {
	const earthRadius = 6371;

	const toRadians = (degree: number) => degree * (Math.PI / 180);

	const dLat = toRadians(lat2 - lat1);
	const dLon = toRadians(lon2 - lon1);

	const radLat1 = toRadians(lat1);
	const radLat2 = toRadians(lat2);

	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(radLat1) * Math.cos(radLat2) * Math.sin(dLon / 2) ** 2;

	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

	return earthRadius * c;
}

// ======================================================
// FIND NEAREST VALID GRID
// ======================================================

function findNearestValidGrid(
	data: Array<number | null>,
	header: InaflowsHeader,
	latitude: number,
	longitude: number,
): GridResult | null {
	const { row: targetRow, column: targetColumn } = coordinatesToGrid(
		latitude,
		longitude,
		header,
	);

	let bestResult: GridResult | null = null;
	let minimumDistance = Infinity;

	/*
	 * Tidak langsung mengambil index target.
	 * Kita mencari nilai valid di sekitar target,
	 * karena target grid bisa berupa null.
	 */

	const searchRadius = 20;

	for (
		let row = Math.max(0, targetRow - searchRadius);
		row <= Math.min(header.ny - 1, targetRow + searchRadius);
		row++
	) {
		for (
			let column = Math.max(0, targetColumn - searchRadius);
			column <= Math.min(header.nx - 1, targetColumn + searchRadius);
			column++
		) {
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

			const distanceKm = calculateDistance(
				latitude,
				longitude,
				gridCoordinate.latitude,
				gridCoordinate.longitude,
			);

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

function processParameter(
	parameter: ParameterCode,
	depth: number,
	response: InaflowsResponse,
	latitude: number,
	longitude: number,
): ParameterResult {
	const nearestGrid = findNearestValidGrid(
		response.data,
		response.header,
		latitude,
		longitude,
	);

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

export async function getOceanographicData(
	latitude: number,
	longitude: number,
): Promise<OceanographicResult> {
	const modelRun = await getLatestModelRun();

	// ----------------------------------------------
	// SURFACE DATA
	// ----------------------------------------------

	const salinityResponse = await fetchParameter("S", modelRun, 0);

	const zetaResponse = await fetchParameter("zeta", modelRun, 0);

	const salinity = processParameter(
		"S",
		0,
		salinityResponse,
		latitude,
		longitude,
	);

	const seaSurfaceElevation = processParameter(
		"zeta",
		0,
		zetaResponse,
		latitude,
		longitude,
	);

	// ----------------------------------------------
	// DEPTH PROFILE
	// ----------------------------------------------

	const temperature: ParameterResult[] = [];
	const eastwardCurrent: ParameterResult[] = [];
	const northwardCurrent: ParameterResult[] = [];

	for (const depth of DEPTHS) {
		// Temperature
		const temperatureResponse = await fetchParameter("T", modelRun, depth);

		temperature.push(
			processParameter("T", depth, temperatureResponse, latitude, longitude),
		);

		// Eastward current
		const uResponse = await fetchParameter("u", modelRun, depth);

		eastwardCurrent.push(
			processParameter("u", depth, uResponse, latitude, longitude),
		);

		// Northward current
		const vResponse = await fetchParameter("v", modelRun, depth);

		northwardCurrent.push(
			processParameter("v", depth, vResponse, latitude, longitude),
		);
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
