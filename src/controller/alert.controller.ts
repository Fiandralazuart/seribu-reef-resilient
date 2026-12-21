import { Response } from "express";

import response from "../utils/response";

import {
	CreateAlertSchema,
	AlertParamsSchema,
	AlertQuerySchema,
	UpdateAlertStatusSchema,
} from "../validation/alert.validation";

import {
	createAlert,
	getAlerts,
	getAlertById,
	updateAlertStatus,
	deleteAlert,
	getNewAlertCount,
} from "../services/alert.service";
import { IReqUser } from "../utils/interface";

export default {
    async createAlert(req: IReqUser, res: Response) {
        try {
            const validatedData = CreateAlertSchema.parse(req.body);

            const alert = await createAlert(validatedData);

            return response.success(res, alert, "Alert berhasil dibuat");
        } catch (error) {
            return response.error(res, error);
        }
    },

    async findAlerts(req: IReqUser, res: Response) {
        try {
            const validatedQuery = AlertQuerySchema.parse(req.query);

            const result = await getAlerts(validatedQuery);

            return response.success(res, result, "Data Alert berhasil diambil");
        } catch (error) {
            return response.error(res, error);
        }
    },

    async findAlertById(req: IReqUser, res: Response) {
        try {
            const validatedParams = AlertParamsSchema.parse(req.params);

            const alert = await getAlertById(validatedParams.id);

            return response.success(res, alert, "Detail Alert berhasil diambil");
        } catch (error) {
            return response.error(res, error);
        }
    },

    async updateAlertStatus(req: IReqUser, res: Response) {
        try {
            const validatedParams = AlertParamsSchema.parse(req.params);
            const validatedData = UpdateAlertStatusSchema.parse(req.body);

            if (!req.user) {
                return response.error(res, new Error("Unauthorized"));
            }

            const alert = await updateAlertStatus(
                validatedParams.id,
                validatedData,
                req.user.id,
            );

            return response.success(
                res,
                alert,
                "Status Alert berhasil diperbarui",
            );
        } catch (error) {
            return response.error(res, error);
        }
    },

    async removeAlert(req: IReqUser, res: Response) {
        try {
            const validatedParams = AlertParamsSchema.parse(req.params);

            await deleteAlert(validatedParams.id);

            return response.success(res, null, "Alert berhasil dihapus");
        } catch (error) {
            return response.error(res, error);
        }
    },

    async getNewAlertCount(req: IReqUser, res: Response) {
        try {
            const count = await getNewAlertCount();

            return response.success(
                res,
                { count },
                "Jumlah alert baru berhasil diambil",
            );
        } catch (error) {
            return response.error(res, error);
        }
    },
};
