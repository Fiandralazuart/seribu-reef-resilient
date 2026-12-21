"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlertQuerySchema = exports.AlertParamsSchema = exports.UpdateAlertStatusSchema = exports.CreateAlertSchema = exports.AlertStatusSchema = exports.AlertSeveritySchema = exports.AlertTypeSchema = void 0;
const zod_1 = require("zod");
exports.AlertTypeSchema = zod_1.z.enum([
    "EMERGENCY",
    "WEATHER",
    "SECURITY",
    "ENVIRONMENT",
    "DEVICE",
    "SYSTEM",
    "OTHER",
]);
exports.AlertSeveritySchema = zod_1.z.enum([
    "LOW",
    "MEDIUM",
    "HIGH",
    "CRITICAL",
]);
exports.AlertStatusSchema = zod_1.z.enum([
    "NEW",
    "ACKNOWLEDGED",
    "RESOLVED",
    "DISMISSED",
]);
exports.CreateAlertSchema = zod_1.z.object({
    type: exports.AlertTypeSchema,
    severity: exports.AlertSeveritySchema,
    title: zod_1.z
        .string()
        .trim()
        .min(3, "Judul alert minimal 3 karakter")
        .max(150, "Judul alert maksimal 150 karakter"),
    message: zod_1.z
        .string()
        .trim()
        .min(5, "Pesan alert minimal 5 karakter")
        .max(2000, "Pesan alert maksimal 2000 karakter"),
    source: zod_1.z
        .string()
        .trim()
        .min(2, "Source minimal 2 karakter")
        .max(100, "Source maksimal 100 karakter"),
    destinationId: zod_1.z.string().uuid().optional().nullable(),
    emergencyReportId: zod_1.z.string().uuid().optional().nullable(),
});
exports.UpdateAlertStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(["ACKNOWLEDGED", "RESOLVED", "DISMISSED"]),
});
exports.AlertParamsSchema = zod_1.z.object({
    id: zod_1.z.string().uuid("ID alert tidak valid"),
});
exports.AlertQuerySchema = zod_1.z.object({
    type: exports.AlertTypeSchema.optional(),
    severity: exports.AlertSeveritySchema.optional(),
    status: exports.AlertStatusSchema.optional(),
    destinationId: zod_1.z.string().uuid().optional(),
    search: zod_1.z.string().trim().optional(),
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).default(10),
});
//# sourceMappingURL=alert.validation.js.map