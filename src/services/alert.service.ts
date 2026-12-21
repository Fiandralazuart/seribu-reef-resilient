import {
	CreateAlertInput,
	AlertQueryInput,
	UpdateAlertStatusInput,
} from "../validation/alert.validation";
import { prisma } from "../utils/prisma";
import { AlertStatus, Prisma } from "../../generated/prisma";

const generateAlertCode = () => {
	const date = new Date();
	const dateString = date.toISOString().slice(0, 10).replace(/-/g, "");

	const randomString = Math.random().toString(36).substring(2, 6).toUpperCase();

	return `ALT-${dateString}-${randomString}`;
};

export const createAlert = async (input: CreateAlertInput) => {
	return prisma.alert.create({
		data: {
			alertCode: generateAlertCode(),
			type: input.type,
			severity: input.severity,
			title: input.title,
			message: input.message,
			source: input.source,
			destinationId: input.destinationId ?? null,
			emergencyReportId: input.emergencyReportId ?? null,
			status: AlertStatus.NEW,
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

export const getAlerts = async (query: AlertQueryInput) => {
	const { type, severity, status, destinationId, search, page, limit } = query;

	const where: Prisma.AlertWhereInput = {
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

	const [alerts, total] = await prisma.$transaction([
		prisma.alert.findMany({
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
		prisma.alert.count({ where }),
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

export const getAlertById = async (id: string) => {
	const alert = await prisma.alert.findUnique({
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

export const updateAlertStatus = async (
	id: string,
	input: UpdateAlertStatusInput,
	userId: string,
) => {
	const alert = await prisma.alert.findUnique({
		where: {
			id,
		},
	});

	if (!alert) {
		throw new Error("Alert tidak ditemukan");
	}

	const allowedTransitions: Record<AlertStatus, AlertStatus[]> = {
		NEW: [AlertStatus.ACKNOWLEDGED, AlertStatus.DISMISSED],
		ACKNOWLEDGED: [AlertStatus.RESOLVED, AlertStatus.DISMISSED],
		RESOLVED: [],
		DISMISSED: [],
	};

	if (!allowedTransitions[alert.status].includes(input.status)) {
		throw new Error(
			`Status Alert tidak dapat diubah dari ${alert.status} menjadi ${input.status}`,
		);
	}

	const updateData: Prisma.AlertUpdateInput = {
		status: input.status,
	};

	if (input.status === AlertStatus.ACKNOWLEDGED) {
		updateData.acknowledgedAt = new Date();
		updateData.acknowledgedBy = {
			connect: {
				id: userId,
			},
		};
	}

	if (input.status === AlertStatus.RESOLVED) {
		updateData.resolvedAt = new Date();
	}

	return prisma.alert.update({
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

export const deleteAlert = async (id: string) => {
	const alert = await prisma.alert.findUnique({
		where: {
			id,
		},
	});

	if (!alert) {
		throw new Error("Alert tidak ditemukan");
	}

	return prisma.alert.delete({
		where: {
			id,
		},
	});
};

export const getNewAlertCount = async () => {
	return await prisma.alert.count({
		where: {
			status: "NEW",
		},
	});
};
