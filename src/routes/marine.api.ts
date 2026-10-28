import { Router } from "express";
import {
	getMarineForecastByLocationId,
	getMarineForecastController,
	syncMarineForecastController,
} from "../controller/marine.controller";

const router = Router();

router.post("/sync/:areaCode", syncMarineForecastController);

router.get("/areas/:areaCode", getMarineForecastController);
router.get("/:locationId", getMarineForecastByLocationId);

export default router;
