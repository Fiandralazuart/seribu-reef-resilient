"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const weather_controller_1 = __importDefault(require("../controller/weather.controller"));
const router = express_1.default.Router();
router.route("/weather/bmkg").get(weather_controller_1.default.getWeatherFromBMKG);
router
    .route("/weather/geocode/:locationId")
    .get(weather_controller_1.default.geocodeLocation);
router.get("/weather/forecast/:locationId", weather_controller_1.default.getForecast);
exports.default = router;
//# sourceMappingURL=weather.api.js.map