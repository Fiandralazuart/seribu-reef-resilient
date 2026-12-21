"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emergencyReportIdSchema = exports.updateEmergencyReportStatusSchema = exports.createEmergencyReportSchema = void 0;
const zod_1 = require("zod");
exports.createEmergencyReportSchema = zod_1.z.object({
    category: zod_1.z.enum([
        "MEDICAL_ACCIDENT",
        "NATURAL_CONDITION",
        "SAFETY_SECURITY",
        "ENVIRONMENT",
        "OTHER",
    ]),
    urgency: zod_1.z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    description: zod_1.z.string().trim().min(1, "Description wajib diisi"),
    destinationId: zod_1.z.string().uuid("Destination ID tidak valid"),
    specificLocation: zod_1.z.string().trim().optional(),
    initialAction: zod_1.z.string().trim().optional(),
    photoUrl: zod_1.z.string().url("Photo URL tidak valid").optional(),
});
exports.updateEmergencyReportStatusSchema = zod_1.z.object({
    status: zod_1.z.enum([
        "ACKNOWLEDGED",
        "IN_PROGRESS",
        "RESOLVED",
        "CLOSED",
    ]),
    handlingNotes: zod_1.z.string().trim().optional(),
});
exports.emergencyReportIdSchema = zod_1.z.object({
    id: zod_1.z.string().uuid("Emergency report ID tidak valid"),
});
//# sourceMappingURL=emergency.validation.js.map