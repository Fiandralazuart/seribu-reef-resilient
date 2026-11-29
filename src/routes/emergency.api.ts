import express from "express";
import authMiddleware from "../middleware/auth.middleware";
import emergencyController from "../controller/emergency.controller";

const router = express.Router();

router
    .route("/emergency-report")
    .get(authMiddleware, emergencyController.findEmergencyReport)
    .post(authMiddleware, emergencyController.createEmergencyReport);

router
    .route("/emergency-report/my-report")
    .get(authMiddleware, emergencyController.findMyEmergencyReport);

router
    .route("/emergency-report/:id/status")
    .put(authMiddleware, emergencyController.updateEmergencyReportStatus);

router
    .route("/emergency-report/:id")
    .get(authMiddleware, emergencyController.findEmergencyReportById)
    .delete(authMiddleware, emergencyController.deleteEmergencyReport);

export default router;