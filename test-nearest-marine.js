const fs = require("fs");

const geo = JSON.parse(fs.readFileSync("marine-areas.geojson", "utf8"));

const point = {
	lat: -7.7142067,
	lon: 113.8091755,
};

// Menghitung jarak dua titik dalam kilometer
function haversine(lat1, lon1, lat2, lon2) {
	const R = 6371;
	const toRad = (deg) => (deg * Math.PI) / 180;

	const dLat = toRad(lat2 - lat1);
	const dLon = toRad(lon2 - lon1);

	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;

	return 2 * R * Math.asin(Math.sqrt(a));
}

// Menghitung jarak ke segmen garis secara pendekatan.
// Koordinat dikonversi ke bidang lokal agar jarak dapat dibandingkan.
function distanceToSegmentKm(point, a, b) {
	const lat0 = (point.lat * Math.PI) / 180;
	const scaleX = 111.32 * Math.cos(lat0);
	const scaleY = 110.574;

	const x = (lon) => lon * scaleX;
	const y = (lat) => lat * scaleY;

	const px = x(point.lon);
	const py = y(point.lat);

	const ax = x(a[0]);
	const ay = y(a[1]);
	const bx = x(b[0]);
	const by = y(b[1]);

	const dx = bx - ax;
	const dy = by - ay;

	const lengthSquared = dx * dx + dy * dy;

	const t =
		lengthSquared === 0
			? 0
			: Math.max(
					0,
					Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lengthSquared),
				);

	const nearestX = ax + t * dx;
	const nearestY = ay + t * dy;

	return Math.hypot(px - nearestX, py - nearestY);
}

function getRings(geometry) {
	if (geometry.type === "Polygon") {
		return geometry.coordinates;
	}

	if (geometry.type === "MultiPolygon") {
		return geometry.coordinates.flat();
	}

	return [];
}

const results = geo.features
	.map((feature) => {
		const rings = getRings(feature.geometry);
		let minDistance = Infinity;

		for (const ring of rings) {
			for (let i = 0; i < ring.length - 1; i++) {
				const distance = distanceToSegmentKm(point, ring[i], ring[i + 1]);

				minDistance = Math.min(minDistance, distance);
			}
		}

		return {
			code: feature.properties.ID_MAR,
			area: feature.properties.perairan,
			distanceKm: minDistance,
		};
	})
	.filter((item) => Number.isFinite(item.distanceKm))
	.sort((a, b) => a.distanceKm - b.distanceKm);

console.log("Koordinat:", point);
console.log("\n5 wilayah perairan terdekat:");

console.table(
	results.slice(0, 5).map((item) => ({
		code: item.code,
		area: item.area,
		distanceKm: Number(item.distanceKm.toFixed(2)),
	})),
);
