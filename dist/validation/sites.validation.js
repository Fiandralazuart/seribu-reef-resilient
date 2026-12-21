"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tourismSiteIdSchema = exports.updateTourismSiteSchema = exports.createTourismSiteSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const tourismStatusEnum = zod_1.default.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
const operationalStatusEnum = zod_1.default.enum(["ACTIVE", "INACTIVE", "MAINTENANCE"]);
const timeSchema = zod_1.default.iso.time({
    precision: 0,
    error: "Format waktu harus HH:mm:ss",
});
exports.createTourismSiteSchema = zod_1.default.object({
    name: zod_1.default
        .string()
        .trim()
        .min(1, "Nama lokasi wisata wajib diisi")
        .max(150, "Nama lokasi wisata maksimal 150 karakter"),
    category: zod_1.default
        .string()
        .trim()
        .min(1, "Kategori wisata wajib diisi")
        .max(100, "Kategori wisata maksimal 100 karakter"),
    description: zod_1.default.string().nullable().optional(),
    address: zod_1.default.string().nullable().optional(),
    latitude: zod_1.default
        .number()
        .min(-90, "Latitude minimal -90")
        .max(90, "Latitude maksimal 90"),
    longitude: zod_1.default
        .number()
        .min(-180, "Longitude minimal -180")
        .max(180, "Longitude maksimal 180"),
    imageUrl: zod_1.default.url({ error: "URL gambar tidak valid" }).nullable().optional(),
    status: tourismStatusEnum.default("DRAFT"),
    operationalStatus: operationalStatusEnum.default("ACTIVE"),
    capacityLimit: zod_1.default
        .number()
        .int("Kapasitas harus berupa bilangan bulat")
        .positive("Kapasitas harus lebih dari 0")
        .nullable()
        .optional(),
    openingTime: timeSchema.nullable().optional(),
    closingTime: timeSchema.nullable().optional(),
    bmkgAreaCode: zod_1.default.string().optional(),
    bmkgMarineCode: zod_1.default.string().trim().min(1).optional(),
});
exports.updateTourismSiteSchema = zod_1.default
    .object({
    name: zod_1.default.string().trim().min(1).max(150).optional(),
    category: zod_1.default.string().trim().min(1).max(100).optional(),
    description: zod_1.default.string().nullable().optional(),
    address: zod_1.default.string().nullable().optional(),
    imageUrl: zod_1.default.url().nullable().optional(),
    status: tourismStatusEnum.optional(),
    operationalStatus: operationalStatusEnum.optional(),
    capacityLimit: zod_1.default.number().int().positive().nullable().optional(),
    openingTime: timeSchema.nullable().optional(),
    closingTime: timeSchema.nullable().optional(),
    latitude: zod_1.default.number().min(-90).max(90).optional(),
    longitude: zod_1.default.number().min(-180).max(180).optional(),
})
    .refine((data) => Object.keys(data).length > 0, {
    message: "Minimal satu field harus diisi",
});
exports.tourismSiteIdSchema = zod_1.default.object({
    id: zod_1.default.uuid({
        error: "Tourism site ID harus berupa UUID yang valid",
    }),
});
//# sourceMappingURL=sites.validation.js.map