import z from "zod";

const tourismStatusEnum = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);

const operationalStatusEnum = z.enum(["ACTIVE", "INACTIVE", "MAINTENANCE"]);

const timeSchema = z.iso.time({
	precision: 0,
	error: "Format waktu harus HH:mm:ss",
});

export const createTourismSiteSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Nama lokasi wisata wajib diisi")
        .max(150, "Nama lokasi wisata maksimal 150 karakter"),

    category: z
        .string()
        .trim()
        .min(1, "Kategori wisata wajib diisi")
        .max(100, "Kategori wisata maksimal 100 karakter"),

    description: z.string().nullable().optional(),

    address: z.string().nullable().optional(),

    latitude: z
        .number()
        .min(-90, "Latitude minimal -90")
        .max(90, "Latitude maksimal 90"),

    longitude: z
        .number()
        .min(-180, "Longitude minimal -180")
        .max(180, "Longitude maksimal 180"),

    imageUrl: z.url({ error: "URL gambar tidak valid" }).nullable().optional(),

    status: tourismStatusEnum.default("DRAFT"),

    operationalStatus: operationalStatusEnum.default("ACTIVE"),

    capacityLimit: z
        .number()
        .int("Kapasitas harus berupa bilangan bulat")
        .positive("Kapasitas harus lebih dari 0")
        .nullable()
        .optional(),

    openingTime: timeSchema.nullable().optional(),

    closingTime: timeSchema.nullable().optional(),
});

export const updateTourismSiteSchema = z
	.object({
		name: z.string().trim().min(1).max(150).optional(),
		category: z.string().trim().min(1).max(100).optional(),
		description: z.string().nullable().optional(),
		address: z.string().nullable().optional(),
		imageUrl: z.url().nullable().optional(),
		status: tourismStatusEnum.optional(),
		operationalStatus: operationalStatusEnum.optional(),
		capacityLimit: z.number().int().positive().nullable().optional(),
		openingTime: timeSchema.nullable().optional(),
		closingTime: timeSchema.nullable().optional(),
		latitude: z.number().min(-90).max(90).optional(),
		longitude: z.number().min(-180).max(180).optional(),
	})
	.refine((data) => Object.keys(data).length > 0, {
		message: "Minimal satu field harus diisi",
	});

export const tourismSiteIdSchema = z.object({
	id: z.uuid({
		error: "Tourism site ID harus berupa UUID yang valid",
	}),
});
