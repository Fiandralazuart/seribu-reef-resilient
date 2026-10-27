interface NominatimAddress {
    village?: string;
    hamlet?: string;
    municipality?: string;
    town?: string;
    city?: string;
    county?: string;
    subdistrict?: string;
    city_district?: string;
    suburb?: string;
    state?: string;
    postcode?: string;
    country?: string;
    country_code?: string;
}

interface NominatimResponse {
    display_name?: string;
    address?: NominatimAddress;
}

const reverseGeocode = async (
    latitude: number,
    longitude: number,
): Promise<NominatimResponse> => {
    const url = new URL(
        "https://nominatim.openstreetmap.org/reverse",
    );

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
        throw new Error(
            `Reverse geocoding gagal: HTTP ${result.status}`,
        );
    }

    const data = (await result.json()) as NominatimResponse;

    return data;
};

export default reverseGeocode;