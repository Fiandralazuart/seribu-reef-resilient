import express from "express";

import authMiddleware from "../middleware/auth.middleware";
import reportController from "../controller/report.controller";

const router = express.Router();

router
	.route("/report")
	.get(authMiddleware, reportController.findReport)
	.post(authMiddleware, reportController.createReport);

router
	.route("/report/:id")
	.get(authMiddleware, reportController.findReportById)
	.put(authMiddleware, reportController.updateReport)
	.delete(authMiddleware, reportController.deleteReport);

router
	.route("/report/:id/review")
	.patch(authMiddleware, reportController.reviewReport);

export default router;