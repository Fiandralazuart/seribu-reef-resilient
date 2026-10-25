import { Request, Response } from "express";
import response from "../utils/response";
import { prisma } from "../utils/prisma";

const reverseGeocode = async (latitude: number, longitude: number) => {
	const url = new URL("https://nominatim.openstreetmap.org/reverse");

	url.searchParams.set("lat", String(latitude));
	url.searchParams.set("lon", String(longitude));
	url.searchParams.set("format", "jsonv2");
	url.searchParams.set("addressdetails", "1");

	const result = await fetch(url, {
		headers: {
			"User-Agent": "MarineTourism/1.0 (v3346589@gmail.com)",
			Accept: "application/json",
		},
		signal: AbortSignal.timeout(15000),
	});

	if (!result.ok) {
		throw new Error(`Reverse geocoding gagal: HTTP ${result.status}`);
	}

	const data = (await result.json()) as {
		display_name?: string;
		address?: {
			village?: string;
			municipality?: string;
			town?: string;
			city?: string;
			county?: string;
			state?: string;
			postcode?: string;
			country?: string;
		};
	};

	return data;
};

const validateBMKGAreaCode = async (adm4: string) => {
	const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");

	url.searchParams.set("adm4", adm4);

	const result = await fetch(url, {
		signal: AbortSignal.timeout(15000),
	});

	if (!result.ok) {
		throw new Error(`BMKG HTTP ${result.status}`);
	}

	const data = (await result.json()) as {
		lokasi?: {
			adm1?: string;
			adm2?: string;
			adm3?: string;
			adm4?: string;
			desa?: string;
			kecamatan?: string;
			kotkab?: string;
			provinsi?: string;
		};
		data?: unknown[];
	};

	if (data.lokasi?.adm4 !== adm4 || !data.data?.length) {
		throw new Error("Kode wilayah tidak valid atau data BMKG tidak tersedia");
	}

	return data.lokasi;
};

const findBMKGArea = async (village: string, regency: string) => {
	const normalize = (value: string) =>
		value
			.toLowerCase()
			.replace(/^(kabupaten|kab\.|kota)\s*/i, "")
			.trim();

	const areas = await prisma.bMKGArea.findMany({
		where: {
			village: {
				equals: village,
				mode: "insensitive",
			},
		},
	});

	const normalizedRegency = normalize(regency);

	return (
		areas.find((area) => normalize(area.regency) === normalizedRegency) ?? null
	);
};

