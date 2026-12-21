"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userQuerySchema = exports.userIdSchema = exports.updateUserRoleSchema = exports.updateUserStatusSchema = exports.updateUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    name: zod_1.z
        .string()
        .min(3, "Nama minimal 3 karakter")
        .max(100, "Nama maksimal 100 karakter"),
    email: zod_1.z.string().email("Format email tidak valid"),
    role: zod_1.z.enum(["ADMIN", "GUIDE", "WISATAWAN"]),
    phone: zod_1.z
        .string()
        .min(10, "Nomor telepon minimal 10 karakter")
        .max(20, "Nomor telepon maksimal 20 karakter")
        .nullable()
        .optional(),
});
exports.updateUserSchema = zod_1.z
    .object({
    name: zod_1.z
        .string()
        .min(3, "Nama minimal 3 karakter")
        .max(100, "Nama maksimal 100 karakter")
        .optional(),
    email: zod_1.z.string().email("Format email tidak valid").optional(),
    phone: zod_1.z
        .string()
        .min(10, "Nomor telepon minimal 10 karakter")
        .max(20, "Nomor telepon maksimal 20 karakter")
        .nullable()
        .optional(),
    photo: zod_1.z.string().url("Format URL foto tidak valid").nullable().optional(),
    role: zod_1.z.enum(["ADMIN", "GUIDE", "WISATAWAN"]).optional(),
    isActive: zod_1.z.boolean().optional(),
})
    .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "Minimal satu field harus diisi",
});
exports.updateUserStatusSchema = zod_1.z.object({
    isActive: zod_1.z.boolean(),
});
exports.updateUserRoleSchema = zod_1.z.object({
    role: zod_1.z.enum(["ADMIN", "GUIDE", "WISATAWAN"]),
});
exports.userIdSchema = zod_1.z.object({
    id: zod_1.z.string().min(1, "ID user tidak valid"),
});
exports.userQuerySchema = zod_1.z.object({
    search: zod_1.z.string().optional(),
    role: zod_1.z.enum(["ADMIN", "GUIDE", "WISATAWAN"]).optional(),
    isActive: zod_1.z.enum(["true", "false"]).optional(),
    page: zod_1.z.string().regex(/^\d+$/).optional(),
    limit: zod_1.z.string().regex(/^\d+$/).optional(),
});
//# sourceMappingURL=user.validation.js.map