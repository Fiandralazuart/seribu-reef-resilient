import { z } from "zod";

export const AlertTypeSchema = z.enum([
	"EMERGENCY",
	"WEATHER",
	"SECURITY",
	"ENVIRONMENT",
	"DEVICE",
	"SYSTEM",
	"OTHER",
]);

export const AlertSeveritySchema = z.enum([
	"LOW",
	"MEDIUM",
	"HIGH",
	"CRITICAL",
]);

export const AlertStatusSchema = z.enum([
	"NEW",
	"ACKNOWLEDGED",
	"RESOLVED",
	"DISMISSED",
]);

export const CreateAlertSchema = z.object({
	type: AlertTypeSchema,
	severity: AlertSeveritySchema,
	title: z
		.string()
		.trim()
		.min(3, "Judul alert minimal 3 karakter")
		.max(150, "Judul alert maksimal 150 karakter"),
	message: z
		.string()
		.trim()
		.min(5, "Pesan alert minimal 5 karakter")
		.max(2000, "Pesan alert maksimal 2000 karakter"),
	source: z
		.string()
		.trim()
		.min(2, "Source minimal 2 karakter")
		.max(100, "Source maksimal 100 karakter"),
	destinationId: z.string().uuid().optional().nullable(),
	emergencyReportId: z.string().uuid().optional().nullable(),
});

export const UpdateAlertStatusSchema = z.object({
	status: z.enum(["ACKNOWLEDGED", "RESOLVED", "DISMISSED"]),
});

export const AlertParamsSchema = z.object({
	id: z.string().uuid("ID alert tidak valid"),
});

export const AlertQuerySchema = z.object({
	type: AlertTypeSchema.optional(),
	severity: AlertSeveritySchema.optional(),
	status: AlertStatusSchema.optional(),
	destinationId: z.string().uuid().optional(),
	search: z.string().trim().optional(),
	page: z.coerce.number().int().min(1).default(1),
	limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type CreateAlertInput = z.infer<typeof CreateAlertSchema>;
export type UpdateAlertStatusInput = z.infer<typeof UpdateAlertStatusSchema>;
export type AlertQueryInput = z.infer<typeof AlertQuerySchema>;
