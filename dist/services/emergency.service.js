"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEmergencyReport = exports.updateEmergencyReportStatus = exports.getEmergencyReportsByReporter = exports.getEmergencyReportById = exports.getEmergencyReports = exports.createEmergencyReport = void 0;
const crypto_1 = require("crypto");
const prisma_1 = require("../../generated/prisma");
const prisma_2 = require("../utils/prisma");
const generateReportCode = () => {
    const now = new Date();
    const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const random = (0, crypto_1.randomBytes)(3).toString("hex").toUpperCase();
    return `EMG-${date}-${random}`;
};
const createEmergencyReport = async (input, reporterId) => {
    const destination = await prisma_2.prisma.tourismSite.findUnique({
        where: {
            id: input.destinationId,
        },
        select: {
            id: true,
        },
    });
    if (!destination) {
        throw new Error("Destinasi wisata tidak ditemukan");
    }
    return prisma_2.prisma.emergencyReport.create({
        data: {
            reportCode: generateReportCode(),
            category: input.category,
            urgency: input.urgency ?? prisma_1.EmergencyUrgency.MEDIUM,
            description: input.description,
            specificLocation: input.specificLocation,
            initialAction: input.initialAction,
            photoUrl: input.photoUrl,
            destinationId: input.destinationId,
            reporterId,
            status: prisma_1.EmergencyStatus.OPEN,
        },
        include: {
            destination: {
                select: {
                    id: true,
                    name: true,
                },
            },
            reporter: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
        },
    });
};
exports.createEmergencyReport = createEmergencyReport;
const getEmergencyReports = async (filters = {}) => {
    const { status, category, urgency, destinationId, page = 1, limit = 10, } = filters;
    const skip = (page - 1) * limit;
    const where = {
        ...(status && { status }),
        ...(category && { category }),
        ...(urgency && { urgency }),
        ...(destinationId && { destinationId }),
    };
    const [reports, total] = await prisma_2.prisma.$transaction([
        prisma_2.prisma.emergencyReport.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                createdAt: "desc",
            },
            include: {
                destination: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                reporter: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                handler: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        }),
        prisma_2.prisma.emergencyReport.count({
            where,
        }),
    ]);
    return {
        data: reports,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
};
exports.getEmergencyReports = getEmergencyReports;
const getEmergencyReportById = async (id) => {
    const report = await prisma_2.prisma.emergencyReport.findUnique({
        where: {
            id,
        },
        include: {
            destination: true,
            reporter: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
            handler: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
        },
    });
    if (!report) {
        throw new Error("Emergency report tidak ditemukan");
    }
    return report;
};
exports.getEmergencyReportById = getEmergencyReportById;
const getEmergencyReportsByReporter = async (reporterId, filters = {}) => {
    const { status, category, urgency, page = 1, limit = 10 } = filters;
    const skip = (page - 1) * limit;
    const where = {
        reporterId,
        ...(status && { status }),
        ...(category && { category }),
        ...(urgency && { urgency }),
    };
    const [reports, total] = await prisma_2.prisma.$transaction([
        prisma_2.prisma.emergencyReport.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                createdAt: "desc",
            },
            include: {
                destination: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        }),
        prisma_2.prisma.emergencyReport.count({
            where,
        }),
    ]);
    return {
        data: reports,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
};
exports.getEmergencyReportsByReporter = getEmergencyReportsByReporter;
const updateEmergencyReportStatus = async (id, handlerId, input) => {
    const report = await prisma_2.prisma.emergencyReport.findUnique({
        where: {
            id,
        },
    });
    if (!report) {
        throw new Error("Emergency report tidak ditemukan");
    }
    const allowedTransitions = {
        OPEN: [prisma_1.EmergencyStatus.ACKNOWLEDGED],
        ACKNOWLEDGED: [prisma_1.EmergencyStatus.IN_PROGRESS],
        IN_PROGRESS: [prisma_1.EmergencyStatus.RESOLVED],
        RESOLVED: [prisma_1.EmergencyStatus.CLOSED],
        CLOSED: [],
    };
    if (!allowedTransitions[report.status].includes(input.status)) {
        throw new Error(`Status tidak dapat diubah dari ${report.status} menjadi ${input.status}`);
    }
    const now = new Date();
    return prisma_2.prisma.emergencyReport.update({
        where: {
            id,
        },
        data: {
            status: input.status,
            handlingNotes: input.handlingNotes,
            handler: {
                connect: {
                    id: handlerId,
                },
            },
            ...(input.status === prisma_1.EmergencyStatus.ACKNOWLEDGED && {
                acknowledgedAt: now,
            }),
            ...(input.status === prisma_1.EmergencyStatus.RESOLVED && {
                resolvedAt: now,
            }),
            ...(input.status === prisma_1.EmergencyStatus.CLOSED && {
                closedAt: now,
            }),
        },
        include: {
            destination: {
                select: {
                    id: true,
                    name: true,
                },
            },
            reporter: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
            handler: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
        },
    });
};
exports.updateEmergencyReportStatus = updateEmergencyReportStatus;
const deleteEmergencyReport = async (id) => {
    const report = await prisma_2.prisma.emergencyReport.findUnique({
        where: {
            id,
        },
    });
    if (!report) {
        throw new Error("Emergency report tidak ditemukan");
    }
    if (report.status === prisma_1.EmergencyStatus.IN_PROGRESS ||
        report.status === prisma_1.EmergencyStatus.RESOLVED ||
        report.status === prisma_1.EmergencyStatus.CLOSED) {
        throw new Error("Laporan yang sedang atau sudah ditangani tidak dapat dihapus");
    }
    return prisma_2.prisma.emergencyReport.delete({
        where: {
            id,
        },
    });
};
exports.deleteEmergencyReport = deleteEmergencyReport;
//# sourceMappingURL=emergency.service.js.map