export default {
	// Reverse geocoding berdasarkan koordinat Location
	async geocodeLocation(req: Request, res: Response) {
		try {
			const locationId = req.params.locationId;

			if (typeof locationId !== "string" || !locationId.trim()) {
				return response.error(res, null, "Location ID tidak valid");
			}

			// 1. Ambil lokasi dari database
			const location = await prisma.location.findUnique({
				where: {
					id: locationId,
				},
			});

			if (!location) {
				return response.error(res, null, "Location tidak ditemukan");
			}

			// 2. Konversi koordinat menjadi number
			const latitude = Number(location.latitude);
			const longitude = Number(location.longitude);

			if (
				!Number.isFinite(latitude) ||
				!Number.isFinite(longitude) ||
				latitude < -90 ||
				latitude > 90 ||
				longitude < -180 ||
				longitude > 180
			) {
				return response.error(res, null, "Koordinat tidak valid");
			}

			// 3. Reverse geocoding menggunakan Nominatim
			const geocoded = await reverseGeocode(latitude, longitude);
			const address = geocoded.address;

			if (!address) {
				return response.error(res, null, "Informasi wilayah tidak ditemukan");
			}

			// 4. Ambil nama desa dan kabupaten
			const village = address.village ?? address.town ?? address.municipality;

			const regency = address.city ?? address.municipality ?? address.county;

			if (!village || !regency) {
				return response.error(
					res,
					null,
					"Nama desa atau kabupaten tidak ditemukan dari hasil geocoding",
				);
			}

			// 5. Cari kode adm4 secara dinamis di database lokal
			const bmkgArea = await findBMKGArea(village, regency);

			if (!bmkgArea) {
				return response.error(
					res,
					null,
					`Kode wilayah BMKG tidak ditemukan untuk ${village}, ${regency}`,
				);
			}

			// 6. Validasi kode melalui API resmi BMKG
			const bmkgLocation = await validateBMKGAreaCode(bmkgArea.adm4);

			// 7. Pastikan desa dan kabupaten cocok dengan data BMKG
			const normalize = (value: string) =>
				value
					.toLowerCase()
					.replace(/^(kabupaten|kab\.|kota)\s*/i, "")
					.trim();

			const villageMatches =
				normalize(village) === normalize(bmkgLocation.desa ?? "");

			const regencyMatches =
				normalize(regency) === normalize(bmkgLocation.kotkab ?? "");

			if (!villageMatches || !regencyMatches) {
				return response.error(
					res,
					null,
					"Wilayah hasil geocoding tidak cocok dengan kode BMKG",
				);
			}

			// 8. Simpan kode BMKG ke database lokasi
			const updatedLocation = await prisma.location.update({
				where: {
					id: location.id,
				},
				data: {
					bmkgAreaCode: bmkgLocation.adm4,
				},
			});

			// 9. Kembalikan informasi lokasi
			return response.success(
				res,
				{
					locationId: updatedLocation.id,
					coordinates: {
						latitude,
						longitude,
					},
					address: geocoded.display_name ?? null,
					administrativeArea: {
						village: address.village ?? null,
						municipality: address.municipality ?? null,
						town: address.town ?? null,
						city: address.city ?? null,
						county: address.county ?? null,
						state: address.state ?? null,
						postcode: address.postcode ?? null,
						country: address.country ?? null,
					},
					bmkgArea: {
						adm1: bmkgLocation.adm1,
						adm2: bmkgArea.adm2,
						adm3: bmkgArea.adm3,
						adm4: updatedLocation.bmkgAreaCode,
						province: bmkgLocation.provinsi,
						regency: bmkgLocation.kotkab,
						district: bmkgLocation.kecamatan,
						village: bmkgLocation.desa,
					},
				},
				"Location geocoded and BMKG area code saved successfully",
			);
		} catch (error) {
			console.error("Reverse geocoding error:", error);

			return response.error(res, error, "Failed to reverse geocode location");
		}
	},

	// Mengambil data prakiraan cuaca dari BMKG
	async getWeatherFromBMKG(req: Request, res: Response) {
		try {
			const { adm4 } = req.query;

			if (typeof adm4 !== "string" || !adm4.trim()) {
				return response.error(res, null, "Parameter adm4 wajib diisi");
			}

			const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");

			url.searchParams.set("adm4", adm4);

			const result = await fetch(url, {
				signal: AbortSignal.timeout(15000),
			});

			if (!result.ok) {
				return response.error(
					res,
					null,
					`Gagal mengambil data dari BMKG: HTTP ${result.status}`,
				);
			}

			const weatherData = await result.json();

			return response.success(
				res,
				weatherData,
				"Success to get weather data from BMKG",
			);
		} catch (error) {
			return response.error(res, error, "Failed to get weather data from BMKG");
		}
	},

	// Mengambil dan menyimpan prakiraan cuaca BMKG
	async syncWeatherFromBMKG(req: Request, res: Response) {
		try {
			const locationId = req.params.locationId;

			if (typeof locationId !== "string" || !locationId.trim()) {
				return response.error(res, null, "Location ID tidak valid");
			}

			// 1. Mengambil lokasi dari database
			const location = await prisma.location.findUnique({
				where: {
					id: locationId,
				},
			});

			if (!location) {
				return response.error(res, null, "Location tidak ditemukan");
			}

			// 2. Memastikan kode wilayah BMKG tersedia
			if (!location.bmkgAreaCode) {
				return response.error(
					res,
					null,
					"Kode wilayah BMKG belum diatur untuk lokasi ini",
				);
			}

			// 3. Mengambil prakiraan dari BMKG
			const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");

			url.searchParams.set("adm4", location.bmkgAreaCode);

			const result = await fetch(url, {
				signal: AbortSignal.timeout(15000),
			});

			if (!result.ok) {
				return response.error(
					res,
					null,
					`Gagal mengambil data BMKG: HTTP ${result.status}`,
				);
			}

			const weatherData = (await result.json()) as any;

			// 4. Memeriksa struktur respons
			if (!Array.isArray(weatherData.data)) {
				return response.error(res, null, "Format data prakiraan BMKG tidak sesuai");
			}

			// BMKG mengelompokkan cuaca berdasarkan beberapa periode.
			// Kita gabungkan seluruh kelompok menjadi satu array.
			const forecasts = weatherData.data.flatMap((item: any) => {
				if (!Array.isArray(item.cuaca)) {
					return [];
				}

				return item.cuaca.flat();
			});

			if (forecasts.length === 0) {
				return response.error(res, null, "Data prakiraan cuaca tidak ditemukan");
			}

			// Waktu pengambilan data dari BMKG
			const fetchedAt = new Date();
			let savedCount = 0;

			// 5. Menyimpan prakiraan ke WeatherLog
			for (const forecast of forecasts) {
				if (!forecast.datetime) {
					continue;
				}

				const validAt = new Date(forecast.datetime);

				if (Number.isNaN(validAt.getTime())) {
					continue;
				}

				// Suhu, kelembapan, dan kecepatan angin dari BMKG
				const temperature = forecast.t != null ? Number(forecast.t) : null;

				const humidity = forecast.hu != null ? Number(forecast.hu) : null;

				const windSpeed = forecast.ws != null ? Number(forecast.ws) : null;

				// Lewati data numerik yang tidak valid
				if (
					(temperature !== null && !Number.isFinite(temperature)) ||
					(humidity !== null && !Number.isFinite(humidity)) ||
					(windSpeed !== null && !Number.isFinite(windSpeed))
				) {
					continue;
				}

				// Waktu penerbitan analisis jika tersedia
				const issuedAt = forecast.analysis_date
					? new Date(forecast.analysis_date)
					: null;

				const validIssuedAt =
					issuedAt && !Number.isNaN(issuedAt.getTime()) ? issuedAt : null;

				const weatherLogData = {
					temperature,
					humidity,
					windSpeed,
					weatherCondition: forecast.weather_desc ?? null,
					// API prakiraan cuaca umum tidak selalu menyediakan
					// tinggi gelombang laut.
					waveHeight: null,
					recordedAt: validAt,
					source: "BMKG Prakiraan Cuaca",
					dataType: "FORECAST" as const,
					provider: "BMKG",
					issuedAt: validIssuedAt,
					validAt,
					fetchedAt,
				};

				// Cari data prakiraan yang sudah tersimpan untuk
				// lokasi dan waktu berlaku yang sama.
				const existing = await prisma.weatherLog.findFirst({
					where: {
						locationId: location.id,
						provider: "BMKG",
						dataType: "FORECAST",
						validAt,
					},
				});

				if (existing) {
					await prisma.weatherLog.update({
						where: {
							id: existing.id,
						},
						data: weatherLogData,
					});
				} else {
					await prisma.weatherLog.create({
						data: {
							locationId: location.id,
							...weatherLogData,
						},
					});
				}

				savedCount++;
			}

			return response.success(
				res,
				{
					locationId: location.id,
					locationName: location.address,
					provider: "BMKG",
					totalForecasts: forecasts.length,
					savedCount,
					fetchedAt,
				},
				"Success to synchronize weather data from BMKG",
			);
		} catch (error) {
			console.error("BMKG synchronization error:", error);

			return response.error(
				res,
				error,
				"Failed to synchronize weather data from BMKG",
			);
		}
	},

	// Mengambil prakiraan cuaca BMKG berdasarkan lokasi
	async getForecast(req: Request, res: Response) {
		try {
			const locationId = req.params.locationId;

			// 1. Validasi ID lokasi
			if (typeof locationId !== "string" || !locationId.trim()) {
				return response.error(res, null, "Location ID tidak valid");
			}

			// 2. Ambil lokasi dari database
			const location = await prisma.location.findUnique({
				where: {
					id: locationId,
				},
			});

			if (!location) {
				return response.error(res, null, "Location tidak ditemukan");
			}

			// 3. Pastikan lokasi sudah memiliki kode BMKG
			const bmkgAreaCode = location.bmkgAreaCode;

			if (!bmkgAreaCode) {
				return response.error(
					res,
					null,
					"Kode wilayah BMKG belum tersedia. Jalankan geocoding terlebih dahulu.",
				);
			}

			// 4. Request prakiraan cuaca ke API BMKG
			const url = new URL("https://api.bmkg.go.id/publik/prakiraan-cuaca");

			url.searchParams.set("adm4", bmkgAreaCode);

			const result = await fetch(url, {
				headers: {
					Accept: "application/json",
				},
				signal: AbortSignal.timeout(15000),
			});

			if (!result.ok) {
				throw new Error(`BMKG API HTTP ${result.status}`);
			}

			const bmkgData = (await result.json()) as {
				lokasi?: {
					adm4?: string;
					desa?: string;
					kecamatan?: string;
					kotkab?: string;
					provinsi?: string;
					timezone?: string;
				};
				data?: Array<{
					cuaca?: Array<
						Array<{
							datetime?: string;
							local_datetime?: string;
							analysis_date?: string;
							t?: number;
							hu?: number;
							weather_desc?: string;
							weather_desc_en?: string;
							ws?: number;
							wd?: string;
							tcc?: number;
							tp?: number;
							vs_text?: string;
						}>
					>;
				}>;
			};

			// 5. Validasi respons BMKG
			if (bmkgData.lokasi?.adm4 !== bmkgAreaCode || !bmkgData.data?.length) {
				return response.error(
					res,
					null,
					"Data prakiraan cuaca BMKG tidak tersedia untuk lokasi ini",
				);
			}

			// 6. Gabungkan prakiraan dari seluruh kelompok data
			const forecasts = bmkgData.data.flatMap((item) => (item.cuaca ?? []).flat());

			if (forecasts.length === 0) {
				return response.error(res, null, "Data prakiraan cuaca kosong");
			}

			// 7. Simpan prakiraan cuaca ke WeatherLog
			const fetchedAt = new Date();

			const weatherLogs = forecasts
				.filter(
					(forecast) =>
						forecast.local_datetime &&
						Number.isFinite(forecast.t) &&
						Number.isFinite(forecast.hu),
				)
				.map((forecast) => {
					const validAt = new Date(
						`${forecast.local_datetime!.replace(" ", "T")}+07:00`,
					);

					const issuedAt = forecast.analysis_date
						? new Date(`${forecast.analysis_date.replace(" ", "T")}+07:00`)
						: null;

					if (Number.isNaN(validAt.getTime())) {
						return null;
					}

					return {
						locationId: location.id,
						temperature: forecast.t ?? null,
						humidity: forecast.hu ?? null,
						windSpeed: forecast.ws ?? null,
						weatherCondition: forecast.weather_desc ?? null,
						waveHeight: null,
						recordedAt: validAt,
						source: "BMKG",
						dataType: "FORECAST" as const,
						provider: "BMKG",
						issuedAt: issuedAt && !Number.isNaN(issuedAt.getTime()) ? issuedAt : null,
						validAt,
						fetchedAt,
					};
				})
				.filter((log) => log !== null);

			if (weatherLogs.length === 0) {
				return response.error(
					res,
					null,
					"Tidak ada data prakiraan cuaca valid untuk disimpan",
				);
			}

			// Simpan atau perbarui prakiraan cuaca
			for (const log of weatherLogs) {
				const existingLog = await prisma.weatherLog.findFirst({
					where: {
						locationId: log.locationId,
						validAt: log.validAt,
						dataType: "FORECAST",
						provider: "BMKG",
					},
				});

				if (existingLog) {
					await prisma.weatherLog.update({
						where: {
							id: existingLog.id,
						},
						data: {
							temperature: log.temperature,
							humidity: log.humidity,
							windSpeed: log.windSpeed,
							weatherCondition: log.weatherCondition,
							issuedAt: log.issuedAt,
							fetchedAt: log.fetchedAt,
							source: log.source,
						},
					});
				} else {
					await prisma.weatherLog.create({
						data: log,
					});
				}
			}

			// 7. Kembalikan prakiraan cuaca
			return response.success(
				res,
				{
					locationId: location.id,
					locationAddress: location.address,
					coordinates: {
						latitude: Number(location.latitude),
						longitude: Number(location.longitude),
					},
					bmkgArea: bmkgData.lokasi,
					forecastCount: forecasts.length,
					forecasts,
					source: "BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)",
				},
				"Prakiraan cuaca berhasil diambil",
			);
		} catch (error) {
			console.error("Get weather forecast error:", error);

			return response.error(res, error, "Gagal mengambil prakiraan cuaca BMKG");
		}
	},
};
