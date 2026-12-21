"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("../../generated/prisma");
const response_1 = __importDefault(require("../utils/response"));
const encription_1 = require("../utils/encription");
const user_validation_1 = require("../validation/user.validation");
const auth_controller_1 = require("./auth.controller");
const prisma = new prisma_1.PrismaClient();
exports.default = {
    // 1. CREATE USER
    async createUser(req, res) {
        try {
            const io = req.app.get("io");
            const data = user_validation_1.createUserSchema.parse(req.body);
            const defaultPassword = process.env.DEFAULT_USER_PASSWORD;
            if (!defaultPassword) {
                throw new Error("DEFAULT_USER_PASSWORD is not configured");
            }
            const result = await prisma.user.create({
                data: {
                    name: data.name,
                    email: data.email,
                    password: await (0, encription_1.encrypt)(defaultPassword),
                    role: data.role ?? "WISATAWAN",
                    phone: data.phone ?? null,
                    createdBy: req.user.id,
                },
            });
            io.emit("userCreated", result);
            return response_1.default.success(res, result, "Success Create User");
        }
        catch (error) {
            const err = error;
            if (error instanceof prisma_1.Prisma.PrismaClientKnownRequestError &&
                error.code === "P2002") {
                return res.status(409).json({
                    success: false,
                    message: "Email atau nomor telepon sudah digunakan",
                });
            }
            if (error instanceof Error && error.name === "ZodError") {
                return res.status(400).json({
                    success: false,
                    message: "Validasi data pengguna gagal",
                    errors: error.message,
                });
            }
            return response_1.default.error(res, err, "Failed Create User");
        }
    },
    // 2. GET ALL USERS
    async findUser(req, res) {
        try {
            const query = user_validation_1.userQuerySchema.parse(req.query);
            const page = Number(query.page ?? 1);
            const limit = Math.min(Number(query.limit ?? 10), 100);
            const skip = (page - 1) * limit;
            const where = {
                ...(query.role && {
                    role: query.role,
                }),
                ...(query.isActive !== undefined && {
                    isActive: query.isActive === "true",
                }),
                ...(query.search && {
                    OR: [
                        {
                            name: {
                                contains: query.search,
                                mode: "insensitive",
                            },
                        },
                        {
                            email: {
                                contains: query.search,
                                mode: "insensitive",
                            },
                        },
                        {
                            phone: {
                                contains: query.search,
                            },
                        },
                    ],
                }),
            };
            const [users, total] = await prisma.$transaction([
                prisma.user.findMany({
                    where,
                    skip,
                    take: limit,
                    orderBy: {
                        createdAt: "desc",
                    },
                    include: {
                        creator: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                            },
                        },
                    },
                    omit: auth_controller_1.USER_OMIT,
                }),
                prisma.user.count({ where }),
            ]);
            if (users.length === 0 && page === 1) {
                return response_1.default.notFound(res, "No Data Found");
            }
            return response_1.default.success(res, {
                data: users,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit),
                },
            }, "Success Get All Users");
        }
        catch (error) {
            const err = error;
            if (error instanceof Error && error.name === "ZodError") {
                return res.status(400).json({
                    success: false,
                    message: "Query tidak valid",
                    errors: error.message,
                });
            }
            return response_1.default.error(res, err, "Failed to Find Users");
        }
    },
    // 3. GET USER BY ID
    async findUserById(req, res) {
        try {
            const params = user_validation_1.userIdSchema.parse(req.params);
            const result = await prisma.user.findUnique({
                where: {
                    id: params.id,
                },
                include: {
                    creator: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                    updater: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
                omit: auth_controller_1.USER_OMIT,
            });
            if (!result) {
                return response_1.default.notFound(res, "User Not Found");
            }
            return response_1.default.success(res, result, "Success Get User By ID");
        }
        catch (error) {
            const err = error;
            if (error instanceof Error && error.name === "ZodError") {
                return res.status(400).json({
                    success: false,
                    message: "ID pengguna tidak valid",
                    errors: error.message,
                });
            }
            return response_1.default.error(res, err, "Failed to Find User By ID");
        }
    },
    // 4. UPDATE USER
    // Data profil, role, dan status ditangani dalam satu fungsi.
    async updateUser(req, res) {
        try {
            const io = req.app.get("io");
            const params = user_validation_1.userIdSchema.parse(req.params);
            const data = user_validation_1.updateUserSchema.parse(req.body);
            const updateData = {
                ...(data.name !== undefined && {
                    name: data.name,
                }),
                ...(data.email !== undefined && {
                    email: data.email,
                }),
                ...(data.phone !== undefined && {
                    phone: data.phone,
                }),
                ...(data.photo !== undefined && {
                    photo: data.photo,
                }),
                ...(data.role !== undefined && {
                    role: data.role,
                }),
                ...(data.isActive !== undefined && {
                    isActive: data.isActive,
                }),
                updater: {
                    connect: {
                        id: req.user.id,
                    },
                },
            };
            const result = await prisma.user.update({
                where: {
                    id: params.id,
                },
                data: updateData,
                omit: auth_controller_1.USER_OMIT,
            });
            io.emit("userUpdated", result);
            return response_1.default.success(res, result, "Success Update User");
        }
        catch (error) {
            const err = error;
            if (error instanceof prisma_1.Prisma.PrismaClientKnownRequestError &&
                error.code === "P2002") {
                return res.status(409).json({
                    success: false,
                    message: "Email atau nomor telepon sudah digunakan",
                });
            }
            if (error instanceof prisma_1.Prisma.PrismaClientKnownRequestError &&
                error.code === "P2025") {
                return response_1.default.notFound(res, "User Not Found");
            }
            if (error instanceof Error && error.name === "ZodError") {
                return res.status(400).json({
                    success: false,
                    message: "Data pembaruan tidak valid",
                    errors: error.message,
                });
            }
            return response_1.default.error(res, err, "Failed to Update User");
        }
    },
    // 5. DELETE USER
    async deleteUser(req, res) {
        try {
            const io = req.app.get("io");
            const params = user_validation_1.userIdSchema.parse(req.params);
            if (params.id === req.user.id) {
                return res.status(400).json({
                    success: false,
                    message: "Tidak dapat menghapus akun sendiri",
                });
            }
            const result = await prisma.user.delete({
                where: {
                    id: params.id,
                },
                omit: auth_controller_1.USER_OMIT,
            });
            io.emit("userDeleted", {
                id: result.id,
            });
            return response_1.default.success(res, result, "Success Delete User");
        }
        catch (error) {
            const err = error;
            if (error instanceof prisma_1.Prisma.PrismaClientKnownRequestError &&
                error.code === "P2025") {
                return response_1.default.notFound(res, "User Not Found");
            }
            if (error instanceof prisma_1.Prisma.PrismaClientKnownRequestError &&
                error.code === "P2003") {
                return res.status(409).json({
                    success: false,
                    message: "User masih memiliki relasi yang digunakan",
                });
            }
            if (error instanceof Error && error.name === "ZodError") {
                return res.status(400).json({
                    success: false,
                    message: "ID pengguna tidak valid",
                    errors: error.message,
                });
            }
            return response_1.default.error(res, err, "Failed to Delete User");
        }
    },
};
//# sourceMappingURL=user.controller.js.map