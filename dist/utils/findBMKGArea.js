"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("./prisma");
const normalize = (value) => value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^(kabupaten|kab\.?|kota administrasi|kota)\s+/i, "")
    .replace(/\s+/g, " ")
    .replace(/\bpalangkaraya\b/g, "palangka raya")
    .trim();
const findBMKGArea = async (village, regency, district) => {
    const normalizedVillage = normalize(village);
    const normalizedRegency = normalize(regency);
    // 1. Prioritaskan kecocokan nama desa dan kabupaten.
    const villageMatches = await prisma_1.prisma.bMKGArea.findMany({
        where: {
            village: {
                equals: village.trim(),
                mode: "insensitive",
            },
        },
    });
    const exactVillage = villageMatches.find((area) => normalize(area.regency) === normalizedRegency);
    if (exactVillage) {
        return exactVillage;
    }
    // 2. Jika desa tidak ditemukan, coba nama kecamatan.
    if (district) {
        const districtMatches = await prisma_1.prisma.bMKGArea.findMany({
            where: {
                district: {
                    equals: district.trim(),
                    mode: "insensitive",
                },
                regency: {
                    equals: regency.trim(),
                    mode: "insensitive",
                },
            },
        });
        // Kecamatan dapat memiliki banyak desa.
        // Jangan memilih desa pertama secara sembarangan.
        if (districtMatches.length === 1) {
            return districtMatches[0];
        }
    }
    return null;
};
exports.default = findBMKGArea;
//# sourceMappingURL=findBMKGArea.js.map