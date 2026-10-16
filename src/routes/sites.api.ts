import express from "express";
import sitesController from "../controller/sites.controller";

const router = express.Router();

router
	.route("/sites")
	.get(sitesController.getAllSites)
	.post(sitesController.createSites);
router
	.route("/sites/:id")
	.put(sitesController.updateSites)
	.get(sitesController.getOneSites)
	.delete(sitesController.deleteSites);

export default router;
