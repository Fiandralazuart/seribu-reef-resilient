"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const zod_1 = require("zod");
const prisma_1 = require("../../generated/prisma");
const logger_1 = require("./logger");
exports.default = {
    success(res, data, message = "Success") {
        return res.status(200).json({
            meta: {
                status: 200,
                message,
            },
            data,
        });
    },
    created(res, data, message = "Data created successfully") {
        return res.status(201).json({
            meta: {
                status: 201,
                message,
            },
            data,
        });
    },
    noContent(res) {
        return res.status(204).send();
    },
    pagination(res, data, pagination, message = "Data retrieved successfully") {
        return res.status(200).json({
            meta: {
                status: 200,
                message,
            },
            data,
            pagination,
        });
    },
    error(res, error, message = "Internal Server Error") {
        if (error instanceof zod_1.ZodError) {
            return res.status(400).json({
                meta: {
                    status: 400,
                    message: "Validation Error",
                },
                data: error.flatten().fieldErrors,
            });
        }
        if (error instanceof prisma_1.Prisma.PrismaClientKnownRequestError) {
            logger_1.logger.error({
                err: error,
                code: error.code,
            }, "Prisma database error");
            if (error.code === "P2002") {
                return res.status(409).json({
                    meta: {
                        status: 409,
                        message: "Data already exists",
                    },
                    data: {
                        code: error.code,
                    },
                });
            }
            if (error.code === "P2025") {
                return res.status(404).json({
                    meta: {
                        status: 404,
                        message: "Data not found",
                    },
                    data: {
                        code: error.code,
                    },
                });
            }
            if (error.code === "P2003") {
                return res.status(400).json({
                    meta: {
                        status: 400,
                        message: "Invalid related data",
                    },
                    data: {
                        code: error.code,
                    },
                });
            }
            return res.status(400).json({
                meta: {
                    status: 400,
                    message: "Database operation failed",
                },
                data: {
                    code: error.code,
                },
            });
        }
        if (error instanceof prisma_1.Prisma.PrismaClientInitializationError) {
            logger_1.logger.error({ err: error }, "Prisma initialization error");
            return res.status(500).json({
                meta: {
                    status: 500,
                    message: "Database connection failed",
                },
                data: null,
            });
        }
        if (error instanceof Error) {
            logger_1.logger.error({ err: error }, "Application error");
            return res.status(500).json({
                meta: {
                    status: 500,
                    message,
                },
                data: null,
            });
        }
        logger_1.logger.error({ err: error }, "Unknown application error");
        return res.status(500).json({
            meta: {
                status: 500,
                message,
            },
            data: null,
        });
    },
    badRequest(res, message = "Bad Request", data = null) {
        return res.status(400).json({
            meta: {
                status: 400,
                message,
            },
            data,
        });
    },
    unauthorized(res, message = "Unauthorized") {
        return res.status(401).json({
            meta: {
                status: 401,
                message,
            },
            data: null,
        });
    },
    forbidden(res, message = "Forbidden") {
        return res.status(403).json({
            meta: {
                status: 403,
                message,
            },
            data: null,
        });
    },
    notFound(res, message = "Resource not found") {
        return res.status(404).json({
            meta: {
                status: 404,
                message,
            },
            data: null,
        });
    },
    conflict(res, message = "Resource conflict") {
        return res.status(409).json({
            meta: {
                status: 409,
                message,
            },
            data: null,
        });
    },
    tooManyRequests(res, message = "Too many requests") {
        return res.status(429).json({
            meta: {
                status: 429,
                message,
            },
            data: null,
        });
    },
};
//# sourceMappingURL=response.js.map