"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const analytic_service_1 = __importDefault(require("../services/analytic.service"));
const getDashboardAnalytics = async (req, res) => {
    try {
        const { startDate, endDate, destinationId } = req.query;
        const result = await analytic_service_1.default.getDashboardAnalytics({
            startDate: startDate,
            endDate: endDate,
            destinationId: destinationId,
        });
        return res.status(200).json({
            success: true,
            message: "Analytics data retrieved successfully",
            data: result,
        });
    }
    catch (error) {
        console.error("Error getting dashboard analytics:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to retrieve analytics data",
        });
    }
};
exports.default = {
    getDashboardAnalytics,
};
//# sourceMappingURL=analytic.controller.js.map