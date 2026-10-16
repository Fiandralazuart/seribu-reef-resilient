import z from "zod";

const locationFields = {
    name: z
        .string()
        .min(1, "Nama lokasi wajib diisi")
        .max(150, "Nama lokasi maksimal 150 karakter"),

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

    capacityLimit: z
        .number()
        .int("Kapasitas harus berupa bilangan bulat")
        .positive("Kapasitas harus lebih dari 0")
        .nullable()
        .optional(),

    operationalStatus: z
        .enum(["ACTIVE", "INACTIVE", "MAINTENANCE"])
        .optional(),
};

// Validasi untuk membuat lokasi
export const createLocationSchema = z.object(locationFields);

// Validasi untuk memperbarui lokasi
export const updateLocationSchema = createLocationSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        "Minimal satu field harus diisi",
    );

// Validasi parameter ID
export const locationIdSchema = z.object({
    id: z.uuid(),
});