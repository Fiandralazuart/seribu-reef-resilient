import express from "express";
import alertController from "../controller/alert.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = express.Router();

router
	.route("/alert")
	.get(authMiddleware, alertController.findAlerts)
	.post(authMiddleware, alertController.createAlert);

router
	.route("/alert/new-count")
	.get(authMiddleware, alertController.getNewAlertCount);

router
	.route("/alert/:id")
	.get(authMiddleware, alertController.findAlertById)
	.delete(authMiddleware, alertController.removeAlert);

router
	.route("/alert/:id/status")
	.patch(authMiddleware, alertController.updateAlertStatus);

export default router;
