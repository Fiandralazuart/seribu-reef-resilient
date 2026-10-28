import { Response } from "express";
import { IReqUser } from "../utils/interface";
import response from "../utils/response";
import {
	createTourismSiteSchema,
	updateTourismSiteSchema,
} from "../validation/sites.validation";
import { prisma } from "../utils/prisma";
import { Prisma } from "../../generated/prisma";

import {
	geocodeLocationById,
	syncForecastByLocationId,
} from "../services/weather.service";
import {
	findMarineArea,
	getMarineForecastByAreaCode,
	syncMarineForecast,
} from "../services/marine.service";

export default {
	async createSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");

			const validation = createTourismSiteSchema.safeParse(req.body);

			if (!validation.success) {
				return res.status(400).json({
					message: "Validation failed",
					errors: validation.error.issues,
				});
			}

			const data = validation.data;

			const normalizeTime = (value: string | null | undefined) => {
				if (!value) return null;

				const normalized = value.length === 5 ? `${value}:00` : value;

				return new Date(`1970-01-01T${normalized}Z`);
			};

			// 1. Buat lokasi dan tempat wisata.
			// 1. Tentukan wilayah perairan berdasarkan koordinat.
			const marineArea = findMarineArea(
				Number(data.latitude),
				Number(data.longitude),
			);

			if (!marineArea) {
				return res.status(422).json({
					message: "Wilayah perairan BMKG tidak ditemukan",
				});
			}

			// 2. Buat lokasi dan tempat wisata.
			const result = await prisma.$transaction(async (tx) => {
				const location = await tx.location.create({
					data: {
						address: data.address ?? null,
						latitude: data.latitude,
						longitude: data.longitude,
						bmkgMarineCode: marineArea.code,
					},
				});

				const tourismSite = await tx.tourismSite.create({
					data: {
						locationId: location.id,
						name: data.name,
						category: data.category,
						description: data.description ?? null,
						imageUrl: data.imageUrl ?? null,
						status: data.status,
						operationalStatus: data.operationalStatus,
						capacityLimit: data.capacityLimit ?? null,
						openingTime: normalizeTime(data.openingTime),
						closingTime: normalizeTime(data.closingTime),
					},
					include: {
						location: true,
					},
				});

				return tourismSite;
			});

			// 2. Ambil prakiraan cuaca.
			// Jika gagal, tempat wisata tetap berhasil dibuat.
			let weather = null;
			let weatherError: string | null = null;

			try {
				await geocodeLocationById(result.location.id);

				weather = await syncForecastByLocationId(result.location.id);
			} catch (error) {
				console.error("Gagal mengambil cuaca:", error);

				weatherError =
					error instanceof Error ? error.message : "Gagal mengambil data cuaca";
			}

			// 3. Ambil prakiraan maritim jika kode wilayah tersedia.
			let marine = null;
			let marineError: string | null = null;

			try {
				await syncMarineForecast(marineArea.code);

				marine = await getMarineForecastByAreaCode(marineArea.code);

				if (!marine) {
					marineError = "Data prakiraan maritim belum tersedia di database";
				}
			} catch (error) {
				console.error("Gagal mengambil data maritim:", error);

				marineError =
					error instanceof Error ? error.message : "Gagal mengambil data maritim";
			}

			// 3. Ambil kembali tempat wisata beserta lokasi terbaru.
			const updatedSite = await prisma.tourismSite.findUnique({
				where: {
					id: result.id,
				},
				include: {
					location: true,
				},
			});

			const responseData = {
				tourismSite: updatedSite ?? result,
				weather,
				weatherError,
				marine,
				marineError,
			};

			console.log(responseData);

			// 4. Kirim event realtime.
			io.emit("tourismSiteCreated", responseData);

			// 5. Kirim response.
			return response.created(res, responseData);
		} catch (error) {
			return response.error(res, error, "Failed to create tourism site");
		}
	},
	async getAllSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");

			const page = Math.max(1, Number(req.query.page ?? 1));
			const limit = Math.max(1, Number(req.query.limit ?? 10));
			const search = String(req.query.search ?? "");

			const skip = (page - 1) * limit;

			const where: Prisma.TourismSiteWhereInput = {};

			if (search) {
				where.OR = [
					{
						name: {
							contains: search,
							mode: "insensitive",
						},
					},
				];
			}

			// 1. Ambil tempat wisata dan lokasinya.
			const [sites, totalData] = await Promise.all([
				prisma.tourismSite.findMany({
					where,
					skip,
					take: limit,
					orderBy: {
						createdAt: "desc",
					},
					include: {
						location: true,
					},
				}),

				prisma.tourismSite.count({
					where,
				}),
			]);

			// 2. Tentukan rentang pencarian prakiraan cuaca.
			const now = Date.now();

			const startTime = new Date(now - 24 * 60 * 60 * 1000);

			const endTime = new Date(now + 72 * 60 * 60 * 1000);

			// 3. Ambil prakiraan cuaca untuk semua lokasi pada halaman ini.
			const locationIds = sites.map((site) => site.locationId);

			const weatherLogs = locationIds.length
				? await prisma.weatherLog.findMany({
						where: {
							locationId: {
								in: locationIds,
							},
							dataType: "FORECAST",
							provider: "BMKG",
							validAt: {
								not: null,
								gte: startTime,
								lte: endTime,
							},
						},
						orderBy: {
							validAt: "asc",
						},
					})
				: [];

			// 4. Pilih prakiraan dengan waktu paling dekat untuk setiap lokasi.
			const nearestWeatherByLocation = new Map<
				string,
				(typeof weatherLogs)[number]
			>();

			for (const weather of weatherLogs) {
				if (!weather.validAt) continue;

				const existing = nearestWeatherByLocation.get(weather.locationId);

				if (!existing || !existing.validAt) {
					nearestWeatherByLocation.set(weather.locationId, weather);
					continue;
				}

				const currentDifference = Math.abs(weather.validAt.getTime() - now);

				const existingDifference = Math.abs(existing.validAt.getTime() - now);

				if (currentDifference < existingDifference) {
					nearestWeatherByLocation.set(weather.locationId, weather);
				}
			}

			// 5. Gabungkan tempat wisata dengan prakiraan cuacanya.
			const data = sites.map((site) => {
				const weather = nearestWeatherByLocation.get(site.locationId);

				return {
					...site,
					weather: weather
						? {
								temperature:
									weather.temperature != null ? Number(weather.temperature) : null,
								humidity: weather.humidity != null ? Number(weather.humidity) : null,
								windSpeed: weather.windSpeed != null ? Number(weather.windSpeed) : null,
								weatherCondition: weather.weatherCondition,
								validAt: weather.validAt,
								provider: weather.provider,
								dataType: weather.dataType,
							}
						: null,
				};
			});

			// 6. Kirim data melalui Socket.IO.
			io.emit("getOneSites", data);

			// 7. Kirim response HTTP.
			return response.success(
				res,
				{
					data,
					meta: {
						page,
						limit,
						totalData,
						totalPage: Math.ceil(totalData / limit),
					},
				},
				"Successfully retrieved tourism sites",
			);
		} catch (error) {
			return response.error(res, error, "Failed to get all sites");
		}
	},

	async getOneSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");
			const { id } = req.params;

			if (!id || Array.isArray(id)) {
				return response.notFound(res, "Invalid ID");
			}

			// 1. Ambil tempat wisata beserta lokasinya.
			const result = await prisma.tourismSite.findUnique({
				where: {
					id,
				},
				include: {
					location: true,
				},
			});

			if (!result) {
				return response.notFound(res, "Data not found");
			}

			// 2. Tentukan rentang waktu pencarian prakiraan.
			const now = Date.now();

			const startTime = new Date(now - 24 * 60 * 60 * 1000);

			const endTime = new Date(now + 72 * 60 * 60 * 1000);

			// 3. Ambil prakiraan cuaca terdekat dari database.
			const weatherLogs = await prisma.weatherLog.findMany({
				where: {
					locationId: result.locationId,
					provider: "BMKG",
					dataType: "FORECAST",
					validAt: {
						not: null,
						gte: startTime,
						lte: endTime,
					},
				},
				orderBy: {
					validAt: "asc",
				},
			});

			// 4. Pilih prakiraan dengan waktu paling dekat.
			const nearestWeather = weatherLogs
				.filter((weather) => weather.validAt !== null)
				.sort((a, b) => {
					const differenceA = Math.abs(a.validAt!.getTime() - now);

					const differenceB = Math.abs(b.validAt!.getTime() - now);

					return differenceA - differenceB;
				})[0];

			// 5. Gabungkan tempat wisata dengan data cuaca.
			const data = {
				...result,
				weather: nearestWeather
					? {
							temperature:
								nearestWeather.temperature != null
									? Number(nearestWeather.temperature)
									: null,
							humidity:
								nearestWeather.humidity != null
									? Number(nearestWeather.humidity)
									: null,
							windSpeed:
								nearestWeather.windSpeed != null
									? Number(nearestWeather.windSpeed)
									: null,
							weatherCondition: nearestWeather.weatherCondition,
							validAt: nearestWeather.validAt,
							provider: nearestWeather.provider,
							dataType: nearestWeather.dataType,
						}
					: null,
			};

			// 6. Kirim event Socket.IO.
			io.emit("getAllSites", data);

			// 7. Kirim response HTTP.
			return response.success(res, data, "Successfully retrieved tourism site");
		} catch (error) {
			return response.error(res, error, "Failed to retrieve tourism site");
		}
	},

	async updateSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");
			const { id } = req.params;

			if (!id || Array.isArray(id)) {
				return response.notFound(res, "Invalid ID");
			}

			const validation = updateTourismSiteSchema.safeParse(req.body);

			if (!validation.success) {
				return res.status(400).json({
					message: "Validation failed",
					errors: validation.error.issues,
				});
			}

			const data = validation.data;

			const result = await prisma.$transaction(async (tx) => {
				const existingSite = await tx.tourismSite.findUnique({
					where: { id },
					include: { location: true },
				});

				if (!existingSite) {
					throw new Error("Tourism site not found");
				}

				const updateData: Prisma.TourismSiteUpdateInput = {};

				if (data.name !== undefined) {
					updateData.name = data.name;
				}

				if (data.description !== undefined) {
					updateData.description = data.description;
				}

				if (data.category !== undefined) {
					updateData.category = data.category;
				}

				if (data.address !== undefined) {
					updateData.address = data.address;
				}

				if (data.imageUrl !== undefined) {
					updateData.imageUrl = data.imageUrl;
				}

				if (data.status !== undefined) {
					updateData.status = data.status;
				}

				if (data.operationalStatus !== undefined) {
					updateData.operationalStatus = data.operationalStatus;
				}

				if (data.capacityLimit !== undefined) {
					updateData.capacityLimit = data.capacityLimit;
				}

				if (data.openingTime !== undefined) {
					updateData.openingTime = data.openingTime
						? new Date(`1970-01-01T${data.openingTime}Z`)
						: null;
				}

				if (data.closingTime !== undefined) {
					updateData.closingTime = data.closingTime
						? new Date(`1970-01-01T${data.closingTime}Z`)
						: null;
				}

				const locationData: Prisma.LocationUpdateInput = {};

				if (data.latitude !== undefined) {
					locationData.latitude = data.latitude;
				}

				if (data.longitude !== undefined) {
					locationData.longitude = data.longitude;
				}

				if (Object.keys(locationData).length > 0) {
					await tx.location.update({
						where: { id: existingSite.locationId },
						data: locationData,
					});
				}

				return tx.tourismSite.update({
					where: { id },
					data: updateData,
					include: { location: true },
				});
			});

			io.emit("updateSites", result);

			return response.success(res, result, "Success update sites");
		} catch (error) {
			if (error instanceof Error && error.message === "Tourism site not found") {
				return response.notFound(res, error.message);
			}

			return response.error(res, error, "Failed to update tourism site");
		}
	},
	async deleteSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");
			const { id } = req.params;

			if (!id || Array.isArray(id)) {
				return response.notFound(res, "Invalid ID");
			}

			const result = await prisma.$transaction(async (tx) => {
				const tourismSite = await tx.tourismSite.findUnique({
					where: { id },
					select: {
						id: true,
						locationId: true,
					},
				});

				if (!tourismSite) {
					throw new Error("Tourism site not found");
				}

				const deletedSite = await tx.tourismSite.delete({
					where: { id },
				});

				await tx.location.delete({
					where: {
						id: tourismSite.locationId,
					},
				});

				return deletedSite;
			});

			io.emit("deleteSites", result);

			return response.success(
				res,
				result,
				"Successfully deleted tourism site and location",
			);
		} catch (error) {
			return response.error(res, error, "Failed to delete tourism site");
		}
	},
};
