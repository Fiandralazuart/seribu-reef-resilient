import { Response } from "express";
import { IReqUser } from "../utils/interface";
import response from "../utils/response";
import {
	createEmergencyReport,
	getEmergencyReports,
	getEmergencyReportById,
	getEmergencyReportsByReporter,
	updateEmergencyReportStatus,
	deleteEmergencyReport,
} from "../services/emergency.service";
import { z } from "zod";

const createEmergencyReportSchema = z.object({
	category: z.enum([
		"MEDICAL_ACCIDENT",
		"NATURAL_CONDITION",
		"SAFETY_SECURITY",
		"ENVIRONMENT",
		"OTHER",
	]),
	urgency: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
	description: z.string().trim().min(1),
	destinationId: z.string().uuid(),
	specificLocation: z.string().trim().optional(),
	initialAction: z.string().trim().optional(),
	photoUrl: z.string().url().optional(),
});

const updateEmergencyReportStatusSchema = z.object({
	status: z.enum(["ACKNOWLEDGED", "IN_PROGRESS", "RESOLVED", "CLOSED"]),
	handlingNotes: z.string().trim().optional(),
});

const emergencyReportIdSchema = z.object({
	id: z.string().uuid(),
});

const getRouteId = (req: IReqUser): string | null => {
	const validation = emergencyReportIdSchema.safeParse(req.params);
	return validation.success ? validation.data.id : null;
};

export default {
	async createEmergencyReport(req: IReqUser, res: Response) {
		try {
			if (!req.user?.id) {
				return response.error(res, null, "User tidak terautentikasi");
			}

			const validation = createEmergencyReportSchema.safeParse(req.body);

			if (!validation.success) {
				return response.error(
					res,
					validation.error,
					"Data emergency report tidak valid",
				);
			}

			const report = await createEmergencyReport(validation.data, req.user.id);

			response.success(res, report, "Emergency report berhasil dibuat");
		} catch (error) {
			response.error(res, error, "Gagal membuat emergency report");
		}
	},

	async findEmergencyReport(req: IReqUser, res: Response) {
		try {
			const result = await getEmergencyReports({
				status: req.query.status as any,
				category: req.query.category as any,
				urgency: req.query.urgency as any,
				destinationId: req.query.destinationId as string | undefined,
				page: Number(req.query.page) || 1,
				limit: Number(req.query.limit) || 10,
			});

			response.success(res, result, "Emergency reports berhasil diambil");
		} catch (error) {
			response.error(res, error, "Gagal mengambil emergency reports");
		}
	},

	async findEmergencyReportById(req: IReqUser, res: Response) {
		try {
			const id = getRouteId(req);

			if (!id) {
				return response.error(res, null, "ID emergency report tidak valid");
			}

			const report = await getEmergencyReportById(id);

			response.success(res, report, "Emergency report berhasil diambil");
		} catch (error) {
			response.error(res, error, "Emergency report tidak ditemukan");
		}
	},

	async findMyEmergencyReport(req: IReqUser, res: Response) {
		try {
			if (!req.user?.id) {
				return response.error(res, null, "User tidak terautentikasi");
			}

			const result = await getEmergencyReportsByReporter(req.user.id, {
				status: req.query.status as any,
				category: req.query.category as any,
				urgency: req.query.urgency as any,
				page: Number(req.query.page) || 1,
				limit: Number(req.query.limit) || 10,
			});

			response.success(
				res,
				result,
				"Emergency reports milik user berhasil diambil",
			);
		} catch (error) {
			response.error(res, error, "Gagal mengambil emergency reports milik user");
		}
	},

	async updateEmergencyReportStatus(req: IReqUser, res: Response) {
		try {
			if (!req.user?.id) {
				return response.error(res, null, "User tidak terautentikasi");
			}

			const id = getRouteId(req);

			if (!id) {
				return response.error(res, null, "ID emergency report tidak valid");
			}

			const validation = updateEmergencyReportStatusSchema.safeParse(req.body);

			if (!validation.success) {
				return response.error(
					res,
					validation.error,
					"Data perubahan status tidak valid",
				);
			}

			const report = await updateEmergencyReportStatus(
				id,
				req.user.id,
				validation.data,
			);

			response.success(res, report, "Status emergency report berhasil diperbarui");
		} catch (error) {
			response.error(res, error, "Gagal memperbarui status emergency report");
		}
	},

	async deleteEmergencyReport(req: IReqUser, res: Response) {
		try {
			const id = getRouteId(req);

			if (!id) {
				return response.error(res, null, "ID emergency report tidak valid");
			}

			const report = await deleteEmergencyReport(id);

			response.success(res, report, "Emergency report berhasil dihapus");
		} catch (error) {
			response.error(res, error, "Gagal menghapus emergency report");
		}
	},
};
