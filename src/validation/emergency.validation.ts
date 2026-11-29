import { z } from "zod";

export const createEmergencyReportSchema = z.object({
    category: z.enum([
        "MEDICAL_ACCIDENT",
        "NATURAL_CONDITION",
        "SAFETY_SECURITY",
        "ENVIRONMENT",
        "OTHER",
    ]),
    urgency: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    description: z.string().trim().min(1, "Description wajib diisi"),
    destinationId: z.string().uuid("Destination ID tidak valid"),
    specificLocation: z.string().trim().optional(),
    initialAction: z.string().trim().optional(),
    photoUrl: z.string().url("Photo URL tidak valid").optional(),
});

export const updateEmergencyReportStatusSchema = z.object({
    status: z.enum([
        "ACKNOWLEDGED",
        "IN_PROGRESS",
        "RESOLVED",
        "CLOSED",
    ]),
    handlingNotes: z.string().trim().optional(),
});

export const emergencyReportIdSchema = z.object({
    id: z.string().uuid("Emergency report ID tidak valid"),
});