import z from "zod";

const locationFields = {
    address: z.string().nullable().optional(),

    latitude: z
        .number()
        .min(-90, "Latitude minimal -90")
        .max(90, "Latitude maksimal 90"),

    longitude: z
        .number()
        .min(-180, "Longitude minimal -180")
        .max(180, "Longitude maksimal 180"),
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