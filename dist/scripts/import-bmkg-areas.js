"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const prisma_1 = require("../utils/prisma");
async function main() {
    const filePath = node_path_1.default.resolve("src/data/bmkg-areas.csv");
    const content = node_fs_1.default.readFileSync(filePath, "utf-8");
    const lines = content
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
    let currentProvince = "";
    let currentProvinceCode = "";
    let currentRegency = "";
    let currentRegencyCode = "";
    let currentDistrict = "";
    let currentDistrictCode = "";
    const areas = [];
    for (const line of lines) {
        const separatorIndex = line.indexOf(",");
        if (separatorIndex === -1) {
            continue;
        }
        const code = line.slice(0, separatorIndex).trim();
        const name = line.slice(separatorIndex + 1).trim();
        if (!code || !name) {
            continue;
        }
        const parts = code.split(".");
        if (parts.length === 1) {
            currentProvinceCode = code;
            currentProvince = name;
            continue;
        }
        if (parts.length === 2) {
            currentRegencyCode = code;
            currentRegency = name;
            continue;
        }
        if (parts.length === 3) {
            currentDistrictCode = code;
            currentDistrict = name;
            continue;
        }
        if (parts.length === 4) {
            areas.push({
                adm1: currentProvinceCode,
                adm2: currentRegencyCode,
                adm3: currentDistrictCode,
                adm4: code,
                province: currentProvince,
                regency: currentRegency,
                district: currentDistrict,
                village: name,
            });
        }
    }
    if (areas.length === 0) {
        throw new Error("Tidak ada data desa/kelurahan yang berhasil dibaca.");
    }
    console.log(`Total data desa/kelurahan: ${areas.length}`);
    let imported = 0;
    for (let i = 0; i < areas.length; i += 500) {
        const batch = areas.slice(i, i + 500);
        await prisma_1.prisma.$transaction(batch.map((area) => prisma_1.prisma.bMKGArea.upsert({
            where: { adm4: area.adm4 },
            update: {
                adm1: area.adm1,
                adm2: area.adm2,
                adm3: area.adm3,
                province: area.province,
                regency: area.regency,
                district: area.district,
                village: area.village,
            },
            create: area,
        })));
        imported += batch.length;
        console.log(`Progress: ${imported}/${areas.length}`);
    }
    console.log("Import referensi wilayah selesai.");
}
main()
    .catch((error) => {
    console.error("Import gagal:", error);
    process.exitCode = 1;
})
    .finally(async () => {
    await prisma_1.prisma.$disconnect();
});
//# sourceMappingURL=import-bmkg-areas.js.map