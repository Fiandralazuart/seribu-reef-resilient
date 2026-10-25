import express from "express";
import locationController from "../controller/location.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = express.Router();

router
	.route("/location")
	.get(locationController.getAllLocations)
	.post(authMiddleware, locationController.createLocation);
router
	.route("/location/:id")
	.put(authMiddleware, locationController.updateLocation)
	.get(locationController.getLocationById)
	.delete(authMiddleware, locationController.deleteLocation);

export default router;
