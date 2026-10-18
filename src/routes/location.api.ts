import express from "express";
import sitesController from "../controller/sites.controller";
import locationController from "../controller/location.controller";

const router = express.Router();

router
	.route("/location")
	.get(locationController.getAllLocations)
	.post(locationController.createLocation);
router
	.route("/location/:id")
	.put(locationController.updateLocation)
	.get(locationController.getLocationById)
	.delete(locationController.deleteLocation);

export default router;
