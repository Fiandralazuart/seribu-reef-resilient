import type { Response } from "express";
import { ZodError } from "zod";
import { Prisma } from "../../generated/prisma";
import { logger } from "./logger";

type Pagination = {
	totalPages: number;
	current: number;
	total: number;
	limit: number;
};

export default {
	success(res: Response, data: unknown, message = "Success") {
		return res.status(200).json({
			meta: {
				status: 200,
				message,
			},
			data,
		});
	},

	created(res: Response, data: unknown, message = "Data created successfully") {
		return res.status(201).json({
			meta: {
				status: 201,
				message,
			},
			data,
		});
	},

	noContent(res: Response) {
		return res.status(204).send();
	},

	pagination(
		res: Response,
		data: unknown[],
		pagination: Pagination,
		message = "Data retrieved successfully",
	) {
		return res.status(200).json({
			meta: {
				status: 200,
				message,
			},
			data,
			pagination,
		});
	},

	error(res: Response, error: unknown, message = "Internal Server Error") {
		if (error instanceof ZodError) {
			return res.status(400).json({
				meta: {
					status: 400,
					message: "Validation Error",
				},
				data: error.flatten().fieldErrors,
			});
		}

		if (error instanceof Prisma.PrismaClientKnownRequestError) {
			logger.error(
				{
					err: error,
					code: error.code,
				},
				"Prisma database error",
			);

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

		if (error instanceof Prisma.PrismaClientInitializationError) {
			logger.error({ err: error }, "Prisma initialization error");

			return res.status(500).json({
				meta: {
					status: 500,
					message: "Database connection failed",
				},
				data: null,
			});
		}

		if (error instanceof Error) {
			logger.error({ err: error }, "Application error");

			return res.status(500).json({
				meta: {
					status: 500,
					message,
				},
				data: null,
			});
		}

		logger.error({ err: error }, "Unknown application error");

		return res.status(500).json({
			meta: {
				status: 500,
				message,
			},
			data: null,
		});
	},

	badRequest(res: Response, message = "Bad Request", data: unknown = null) {
		return res.status(400).json({
			meta: {
				status: 400,
				message,
			},
			data,
		});
	},

	unauthorized(res: Response, message = "Unauthorized") {
		return res.status(401).json({
			meta: {
				status: 401,
				message,
			},
			data: null,
		});
	},

	forbidden(res: Response, message = "Forbidden") {
		return res.status(403).json({
			meta: {
				status: 403,
				message,
			},
			data: null,
		});
	},

	notFound(res: Response, message = "Resource not found") {
		return res.status(404).json({
			meta: {
				status: 404,
				message,
			},
			data: null,
		});
	},

	conflict(res: Response, message = "Resource conflict") {
		return res.status(409).json({
			meta: {
				status: 409,
				message,
			},
			data: null,
		});
	},

	tooManyRequests(res: Response, message = "Too many requests") {
		return res.status(429).json({
			meta: {
				status: 429,
				message,
			},
			data: null,
		});
	},
};
