import type { Request, Response } from "express";
import { getOceanographicData } from "../services/inaflows.service";

import {
	syncMarineForecast,
	getMarineForecast,
	getMarineForecastByAreaCode,
} from "../services/marine.service";
import { prisma } from "../utils/prisma";

export const syncMarineForecastController = async (
	req: Request,
	res: Response,
) => {
	try {
		const areaCode = req.params.areaCode;

		if (typeof areaCode !== "string" || !areaCode) {
			return res.status(400).json({
				success: false,
				message: "Kode wilayah maritim tidak valid",
			});
		}

		const result = await syncMarineForecast(areaCode);

		return res.status(200).json({
			success: true,
			message: "Sinkronisasi data maritim berhasil",
			data: result,
		});
	} catch (error) {
		console.error("Gagal sinkronisasi data maritim:", error);

		return res.status(502).json({
			success: false,
			message: "Gagal mengambil atau menyimpan data maritim",
		});
	}
};

export const getMarineForecastController = async (
	req: Request,
	res: Response,
) => {
	try {
		const { areaCode } = req.params;

		if (typeof areaCode !== "string" || !areaCode) {
			return res.status(400).json({
				success: false,
				message: "Kode wilayah maritim tidak valid",
			});
		}

		const data = await getMarineForecast(areaCode);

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
	} catch (error) {
		console.error("Gagal mengambil data maritim:", error);

		return res.status(500).json({
			success: false,
			message: "Terjadi kesalahan saat mengambil data maritim",
		});
	}
};

export const getMarineForecastByLocationId = async (
	req: Request,
	res: Response,
) => {
	try {
		const { locationId } = req.params;

		if (typeof locationId !== "string") {
			return res.status(400).json({
				success: false,
				message: "Parameter locationId tidak valid.",
			});
		}

		const location = await prisma.location.findUnique({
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

		await syncMarineForecast(location.bmkgMarineCode);

		const marine = await getMarineForecastByAreaCode(location.bmkgMarineCode);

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
	} catch (error) {
		console.error("Gagal mengambil cuaca laut:", error);

		return res.status(500).json({
			success: false,
			message: "Gagal mengambil data cuaca laut.",
		});
	}
};

export async function getOceanographic(req: Request, res: Response) {
	try {
		const latitude = Number(req.query.latitude);
		const longitude = Number(req.query.longitude);

		if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
			return res.status(400).json({
				message: "Latitude dan longitude harus valid",
			});
		}

		const data = await getOceanographicData(latitude, longitude);

		return res.status(200).json({
			message: "Oceanographic data berhasil diambil",
			data,
		});
	} catch (error) {
		console.error("Oceanographic error:", error);

		return res.status(500).json({
			message: "Gagal mengambil data oceanographic",
		});
	}
}

export async function getOceanographicByLocation(req: Request, res: Response) {
	try {
		const locationId = String(req.params.locationId);

		const location = await prisma.location.findUnique({
			where: {
				id: locationId,
			},
		});

		if (!location) {
			return res.status(404).json({
				message: "Lokasi tidak ditemukan",
			});
		}

		const oceanographicData = await getOceanographicData(
			Number(location.latitude),
			Number(location.longitude),
		);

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
	} catch (error) {
		console.error("Get oceanographic data error:", error);

		return res.status(500).json({
			message: "Gagal mengambil oceanographic data",
		});
	}
}
