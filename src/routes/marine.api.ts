import { Router } from "express";
import {
	getMarineForecastByLocationId,
	getMarineForecastController,
	getOceanographicByLocation,
	syncMarineForecastController,
} from "../controller/marine.controller";

const router = Router();

router.post("/sync/:areaCode", syncMarineForecastController);

router.get("/areas/:areaCode", getMarineForecastController);
router.get("/oceanographic/:locationId", getOceanographicByLocation);
router.get("/:locationId", getMarineForecastByLocationId);

export default router;
