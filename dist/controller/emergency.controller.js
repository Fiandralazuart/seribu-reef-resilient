"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const response_1 = __importDefault(require("../utils/response"));
const emergency_service_1 = require("../services/emergency.service");
const zod_1 = require("zod");
const createEmergencyReportSchema = zod_1.z.object({
    category: zod_1.z.enum([
        "MEDICAL_ACCIDENT",
        "NATURAL_CONDITION",
        "SAFETY_SECURITY",
        "ENVIRONMENT",
        "OTHER",
    ]),
    urgency: zod_1.z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
    description: zod_1.z.string().trim().min(1),
    destinationId: zod_1.z.string().uuid(),
    specificLocation: zod_1.z.string().trim().optional(),
    initialAction: zod_1.z.string().trim().optional(),
    photoUrl: zod_1.z.string().url().optional(),
});
const updateEmergencyReportStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(["ACKNOWLEDGED", "IN_PROGRESS", "RESOLVED", "CLOSED"]),
    handlingNotes: zod_1.z.string().trim().optional(),
});
const emergencyReportIdSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
});
const getRouteId = (req) => {
    const validation = emergencyReportIdSchema.safeParse(req.params);
    return validation.success ? validation.data.id : null;
};
exports.default = {
    async createEmergencyReport(req, res) {
        try {
            if (!req.user?.id) {
                return response_1.default.error(res, null, "User tidak terautentikasi");
            }
            const validation = createEmergencyReportSchema.safeParse(req.body);
            if (!validation.success) {
                return response_1.default.error(res, validation.error, "Data emergency report tidak valid");
            }
            const report = await (0, emergency_service_1.createEmergencyReport)(validation.data, req.user.id);
            response_1.default.success(res, report, "Emergency report berhasil dibuat");
        }
        catch (error) {
            response_1.default.error(res, error, "Gagal membuat emergency report");
        }
    },
    async findEmergencyReport(req, res) {
        try {
            const result = await (0, emergency_service_1.getEmergencyReports)({
                status: req.query.status,
                category: req.query.category,
                urgency: req.query.urgency,
                destinationId: req.query.destinationId,
                page: Number(req.query.page) || 1,
                limit: Number(req.query.limit) || 10,
            });
            response_1.default.success(res, result, "Emergency reports berhasil diambil");
        }
        catch (error) {
            response_1.default.error(res, error, "Gagal mengambil emergency reports");
        }
    },
    async findEmergencyReportById(req, res) {
        try {
            const id = getRouteId(req);
            if (!id) {
                return response_1.default.error(res, null, "ID emergency report tidak valid");
            }
            const report = await (0, emergency_service_1.getEmergencyReportById)(id);
            response_1.default.success(res, report, "Emergency report berhasil diambil");
        }
        catch (error) {
            response_1.default.error(res, error, "Emergency report tidak ditemukan");
        }
    },
    async findMyEmergencyReport(req, res) {
        try {
            if (!req.user?.id) {
                return response_1.default.error(res, null, "User tidak terautentikasi");
            }
            const result = await (0, emergency_service_1.getEmergencyReportsByReporter)(req.user.id, {
                status: req.query.status,
                category: req.query.category,
                urgency: req.query.urgency,
                page: Number(req.query.page) || 1,
                limit: Number(req.query.limit) || 10,
            });
            response_1.default.success(res, result, "Emergency reports milik user berhasil diambil");
        }
        catch (error) {
            response_1.default.error(res, error, "Gagal mengambil emergency reports milik user");
        }
    },
    async updateEmergencyReportStatus(req, res) {
        try {
            if (!req.user?.id) {
                return response_1.default.error(res, null, "User tidak terautentikasi");
            }
            const id = getRouteId(req);
            if (!id) {
                return response_1.default.error(res, null, "ID emergency report tidak valid");
            }
            const validation = updateEmergencyReportStatusSchema.safeParse(req.body);
            if (!validation.success) {
                return response_1.default.error(res, validation.error, "Data perubahan status tidak valid");
            }
            const report = await (0, emergency_service_1.updateEmergencyReportStatus)(id, req.user.id, validation.data);
            response_1.default.success(res, report, "Status emergency report berhasil diperbarui");
        }
        catch (error) {
            response_1.default.error(res, error, "Gagal memperbarui status emergency report");
        }
    },
    async deleteEmergencyReport(req, res) {
        try {
            const id = getRouteId(req);
            if (!id) {
                return response_1.default.error(res, null, "ID emergency report tidak valid");
            }
            const report = await (0, emergency_service_1.deleteEmergencyReport)(id);
            response_1.default.success(res, report, "Emergency report berhasil dihapus");
        }
        catch (error) {
            response_1.default.error(res, error, "Gagal menghapus emergency report");
        }
    },
};
//# sourceMappingURL=emergency.controller.js.map