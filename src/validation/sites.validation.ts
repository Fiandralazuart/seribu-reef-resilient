import z from "zod";

// Enum status publikasi
const tourismStatusEnum = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);

// Enum status operasional
const operationalStatusEnum = z.enum(["ACTIVE", "INACTIVE", "MAINTENANCE"]);

// Schema untuk membuat tourism site
export const createTourismSiteSchema = z.object({
	locationId: z.uuid({
		error: "Location ID harus berupa UUID yang valid",
	}),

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

	imageUrl: z
		.url({
			error: "URL gambar tidak valid",
		})
		.nullable()
		.optional(),

	status: tourismStatusEnum.optional(),

	operationalStatus: operationalStatusEnum.optional(),

	capacityLimit: z
		.number()
		.int("Kapasitas harus berupa bilangan bulat")
		.positive("Kapasitas harus lebih dari 0")
		.nullable()
		.optional(),

	openingTime: z.iso
		.time({
			precision: 0,
			error: "Format jam buka harus HH:mm:ss",
		})
		.nullable()
		.optional(),

	closingTime: z.iso
		.time({
			precision: 0,
			error: "Format jam tutup harus HH:mm:ss",
		})
		.nullable()
		.optional(),
});

// Schema untuk memperbarui tourism site
export const updateTourismSiteSchema = createTourismSiteSchema
	.partial()
	.refine(
		(data) => Object.keys(data).length > 0,
		"Minimal satu field harus diisi",
	);

// Schema untuk validasi parameter ID
export const tourismSiteIdSchema = z.object({
	id: z.uuid({
		error: "Tourism site ID harus berupa UUID yang valid",
	}),
});
