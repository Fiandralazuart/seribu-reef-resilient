import express from "express";
import weatherController from "../controller/weather.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = express.Router();

router.route("/weather/bmkg").get(weatherController.getWeatherFromBMKG);
router
	.route("/weather/geocode/:locationId")
	.get(weatherController.geocodeLocation);
router.get("/weather/forecast/:locationId", weatherController.getForecast);

export default router;
