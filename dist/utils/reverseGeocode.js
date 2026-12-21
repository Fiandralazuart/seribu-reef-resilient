"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const reverseGeocode = async (latitude, longitude) => {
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
    const data = (await result.json());
    return data;
};
exports.default = reverseGeocode;
//# sourceMappingURL=reverseGeocode.js.map