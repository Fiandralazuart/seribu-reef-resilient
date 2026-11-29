import { z } from "zod";

export const tripReportStatusSchema = z.enum([
	"MENUNGGU",
	"TERVERIFIKASI",
	"PERLU_PERBAIKAN",
	"DITOLAK",
]);

export const coralConditionSchema = z.enum([
	"BAIK",
	"SEDANG",
	"BURUK",
	"TIDAK_DIAMATI",
]);

export const waterConditionSchema = z.enum([
	"JERNIH",
	"AGAK_KERUH",
	"KERUH",
	"TIDAK_DIAMATI",
]);

export const marineWasteLevelSchema = z.enum([
	"TIDAK_ADA",
	"RENDAH",
	"SEDANG",
	"TINGGI",
	"TIDAK_DIAMATI",
]);

export const weatherConditionSchema = z.enum([
	"CERAH",
	"CERAH_BERAWAN",
	"BERAWAN",
	"HUJAN",
	"BADAI",
	"LAINNYA",
]);

export const tripReportPhotoSchema = z.object({
	photoUrl: z.string().url("URL foto tidak valid"),
	caption: z.string().max(1000).optional(),
});

export const createTripReportSchema = z.object({
	tripId: z.string().optional(),

	destinationId: z.string().uuid("ID destinasi tidak valid"),

	visitDate: z
		.string()
		.regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD"),

	visitorCount: z
		.number()
		.int("Jumlah pengunjung harus berupa bilangan bulat")
		.min(0, "Jumlah pengunjung tidak boleh negatif"),

	weatherCondition: weatherConditionSchema,

	coralCondition: coralConditionSchema,

	waterCondition: waterConditionSchema,

	marineWasteLevel: marineWasteLevelSchema,

	actionTaken: z.string().max(10000).optional(),

	observationNotes: z.string().max(10000).optional(),

	photos: z.array(tripReportPhotoSchema).optional(),
});

export const updateTripReportSchema = createTripReportSchema
	.partial()
	.refine((data) => Object.values(data).some((value) => value !== undefined), {
		message: "Minimal satu field harus diubah",
	});

export const reviewTripReportSchema = z.object({
	status: z.enum(["TERVERIFIKASI", "PERLU_PERBAIKAN", "DITOLAK"]),
	reviewNotes: z.string().optional().nullable(),
});

export type CreateTripReportInput = z.infer<typeof createTripReportSchema>;

export type UpdateTripReportInput = z.infer<typeof updateTripReportSchema>;

export type ReviewTripReportInput = z.infer<typeof reviewTripReportSchema>;
