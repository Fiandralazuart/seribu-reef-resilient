"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const response_1 = __importDefault(require("../utils/response"));
const alert_validation_1 = require("../validation/alert.validation");
const alert_service_1 = require("../services/alert.service");
exports.default = {
    async createAlert(req, res) {
        try {
            const validatedData = alert_validation_1.CreateAlertSchema.parse(req.body);
            const alert = await (0, alert_service_1.createAlert)(validatedData);
            return response_1.default.success(res, alert, "Alert berhasil dibuat");
        }
        catch (error) {
            return response_1.default.error(res, error);
        }
    },
    async findAlerts(req, res) {
        try {
            const validatedQuery = alert_validation_1.AlertQuerySchema.parse(req.query);
            const result = await (0, alert_service_1.getAlerts)(validatedQuery);
            return response_1.default.success(res, result, "Data Alert berhasil diambil");
        }
        catch (error) {
            return response_1.default.error(res, error);
        }
    },
    async findAlertById(req, res) {
        try {
            const validatedParams = alert_validation_1.AlertParamsSchema.parse(req.params);
            const alert = await (0, alert_service_1.getAlertById)(validatedParams.id);
            return response_1.default.success(res, alert, "Detail Alert berhasil diambil");
        }
        catch (error) {
            return response_1.default.error(res, error);
        }
    },
    async updateAlertStatus(req, res) {
        try {
            const validatedParams = alert_validation_1.AlertParamsSchema.parse(req.params);
            const validatedData = alert_validation_1.UpdateAlertStatusSchema.parse(req.body);
            if (!req.user) {
                return response_1.default.error(res, new Error("Unauthorized"));
            }
            const alert = await (0, alert_service_1.updateAlertStatus)(validatedParams.id, validatedData, req.user.id);
            return response_1.default.success(res, alert, "Status Alert berhasil diperbarui");
        }
        catch (error) {
            return response_1.default.error(res, error);
        }
    },
    async removeAlert(req, res) {
        try {
            const validatedParams = alert_validation_1.AlertParamsSchema.parse(req.params);
            await (0, alert_service_1.deleteAlert)(validatedParams.id);
            return response_1.default.success(res, null, "Alert berhasil dihapus");
        }
        catch (error) {
            return response_1.default.error(res, error);
        }
    },
    async getNewAlertCount(req, res) {
        try {
            const count = await (0, alert_service_1.getNewAlertCount)();
            return response_1.default.success(res, { count }, "Jumlah alert baru berhasil diambil");
        }
        catch (error) {
            return response_1.default.error(res, error);
        }
    },
};
//# sourceMappingURL=alert.controller.js.map