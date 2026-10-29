import { z } from "zod";

export const createUserSchema = z.object({
    name: z
        .string()
        .min(3, "Nama minimal 3 karakter")
        .max(100, "Nama maksimal 100 karakter"),

    email: z
        .string()
        .email("Format email tidak valid"),

    password: z
        .string()
        .min(8, "Password minimal 8 karakter"),

    role: z.enum(["ADMIN", "GUIDE", "WISATAWAN"]),

    phone: z
        .string()
        .min(10, "Nomor telepon minimal 10 karakter")
        .max(20, "Nomor telepon maksimal 20 karakter")
        .nullable()
        .optional(),

    photo: z
        .string()
        .url("Format URL foto tidak valid")
        .nullable()
        .optional(),
});

export type createUserDTO = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
    name: z
        .string()
        .min(3, "Nama minimal 3 karakter")
        .max(100, "Nama maksimal 100 karakter")
        .optional(),

    email: z
        .string()
        .email("Format email tidak valid")
        .optional(),

    phone: z
        .string()
        .min(10, "Nomor telepon minimal 10 karakter")
        .max(20, "Nomor telepon maksimal 20 karakter")
        .nullable()
        .optional(),

    photo: z
        .string()
        .url("Format URL foto tidak valid")
        .nullable()
        .optional(),
	role: z.enum(["ADMIN", "GUIDE", "WISATAWAN"]),
}).refine(
    (data) => Object.values(data).some((value) => value !== undefined),
    {
        message: "Minimal satu field harus diisi",
    },
);

export type updateUserDTO = z.infer<typeof updateUserSchema>;

export const updateUserStatusSchema = z.object({
    isActive: z.boolean(),
});

export type updateUserStatusDTO = z.infer<typeof updateUserStatusSchema>;

export const updateUserRoleSchema = z.object({
    role: z.enum(["ADMIN", "GUIDE", "WISATAWAN"]),
});

export type updateUserRoleDTO = z.infer<typeof updateUserRoleSchema>;

export const userIdSchema = z.object({
    id: z.string().min(1, "ID user tidak valid"),
});

export type userIdDTO = z.infer<typeof userIdSchema>;

export const userQuerySchema = z.object({
    search: z.string().optional(),
    role: z.enum(["ADMIN", "GUIDE", "WISATAWAN"]).optional(),
    isActive: z.enum(["true", "false"]).optional(),
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional(),
});

export type userQueryDTO = z.infer<typeof userQuerySchema>;