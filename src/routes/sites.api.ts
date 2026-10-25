import express from "express";
import sitesController from "../controller/sites.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = express.Router();

router
	.route("/sites")
	.get(sitesController.getAllSites)
	.post(authMiddleware, sitesController.createSites);
router
	.route("/sites/:id")
	.put(authMiddleware, sitesController.updateSites)
	.get(sitesController.getOneSites)
	.delete(authMiddleware, sitesController.deleteSites);

export default router;
