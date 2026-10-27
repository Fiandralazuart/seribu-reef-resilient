import { prisma } from "../utils/prisma";

const reverseGeocode = async (latitude: number, longitude: number) => {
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

	return (await result.json()) as {
		display_name?: string;
		address?: {
			village?: string;
			municipality?: string;
			town?: string;
			city?: string;
			county?: string;
			state?: string;
		};
	};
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
		throw new Error("Kode wilayah BMKG tidak valid atau data tidak tersedia");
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

	return (
		areas.find((area) => normalize(area.regency) === normalize(regency)) ?? null
	);
};

/**
 * Mencari dan menyimpan kode wilayah BMKG untuk suatu lokasi.
 */
export async function geocodeLocationById(locationId: string) {
	const location = await prisma.location.findUnique({
		where: { id: locationId },
	});

	if (!location) {
		throw new Error("Location tidak ditemukan");
	}

	// Jika kode wilayah sudah tersedia, tidak perlu geocoding ulang.
	if (location.bmkgAreaCode) {
		return location;
	}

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
		throw new Error("Koordinat lokasi tidak valid");
	}

	const geocoded = await reverseGeocode(latitude, longitude);

	const address = geocoded.address;

	if (!address) {
		throw new Error("Informasi wilayah tidak ditemukan dari geocoding");
	}

	const village = address.village ?? address.town ?? address.municipality;

	const regency = address.city ?? address.municipality ?? address.county;

	if (!village || !regency) {
		throw new Error("Nama desa atau kabupaten tidak ditemukan");
	}

	const bmkgArea = await findBMKGArea(village, regency);

	if (!bmkgArea) {
		throw new Error(
			`Kode wilayah BMKG tidak ditemukan untuk ${village}, ${regency}`,
		);
	}

	const bmkgLocation = await validateBMKGAreaCode(bmkgArea.adm4);

	const normalize = (value: string) =>
		value
			.toLowerCase()
			.replace(/^(kabupaten|kab\.|kota)\s*/i, "")
			.trim();

	if (
		normalize(village) !== normalize(bmkgLocation.desa ?? "") ||
		normalize(regency) !== normalize(bmkgLocation.kotkab ?? "")
	) {
		throw new Error("Wilayah hasil geocoding tidak cocok dengan kode BMKG");
	}

	return prisma.location.update({
		where: { id: locationId },
		data: {
			bmkgAreaCode: bmkgLocation.adm4,
		},
	});
}

/**
 * Mengambil prakiraan BMKG, menyimpannya ke weather_logs,
 * dan mengembalikan prakiraan yang waktunya paling dekat
 * dengan waktu sekarang.
 */
export async function syncForecastByLocationId(locationId: string) {
	const location = await prisma.location.findUnique({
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

	const bmkgData = (await result.json()) as {
		lokasi?: {
			adm4?: string;
			desa?: string;
			kecamatan?: string;
			kotkab?: string;
			provinsi?: string;
		};
		data?: Array<{
			cuaca?: Array<
				Array<{
					datetime?: string;
					local_datetime?: string;
					analysis_date?: string;
					t?: number;
					hu?: number;
					ws?: number;
					weather_desc?: string;
				}>
			>;
		}>;
	};

	if (
		bmkgData.lokasi?.adm4 !== location.bmkgAreaCode ||
		!bmkgData.data?.length
	) {
		throw new Error("Data prakiraan BMKG tidak tersedia untuk lokasi ini");
	}

	const forecasts = bmkgData.data.flatMap((item) => (item.cuaca ?? []).flat());

	const fetchedAt = new Date();
	const now = Date.now();

	// Konversi local_datetime ke waktu WIB.
	const parseLocalDate = (value?: string) => {
		if (!value) return null;

		const date = new Date(`${value.replace(" ", "T")}+07:00`);

		return Number.isNaN(date.getTime()) ? null : date;
	};

	// Simpan atau perbarui semua prakiraan yang valid.
	let savedCount = 0;

	for (const forecast of forecasts) {
		const validAt = parseLocalDate(forecast.local_datetime);

		if (
			!validAt ||
			!Number.isFinite(forecast.t) ||
			!Number.isFinite(forecast.hu)
		) {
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
			dataType: "FORECAST" as const,
			provider: "BMKG",
			issuedAt,
			validAt,
			fetchedAt,
		};

		const existing = await prisma.weatherLog.findFirst({
			where: {
				locationId,
				provider: "BMKG",
				dataType: "FORECAST",
				validAt,
			},
		});

		if (existing) {
			await prisma.weatherLog.update({
				where: { id: existing.id },
				data: logData,
			});
		} else {
			await prisma.weatherLog.create({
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
		.filter(
			(
				item,
			): item is {
				forecast: (typeof forecasts)[number];
				validAt: Date;
			} => item.validAt !== null,
		)
		.sort(
			(a, b) =>
				Math.abs(a.validAt.getTime() - now) - Math.abs(b.validAt.getTime() - now),
		)[0];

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
