import { Request, Response } from "express";
import { Prisma, TripReportStatus } from "../../generated/prisma";
import { IReqUser } from "../utils/interface";
import response from "../utils/response";
import {
	createTripReportSchema,
	reviewTripReportSchema,
	updateTripReportSchema,
} from "../validation/report.validation";
import { prisma } from "../utils/prisma";

const reportInclude = {
	guide: {
		select: {
			id: true,
			name: true,
			email: true,
		},
	},
	destination: true,
	reviewer: {
		select: {
			id: true,
			name: true,
			email: true,
		},
	},
	photos: true,
	reviews: {
		include: {
			reviewer: {
				select: {
					id: true,
					name: true,
					email: true,
				},
			},
		},
		orderBy: {
			reviewedAt: "desc",
		},
	},
} satisfies Prisma.TripReportInclude;

const getUserId = (req: IReqUser): string | undefined => {
	return req.user?.id;
};

const getParamId = (req: IReqUser): string | undefined => {
	const id = req.params.id;

	return typeof id === "string" ? id : undefined;
};

const generateReportCode = (): string => {
	const date = new Date();
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");

	const random = Math.random().toString(36).substring(2, 7).toUpperCase();

	return `RPT-${year}${month}${day}-${random}`;
};

const handleError = (res: Response, error: unknown, message: string) => {
	return response.error(res, error, message);
};

