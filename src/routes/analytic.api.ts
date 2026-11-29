import express from "express";

import authMiddleware from "../middleware/auth.middleware";
import analyticController from "../controller/analytic.controller";

const router = express.Router();

router
	.route("/analytics/dashboard")
	.get(authMiddleware, analyticController.getDashboardAnalytics);

export default router;
