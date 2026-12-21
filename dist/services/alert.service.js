"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNewAlertCount = exports.deleteAlert = exports.updateAlertStatus = exports.getAlertById = exports.getAlerts = exports.createAlert = void 0;
const prisma_1 = require("../utils/prisma");
const prisma_2 = require("../../generated/prisma");
const generateAlertCode = () => {
    const date = new Date();
    const dateString = date.toISOString().slice(0, 10).replace(/-/g, "");
    const randomString = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ALT-${dateString}-${randomString}`;
};
const createAlert = async (input) => {
    return prisma_1.prisma.alert.create({
        data: {
            alertCode: generateAlertCode(),
            type: input.type,
            severity: input.severity,
            title: input.title,
            message: input.message,
            source: input.source,
            destinationId: input.destinationId ?? null,
            emergencyReportId: input.emergencyReportId ?? null,
            status: prisma_2.AlertStatus.NEW,
        },
        include: {
            destination: {
                select: {
                    id: true,
                    name: true,
                },
            },
            emergencyReport: {
                select: {
                    id: true,
                    reportCode: true,
                    category: true,
                    urgency: true,
                    status: true,
                },
            },
        },
    });
};
exports.createAlert = createAlert;
const getAlerts = async (query) => {
    const { type, severity, status, destinationId, search, page, limit } = query;
    const where = {
        type,
        severity,
        status,
        destinationId,
        ...(search
            ? {
                OR: [
                    {
                        alertCode: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        title: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        message: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        source: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                ],
            }
            : {}),
    };
    const skip = (page - 1) * limit;
    const [alerts, total] = await prisma_1.prisma.$transaction([
        prisma_1.prisma.alert.findMany({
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
                emergencyReport: {
                    select: {
                        id: true,
                        reportCode: true,
                        category: true,
                        urgency: true,
                        status: true,
                    },
                },
                acknowledgedBy: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        }),
        prisma_1.prisma.alert.count({ where }),
    ]);
    return {
        data: alerts,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};
exports.getAlerts = getAlerts;
const getAlertById = async (id) => {
    const alert = await prisma_1.prisma.alert.findUnique({
        where: {
            id,
        },
        include: {
            destination: {
                select: {
                    id: true,
                    name: true,
                },
            },
            emergencyReport: {
                select: {
                    id: true,
                    reportCode: true,
                    category: true,
                    urgency: true,
                    description: true,
                    specificLocation: true,
                    status: true,
                    createdAt: true,
                },
            },
            acknowledgedBy: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });
    if (!alert) {
        throw new Error("Alert tidak ditemukan");
    }
    return alert;
};
exports.getAlertById = getAlertById;
const updateAlertStatus = async (id, input, userId) => {
    const alert = await prisma_1.prisma.alert.findUnique({
        where: {
            id,
        },
    });
    if (!alert) {
        throw new Error("Alert tidak ditemukan");
    }
    const allowedTransitions = {
        NEW: [prisma_2.AlertStatus.ACKNOWLEDGED, prisma_2.AlertStatus.DISMISSED],
        ACKNOWLEDGED: [prisma_2.AlertStatus.RESOLVED, prisma_2.AlertStatus.DISMISSED],
        RESOLVED: [],
        DISMISSED: [],
    };
    if (!allowedTransitions[alert.status].includes(input.status)) {
        throw new Error(`Status Alert tidak dapat diubah dari ${alert.status} menjadi ${input.status}`);
    }
    const updateData = {
        status: input.status,
    };
    if (input.status === prisma_2.AlertStatus.ACKNOWLEDGED) {
        updateData.acknowledgedAt = new Date();
        updateData.acknowledgedBy = {
            connect: {
                id: userId,
            },
        };
    }
    if (input.status === prisma_2.AlertStatus.RESOLVED) {
        updateData.resolvedAt = new Date();
    }
    return prisma_1.prisma.alert.update({
        where: {
            id,
        },
        data: updateData,
        include: {
            destination: {
                select: {
                    id: true,
                    name: true,
                },
            },
            emergencyReport: {
                select: {
                    id: true,
                    reportCode: true,
                    category: true,
                    urgency: true,
                    status: true,
                },
            },
            acknowledgedBy: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });
};
exports.updateAlertStatus = updateAlertStatus;
const deleteAlert = async (id) => {
    const alert = await prisma_1.prisma.alert.findUnique({
        where: {
            id,
        },
    });
    if (!alert) {
        throw new Error("Alert tidak ditemukan");
    }
    return prisma_1.prisma.alert.delete({
        where: {
            id,
        },
    });
};
exports.deleteAlert = deleteAlert;
const getNewAlertCount = async () => {
    return await prisma_1.prisma.alert.count({
        where: {
            status: "NEW",
        },
    });
};
exports.getNewAlertCount = getNewAlertCount;
//# sourceMappingURL=alert.service.js.map