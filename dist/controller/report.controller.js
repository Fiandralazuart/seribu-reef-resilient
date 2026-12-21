"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("../../generated/prisma");
const response_1 = __importDefault(require("../utils/response"));
const report_validation_1 = require("../validation/report.validation");
const prisma_2 = require("../utils/prisma");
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
};
const getUserId = (req) => {
    return req.user?.id;
};
const getParamId = (req) => {
    const id = req.params.id;
    return typeof id === "string" ? id : undefined;
};
const generateReportCode = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const random = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `RPT-${year}${month}${day}-${random}`;
};
const handleError = (res, error, message) => {
    return response_1.default.error(res, error, message);
};
exports.default = {
    async findReport(req, res) {
        try {
            const { status, destinationId, guideId, page = "1", limit = "10", } = req.query;
            const pageNumber = Math.max(Number(page) || 1, 1);
            const limitNumber = Math.min(Math.max(Number(limit) || 10, 1), 100);
            const skip = (pageNumber - 1) * limitNumber;
            const where = {};
            if (typeof status === "string") {
                where.status = status;
            }
            if (typeof destinationId === "string") {
                where.destinationId = destinationId;
            }
            if (typeof guideId === "string") {
                where.guideId = guideId;
            }
            const [reports, total] = await Promise.all([
                prisma_2.prisma.tripReport.findMany({
                    where,
                    include: reportInclude,
                    orderBy: {
                        createdAt: "desc",
                    },
                    skip,
                    take: limitNumber,
                }),
                prisma_2.prisma.tripReport.count({ where }),
            ]);
            return response_1.default.success(res, {
                data: reports,
                pagination: {
                    page: pageNumber,
                    limit: limitNumber,
                    total,
                    totalPages: Math.ceil(total / limitNumber),
                },
            }, "Success get trip reports");
        }
        catch (error) {
            return handleError(res, error, "Failed to get trip reports");
        }
    },
    async createReport(req, res) {
        try {
            const userId = getUserId(req);
            if (!userId) {
                return response_1.default.unauthorized(res, "Unauthorized");
            }
            const data = report_validation_1.createTripReportSchema.parse(req.body);
            const report = await prisma_2.prisma.tripReport.create({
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
                    status: prisma_1.TripReportStatus.MENUNGGU,
                    photos: {
                        create: data.photos?.map((photo) => ({
                            photoUrl: photo.photoUrl,
                            caption: photo.caption,
                        })),
                    },
                },
                include: reportInclude,
            });
            return response_1.default.success(res, report, "Success create trip report");
        }
        catch (error) {
            console.error("REPORT VALIDATION ERROR:", error);
            return handleError(res, error, "Failed to create trip report");
        }
    },
    async findReportById(req, res) {
        try {
            const id = getParamId(req);
            if (!id) {
                return response_1.default.error(res, "Invalid report ID", "Invalid ID");
            }
            const report = await prisma_2.prisma.tripReport.findUnique({
                where: {
                    id,
                },
                include: reportInclude,
            });
            if (!report) {
                return response_1.default.notFound(res, "Trip report not found");
            }
            return response_1.default.success(res, report, "Success get trip report");
        }
        catch (error) {
            return handleError(res, error, "Failed to get trip report");
        }
    },
    async updateReport(req, res) {
        try {
            const userId = getUserId(req);
            const id = getParamId(req);
            if (!userId) {
                return response_1.default.unauthorized(res, "Unauthorized");
            }
            if (!id) {
                return response_1.default.error(res, "Invalid report ID", "Invalid ID");
            }
            const data = report_validation_1.updateTripReportSchema.parse(req.body);
            const existingReport = await prisma_2.prisma.tripReport.findUnique({
                where: {
                    id,
                },
            });
            if (!existingReport) {
                return response_1.default.notFound(res, "Trip report not found");
            }
            if (existingReport.guideId !== userId) {
                return response_1.default.unauthorized(res, "You are not allowed to update this report");
            }
            if (existingReport.status !== prisma_1.TripReportStatus.MENUNGGU &&
                existingReport.status !== prisma_1.TripReportStatus.PERLU_PERBAIKAN) {
                return response_1.default.error(res, "Report cannot be updated in its current status", "Failed to update report");
            }
            const updateData = {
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
            const report = await prisma_2.prisma.$transaction(async (tx) => {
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
            });
            return response_1.default.success(res, report, "Success update trip report");
        }
        catch (error) {
            return handleError(res, error, "Failed to update trip report");
        }
    },
    async reviewReport(req, res) {
        try {
            const reviewerId = getUserId(req);
            const id = getParamId(req);
            if (!reviewerId) {
                return response_1.default.unauthorized(res, "Unauthorized");
            }
            if (!id) {
                return response_1.default.error(res, "Invalid report ID", "Invalid ID");
            }
            const data = report_validation_1.reviewTripReportSchema.parse(req.body);
            const existingReport = await prisma_2.prisma.tripReport.findUnique({
                where: {
                    id,
                },
            });
            if (!existingReport) {
                return response_1.default.notFound(res, "Trip report not found");
            }
            if (existingReport.status === prisma_1.TripReportStatus.TERVERIFIKASI) {
                return response_1.default.error(res, "Report has already been verified", "Failed to review report");
            }
            if (existingReport.status === prisma_1.TripReportStatus.DITOLAK) {
                return response_1.default.error(res, "Report has already been rejected", "Failed to review report");
            }
            // Validasi reviewNotes
            if ((data.status === prisma_1.TripReportStatus.PERLU_PERBAIKAN ||
                data.status === prisma_1.TripReportStatus.DITOLAK) &&
                !data.reviewNotes?.trim()) {
                return response_1.default.error(res, "Notes are required for this review status", "Failed to review report");
            }
            const report = await prisma_2.prisma.$transaction(async (tx) => {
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
            });
            return response_1.default.success(res, report, "Success review trip report");
        }
        catch (error) {
            return handleError(res, error, "Failed to review trip report");
        }
    },
    async deleteReport(req, res) {
        try {
            const userId = getUserId(req);
            const id = getParamId(req);
            if (!userId) {
                return response_1.default.unauthorized(res, "Unauthorized");
            }
            if (!id) {
                return response_1.default.error(res, "Invalid report ID", "Invalid ID");
            }
            const existingReport = await prisma_2.prisma.tripReport.findUnique({
                where: {
                    id,
                },
            });
            if (!existingReport) {
                return response_1.default.notFound(res, "Trip report not found");
            }
            if (existingReport.guideId !== userId) {
                return response_1.default.unauthorized(res, "You are not allowed to delete this report");
            }
            const report = await prisma_2.prisma.tripReport.delete({
                where: {
                    id,
                },
            });
            return response_1.default.success(res, report, "Success delete trip report");
        }
        catch (error) {
            return handleError(res, error, "Failed to delete trip report");
        }
    },
};
//# sourceMappingURL=report.controller.js.map