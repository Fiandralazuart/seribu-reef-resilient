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

export default validateBMKGAreaCode;
