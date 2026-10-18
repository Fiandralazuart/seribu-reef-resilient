import { Response } from "express";
import { IReqUser } from "../utils/interface";
import {
    createUserDTO,
    createUserSchema,
    updateUserDTO,
    updateUserSchema,
    updateUserStatusSchema,
    updateUserRoleSchema,
    userIdSchema,
    userQuerySchema,
} from "../validation/user.validation";
import { PrismaClient, Prisma } from "../../generated/prisma";
import response from "../utils/response";
import { encrypt } from "../utils/encription";
import { USER_OMIT } from "../controller/auth.controller"

const prisma = new PrismaClient();

export default {
    async createUser(req: IReqUser, res: Response) {
        try {
            const io = req.app.get("io");

            const data: createUserDTO = createUserSchema.parse(req.body);

            const result = await prisma.user.create({
                data: {
                    name: data.name,
                    email: data.email,
                    role: data.role,
                    phone: data.phone ?? null,
                    photo: data.photo ?? null,
                    password: await encrypt(data.password),
                    isActive: true,
                    emailVerified: false,
                    createdBy: req.user!.id,
                },
                omit: USER_OMIT,
            });

            io?.emit("userCreated", result);

            response.created(res, result, "Success Create User");
        } catch (error) {
            const err = error as Error;
            response.error(res, err, "Failed Create User");
        }
    },

    async findUser(req: IReqUser, res: Response) {
        try {
            const query = userQuerySchema.parse(req.query);

            const page = Number(query.page ?? 1);
            const limit = Number(query.limit ?? 10);
            const skip = (page - 1) * limit;

            const where: Prisma.UserWhereInput = {};

            if (query.search) {
                where.OR = [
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
                            mode: "insensitive",
                        },
                    },
                ];
            }

            if (query.role) {
                where.role = query.role;
            }

            if (query.isActive !== undefined) {
                where.isActive = query.isActive === "true";
            }

            const [result, total] = await Promise.all([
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
                                name: true,
                                email: true,
                            },
                        },
                    },
                    omit: USER_OMIT,
                }),

                prisma.user.count({
                    where,
                }),
            ]);

            response.success(
                res,
                {
                    data: result,
                    pagination: {
                        page,
                        limit,
                        total,
                        totalPages: Math.ceil(total / limit),
                    },
                },
                "Success Get All Data",
            );
        } catch (error) {
            const err = error as Error;
            response.error(res, err, "Failed to findUser");
        }
    },

    async findUserById(req: IReqUser, res: Response) {
        try {
            const { id } = userIdSchema.parse(req.params);

            const result = await prisma.user.findUnique({
                where: {
                    id,
                },
                include: {
                    creator: {
                        select: {
                            name: true,
                            email: true,
                        },
                    },
                    updater: {
                        select: {
                            name: true,
                            email: true,
                        },
                    },
                },
                omit: USER_OMIT,
            });

            if (!result) {
                return response.notFound(res, "User is not found");
            }

            response.success(res, result, "Success Get One Data");
        } catch (error) {
            const err = error as Error;
            response.error(res, err, "Failed to findUserById");
        }
    },

    async updateUser(req: IReqUser, res: Response) {
        try {
            const io = req.app.get("io");

            const { id } = userIdSchema.parse(req.params);

            const data: updateUserDTO = updateUserSchema.parse(req.body);

            const updateData: Prisma.UserUpdateInput = {};

            if (data.name !== undefined) {
                updateData.name = data.name;
            }

            if (data.email !== undefined) {
                updateData.email = data.email;
            }

            if (data.phone !== undefined) {
                updateData.phone = data.phone;
            }

            if (data.photo !== undefined) {
                updateData.photo = data.photo;
            }

            updateData.updater = {
                connect: {
                    id: req.user!.id,
                },
            };

            const result = await prisma.user.update({
                where: {
                    id,
                },
                data: updateData,
                omit: USER_OMIT,
            });

            io?.emit("userUpdated", result);

            response.success(res, result, "Success Update User");
        } catch (error) {
            const err = error as Error;
            response.error(res, err, "Failed to Update User");
        }
    },

    async updateUserStatus(req: IReqUser, res: Response) {
        try {
            const io = req.app.get("io");

            const { id } = userIdSchema.parse(req.params);
            const data = updateUserStatusSchema.parse(req.body);

            if (id === req.user!.id && data.isActive === false) {
                return response.error(
                    res,
                    new Error("You cannot deactivate your own account"),
                    "Failed to Update User Status",
                );
            }

            const result = await prisma.user.update({
                where: {
                    id,
                },
                data: {
                    isActive: data.isActive,
                    updater: {
                        connect: {
                            id: req.user!.id,
                        },
                    },
                },
                omit: USER_OMIT,
            });

            io?.emit("userStatusUpdated", {
                id: result.id,
                isActive: result.isActive,
            });

            response.success(res, result, "Success Update User Status");
        } catch (error) {
            const err = error as Error;
            response.error(res, err, "Failed to Update User Status");
        }
    },

    async updateUserRole(req: IReqUser, res: Response) {
        try {
            const io = req.app.get("io");

            const { id } = userIdSchema.parse(req.params);
            const data = updateUserRoleSchema.parse(req.body);

            if (id === req.user!.id && data.role !== "ADMIN") {
                return response.error(
                    res,
                    new Error("You cannot remove your own ADMIN role"),
                    "Failed to Update User Role",
                );
            }

            const result = await prisma.user.update({
                where: {
                    id,
                },
                data: {
                    role: data.role,
                    updater: {
                        connect: {
                            id: req.user!.id,
                        },
                    },
                },
                omit: USER_OMIT,
            });

            io?.emit("userRoleUpdated", {
                id: result.id,
                role: result.role,
            });

            response.success(res, result, "Success Update User Role");
        } catch (error) {
            const err = error as Error;
            response.error(res, err, "Failed to Update User Role");
        }
    },

    async delete(req: IReqUser, res: Response) {
        try {
            const io = req.app.get("io");

            const { id } = userIdSchema.parse(req.params);

            if (id === req.user!.id) {
                return response.error(
                    res,
                    new Error("You cannot delete your own account"),
                    "Failed to Delete User",
                );
            }

            const result = await prisma.user.delete({
                where: {
                    id,
                },
                omit: USER_OMIT,
            });

            io?.emit("userDeleted", {
                id: result.id,
            });

            response.success(res, result, "Success Delete User");
        } catch (error) {
            const err = error as Error;
            response.error(res, err, "Failed to Delete User");
        }
    },
};