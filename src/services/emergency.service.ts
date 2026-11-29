import { randomBytes } from "crypto";
import {
	EmergencyCategory,
	EmergencyStatus,
	EmergencyUrgency,
	Prisma,
} from "../../generated/prisma";
import { prisma } from "../utils/prisma";

interface CreateEmergencyReportInput {
	category: EmergencyCategory;
	urgency?: EmergencyUrgency;
	description: string;
	specificLocation?: string;
	initialAction?: string;
	photoUrl?: string;
	destinationId: string;
}

interface GetEmergencyReportsInput {
	status?: EmergencyStatus;
	category?: EmergencyCategory;
	urgency?: EmergencyUrgency;
	destinationId?: string;
	page?: number;
	limit?: number;
}

interface UpdateEmergencyStatusInput {
	status: EmergencyStatus;
	handlingNotes?: string;
}

const generateReportCode = (): string => {
	const now = new Date();

	const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
		2,
		"0",
	)}${String(now.getDate()).padStart(2, "0")}`;

	const random = randomBytes(3).toString("hex").toUpperCase();

	return `EMG-${date}-${random}`;
};

export const createEmergencyReport = async (
	input: CreateEmergencyReportInput,
	reporterId: string,
) => {
	const destination = await prisma.tourismSite.findUnique({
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

	return prisma.emergencyReport.create({
		data: {
			reportCode: generateReportCode(),
			category: input.category,
			urgency: input.urgency ?? EmergencyUrgency.MEDIUM,
			description: input.description,
			specificLocation: input.specificLocation,
			initialAction: input.initialAction,
			photoUrl: input.photoUrl,
			destinationId: input.destinationId,
			reporterId,
			status: EmergencyStatus.OPEN,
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

export const getEmergencyReports = async (
	filters: GetEmergencyReportsInput = {},
) => {
	const {
		status,
		category,
		urgency,
		destinationId,
		page = 1,
		limit = 10,
	} = filters;

	const skip = (page - 1) * limit;

	const where: Prisma.EmergencyReportWhereInput = {
		...(status && { status }),
		...(category && { category }),
		...(urgency && { urgency }),
		...(destinationId && { destinationId }),
	};

	const [reports, total] = await prisma.$transaction([
		prisma.emergencyReport.findMany({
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
		prisma.emergencyReport.count({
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

export const getEmergencyReportById = async (id: string) => {
	const report = await prisma.emergencyReport.findUnique({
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

export const getEmergencyReportsByReporter = async (
	reporterId: string,
	filters: GetEmergencyReportsInput = {},
) => {
	const { status, category, urgency, page = 1, limit = 10 } = filters;

	const skip = (page - 1) * limit;

	const where: Prisma.EmergencyReportWhereInput = {
		reporterId,
		...(status && { status }),
		...(category && { category }),
		...(urgency && { urgency }),
	};

	const [reports, total] = await prisma.$transaction([
		prisma.emergencyReport.findMany({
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
		prisma.emergencyReport.count({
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

export const updateEmergencyReportStatus = async (
	id: string,
	handlerId: string,
	input: UpdateEmergencyStatusInput,
) => {
	const report = await prisma.emergencyReport.findUnique({
		where: {
			id,
		},
	});

	if (!report) {
		throw new Error("Emergency report tidak ditemukan");
	}

	const allowedTransitions: Record<EmergencyStatus, EmergencyStatus[]> = {
		OPEN: [EmergencyStatus.ACKNOWLEDGED],
		ACKNOWLEDGED: [EmergencyStatus.IN_PROGRESS],
		IN_PROGRESS: [EmergencyStatus.RESOLVED],
		RESOLVED: [EmergencyStatus.CLOSED],
		CLOSED: [],
	};

	if (!allowedTransitions[report.status].includes(input.status)) {
		throw new Error(
			`Status tidak dapat diubah dari ${report.status} menjadi ${input.status}`,
		);
	}

	const now = new Date();

	return prisma.emergencyReport.update({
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
			...(input.status === EmergencyStatus.ACKNOWLEDGED && {
				acknowledgedAt: now,
			}),
			...(input.status === EmergencyStatus.RESOLVED && {
				resolvedAt: now,
			}),
			...(input.status === EmergencyStatus.CLOSED && {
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

export const deleteEmergencyReport = async (id: string) => {
	const report = await prisma.emergencyReport.findUnique({
		where: {
			id,
		},
	});

	if (!report) {
		throw new Error("Emergency report tidak ditemukan");
	}

	if (
		report.status === EmergencyStatus.IN_PROGRESS ||
		report.status === EmergencyStatus.RESOLVED ||
		report.status === EmergencyStatus.CLOSED
	) {
		throw new Error(
			"Laporan yang sedang atau sudah ditangani tidak dapat dihapus",
		);
	}

	return prisma.emergencyReport.delete({
		where: {
			id,
		},
	});
};
