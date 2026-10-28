import { prisma } from "../utils/prisma";
import fs from "fs";
import path from "path";
import {
	point,
	booleanPointInPolygon,
	distance,
	nearestPointOnLine,
	lineString,
} from "@turf/turf";

type MarineFeature = {
	type: "Feature";
	properties: {
		ID_MAR: string;
		perairan: string;
		provinsi?: string;
	};
	geometry: {
		type: "Polygon" | "MultiPolygon";
		coordinates: any;
	};
};

const BMKG_MARINE_BASE_URL = "https://maritim.bmkg.go.id/marine2026-data";

interface BMKGForecast {
	time: string;
	weather?: string | null;
	temp_avg?: number | null;
	rh_avg?: number | null;
	wind_from?: string | null;
	wind_speed?: number | null;
	wind_gust?: number | null;
	wave_cat?: string | null;
	wave_height?: number | null;
	current_to?: string | null;
	current_speed?: number | null;
}

interface BMKGMarineResponse {
	code: string;
	name: string;
	no_surat?: string | null;
	nama_prakirawan?: string | null;
	nama_stasiun?: string | null;
	alamat_stasiun?: string | null;
	telp_stasiun?: string | null;
	email_stasiun?: string | null;
	issued?: string | null;
	valid_from?: string | null;
	valid_to?: string | null;
	forecast_day1?: BMKGForecast[];
	"forecast_day2-4"?: BMKGForecast[];
}

// Mengubah waktu BMKG menjadi Date yang merepresentasikan UTC.
const parseBMKGDate = (value?: string | null): Date | null => {
	if (!value) return null;

	const normalized = value.trim().replace(" UTC", "Z").replace(" ", "T");

	const date = new Date(normalized);

	if (Number.isNaN(date.getTime())) {
		throw new Error(`Format waktu BMKG tidak valid: ${value}`);
	}

	return date;
};

const getBMKGData = async (areaCode: string): Promise<BMKGMarineResponse> => {
	const response = await fetch(
		`${BMKG_MARINE_BASE_URL}/perairan/${encodeURIComponent(areaCode)}.json`,
		{
			signal: AbortSignal.timeout(15000),
		},
	);

	if (!response.ok) {
		throw new Error(`BMKG mengembalikan HTTP ${response.status}`);
	}

	const data: unknown = await response.json();

	if (
		!data ||
		typeof data !== "object" ||
		!("code" in data) ||
		!("name" in data) ||
		!("forecast_day1" in data)
	) {
		throw new Error("Struktur respons BMKG tidak sesuai");
	}

	const result = data as BMKGMarineResponse;

	if (result.code !== areaCode) {
		throw new Error(`Kode wilayah respons BMKG tidak sesuai: ${result.code}`);
	}

	return result;
};

export const syncMarineForecast = async (areaCode: string) => {
	const data = await getBMKGData(areaCode);

	// Simpan atau perbarui metadata wilayah.
	const area = await prisma.marineArea.upsert({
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
	const uniqueForecasts = new Map<string, BMKGForecast>();

	for (const forecast of forecasts) {
		const time = parseBMKGDate(forecast.time);

		if (!time) {
			throw new Error("Data prakiraan tidak memiliki waktu");
		}

		uniqueForecasts.set(time.toISOString(), forecast);
	}

	// Upsert berdasarkan kombinasi wilayah dan waktu.
	await prisma.$transaction(
		Array.from(uniqueForecasts.entries()).map(([timeKey, forecast]) => {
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

			return prisma.marineForecast.upsert({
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
		}),
	);

	return {
		areaCode: area.code,
		areaName: area.name,
		totalForecasts: uniqueForecasts.size,
		issued: data.issued ?? null,
		validFrom: data.valid_from ?? null,
		validTo: data.valid_to ?? null,
	};
};

// Mengambil prakiraan yang telah disimpan di PostgreSQL.
export const getMarineForecast = async (areaCode: string) => {
	return prisma.marineArea.findUnique({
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

export const getMarineForecastByAreaCode = async (areaCode: string) => {
	const area = await prisma.marineArea.findUnique({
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

const geojsonPath = path.resolve(process.cwd(), "marine-areas.geojson");

const marineGeoJSON = JSON.parse(fs.readFileSync(geojsonPath, "utf8"));

const marineFeatures: MarineFeature[] = marineGeoJSON.features;

export function findMarineArea(latitude: number, longitude: number) {
	const target = point([longitude, latitude]);

	// Prioritas pertama: cari polygon yang mencakup koordinat.
	const containingArea = marineFeatures.find((feature) =>
		booleanPointInPolygon(target, feature as any),
	);

	if (containingArea) {
		return {
			code: containingArea.properties.ID_MAR,
			name: containingArea.properties.perairan,
			distanceKm: 0,
			method: "inside_polygon" as const,
		};
	}

	// Jika titik berada di luar polygon, cari batas polygon terdekat.
	const candidates = marineFeatures
		.map((feature) => {
			const rings =
				feature.geometry.type === "Polygon"
					? [feature.geometry.coordinates[0]]
					: feature.geometry.coordinates.map((polygon: any[]) => polygon[0]);

			let minDistance = Infinity;

			for (const ring of rings) {
				const boundary = lineString(ring);
				const nearest = nearestPointOnLine(boundary, target);

				const km = distance(target, nearest, {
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
		method: "nearest_boundary" as const,
	};
}
