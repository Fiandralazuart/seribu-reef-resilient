"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const marine_controller_1 = require("../controller/marine.controller");
const router = (0, express_1.Router)();
router.post("/sync/:areaCode", marine_controller_1.syncMarineForecastController);
router.get("/areas/:areaCode", marine_controller_1.getMarineForecastController);
router.get("/oceanographic/:locationId", marine_controller_1.getOceanographicByLocation);
router.get("/:locationId", marine_controller_1.getMarineForecastByLocationId);
exports.default = router;
//# sourceMappingURL=marine.api.js.map