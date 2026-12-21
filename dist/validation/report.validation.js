"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewTripReportSchema = exports.updateTripReportSchema = exports.createTripReportSchema = exports.tripReportPhotoSchema = exports.weatherConditionSchema = exports.marineWasteLevelSchema = exports.waterConditionSchema = exports.coralConditionSchema = exports.tripReportStatusSchema = void 0;
const zod_1 = require("zod");
exports.tripReportStatusSchema = zod_1.z.enum([
    "MENUNGGU",
    "TERVERIFIKASI",
    "PERLU_PERBAIKAN",
    "DITOLAK",
]);
exports.coralConditionSchema = zod_1.z.enum([
    "BAIK",
    "SEDANG",
    "BURUK",
    "TIDAK_DIAMATI",
]);
exports.waterConditionSchema = zod_1.z.enum([
    "JERNIH",
    "AGAK_KERUH",
    "KERUH",
    "TIDAK_DIAMATI",
]);
exports.marineWasteLevelSchema = zod_1.z.enum([
    "TIDAK_ADA",
    "RENDAH",
    "SEDANG",
    "TINGGI",
    "TIDAK_DIAMATI",
]);
exports.weatherConditionSchema = zod_1.z.enum([
    "CERAH",
    "CERAH_BERAWAN",
    "BERAWAN",
    "HUJAN",
    "BADAI",
    "LAINNYA",
]);
exports.tripReportPhotoSchema = zod_1.z.object({
    photoUrl: zod_1.z.string().url("URL foto tidak valid"),
    caption: zod_1.z.string().max(1000).optional(),
});
exports.createTripReportSchema = zod_1.z.object({
    tripId: zod_1.z.string().optional(),
    destinationId: zod_1.z.string().uuid("ID destinasi tidak valid"),
    visitDate: zod_1.z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD"),
    visitorCount: zod_1.z
        .number()
        .int("Jumlah pengunjung harus berupa bilangan bulat")
        .min(0, "Jumlah pengunjung tidak boleh negatif"),
    weatherCondition: exports.weatherConditionSchema,
    coralCondition: exports.coralConditionSchema,
    waterCondition: exports.waterConditionSchema,
    marineWasteLevel: exports.marineWasteLevelSchema,
    actionTaken: zod_1.z.string().max(10000).optional(),
    observationNotes: zod_1.z.string().max(10000).optional(),
    photos: zod_1.z.array(exports.tripReportPhotoSchema).optional(),
});
exports.updateTripReportSchema = exports.createTripReportSchema
    .partial()
    .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "Minimal satu field harus diubah",
});
exports.reviewTripReportSchema = zod_1.z.object({
    status: zod_1.z.enum(["TERVERIFIKASI", "PERLU_PERBAIKAN", "DITOLAK"]),
    reviewNotes: zod_1.z.string().optional().nullable(),
});
//# sourceMappingURL=report.validation.js.map