export default {
	async findReport(req: IReqUser, res: Response) {
		try {
			const {
				status,
				destinationId,
				guideId,
				page = "1",
				limit = "10",
			} = req.query;

			const pageNumber = Math.max(Number(page) || 1, 1);
			const limitNumber = Math.min(Math.max(Number(limit) || 10, 1), 100);

			const skip = (pageNumber - 1) * limitNumber;

			const where: Prisma.TripReportWhereInput = {};

			if (typeof status === "string") {
				where.status = status as TripReportStatus;
			}

			if (typeof destinationId === "string") {
				where.destinationId = destinationId;
			}

			if (typeof guideId === "string") {
				where.guideId = guideId;
			}

			const [reports, total] = await Promise.all([
				prisma.tripReport.findMany({
					where,
					include: reportInclude,
					orderBy: {
						createdAt: "desc",
					},
					skip,
					take: limitNumber,
				}),
				prisma.tripReport.count({ where }),
			]);

			return response.success(
				res,
				{
					data: reports,
					pagination: {
						page: pageNumber,
						limit: limitNumber,
						total,
						totalPages: Math.ceil(total / limitNumber),
					},
				},
				"Success get trip reports",
			);
		} catch (error) {
			return handleError(res, error, "Failed to get trip reports");
		}
	},

	async createReport(req: IReqUser, res: Response) {
		try {
			const userId = getUserId(req);

			if (!userId) {
				return response.unauthorized(res, "Unauthorized");
			}

			const data = createTripReportSchema.parse(req.body);

			const report = await prisma.tripReport.create({
				data: {
					reportCode: generateReportCode(),
					tripId: data.tripId ?? null,
					guideId: userId,
					destinationId: data.destinationId,
					visitDate: new Date(`${data.visitDate}T00:00:00.000Z`),
					visitorCount: data.visitorCount,
					weatherCondition: data.weatherCondition,
					coralCondition: data.coralCondition,
					waterCondition: data.waterCondition,
					marineWasteLevel: data.marineWasteLevel,
					actionTaken: data.actionTaken,
					observationNotes: data.observationNotes,
					status: TripReportStatus.MENUNGGU,
					photos: {
						create: data.photos?.map((photo) => ({
							photoUrl: photo.photoUrl,
							caption: photo.caption,
						})),
					},
				},
				include: reportInclude,
			});

			return response.success(res, report, "Success create trip report");
		} catch (error) {
			console.error("REPORT VALIDATION ERROR:", error);

			return handleError(res, error, "Failed to create trip report");
		}
	},
	async findReportById(req: IReqUser, res: Response) {
		try {
			const id = getParamId(req);

			if (!id) {
				return response.error(res, "Invalid report ID", "Invalid ID");
			}

			const report = await prisma.tripReport.findUnique({
				where: {
					id,
				},
				include: reportInclude,
			});

			if (!report) {
				return response.notFound(res, "Trip report not found");
			}

			return response.success(res, report, "Success get trip report");
		} catch (error) {
			return handleError(res, error, "Failed to get trip report");
		}
	},

	async updateReport(req: IReqUser, res: Response) {
		try {
			const userId = getUserId(req);
			const id = getParamId(req);

			if (!userId) {
				return response.unauthorized(res, "Unauthorized");
			}

			if (!id) {
				return response.error(res, "Invalid report ID", "Invalid ID");
			}

			const data = updateTripReportSchema.parse(req.body);

			const existingReport = await prisma.tripReport.findUnique({
				where: {
					id,
				},
			});

			if (!existingReport) {
				return response.notFound(res, "Trip report not found");
			}

			if (existingReport.guideId !== userId) {
				return response.unauthorized(
					res,
					"You are not allowed to update this report",
				);
			}

			if (
				existingReport.status !== TripReportStatus.MENUNGGU &&
				existingReport.status !== TripReportStatus.PERLU_PERBAIKAN
			) {
				return response.error(
					res,
					"Report cannot be updated in its current status",
					"Failed to update report",
				);
			}

			const updateData: Prisma.TripReportUpdateInput = {
				tripId: data.tripId,
				destination: data.destinationId
					? {
							connect: {
								id: data.destinationId,
							},
						}
					: undefined,
				visitDate: data.visitDate,
				visitorCount: data.visitorCount,
				weatherCondition: data.weatherCondition,
				coralCondition: data.coralCondition,
				waterCondition: data.waterCondition,
				marineWasteLevel: data.marineWasteLevel,
				actionTaken: data.actionTaken,
				observationNotes: data.observationNotes,
			};

			const report = await prisma.$transaction(
				async (tx: Prisma.TransactionClient) => {
					if (data.photos) {
						await tx.tripReportPhoto.deleteMany({
							where: {
								tripReportId: id,
							},
						});

						updateData.photos = {
							create: data.photos.map((photo) => ({
								photoUrl: photo.photoUrl,
								caption: photo.caption,
							})),
						};
					}

					return tx.tripReport.update({
						where: {
							id,
						},
						data: updateData,
						include: reportInclude,
					});
				},
			);

			return response.success(res, report, "Success update trip report");
		} catch (error) {
			return handleError(res, error, "Failed to update trip report");
		}
	},

	async reviewReport(req: IReqUser, res: Response) {
		try {
			const reviewerId = getUserId(req);
			const id = getParamId(req);

			if (!reviewerId) {
				return response.unauthorized(res, "Unauthorized");
			}

			if (!id) {
				return response.error(res, "Invalid report ID", "Invalid ID");
			}

			const data = reviewTripReportSchema.parse(req.body);

			const existingReport = await prisma.tripReport.findUnique({
				where: {
					id,
				},
			});

			if (!existingReport) {
				return response.notFound(res, "Trip report not found");
			}

			if (existingReport.status === TripReportStatus.TERVERIFIKASI) {
				return response.error(
					res,
					"Report has already been verified",
					"Failed to review report",
				);
			}

			if (existingReport.status === TripReportStatus.DITOLAK) {
				return response.error(
					res,
					"Report has already been rejected",
					"Failed to review report",
				);
			}

			// Validasi reviewNotes
			if (
				(data.status === TripReportStatus.PERLU_PERBAIKAN ||
					data.status === TripReportStatus.DITOLAK) &&
				!data.reviewNotes?.trim()
			) {
				return response.error(
					res,
					"Notes are required for this review status",
					"Failed to review report",
				);
			}

			const report = await prisma.$transaction(
				async (tx: Prisma.TransactionClient) => {
					return tx.tripReport.update({
						where: {
							id,
						},
						data: {
							status: data.status,
							reviewerId,
							reviewedAt: new Date(),
							reviewNotes: data.reviewNotes,

							reviews: {
								create: {
									reviewerId,
									status: data.status,
									notes: data.reviewNotes,
									reviewedAt: new Date(),
								},
							},
						},
						include: reportInclude,
					});
				},
			);

			return response.success(res, report, "Success review trip report");
		} catch (error) {
			return handleError(res, error, "Failed to review trip report");
		}
	},
	async deleteReport(req: IReqUser, res: Response) {
		try {
			const userId = getUserId(req);
			const id = getParamId(req);

			if (!userId) {
				return response.unauthorized(res, "Unauthorized");
			}

			if (!id) {
				return response.error(res, "Invalid report ID", "Invalid ID");
			}

			const existingReport = await prisma.tripReport.findUnique({
				where: {
					id,
				},
			});

			if (!existingReport) {
				return response.notFound(res, "Trip report not found");
			}

			if (existingReport.guideId !== userId) {
				return response.unauthorized(
					res,
					"You are not allowed to delete this report",
				);
			}

			const report = await prisma.tripReport.delete({
				where: {
					id,
				},
			});

			return response.success(res, report, "Success delete trip report");
		} catch (error) {
			return handleError(res, error, "Failed to delete trip report");
		}
	},
};
