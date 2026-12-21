"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const location_controller_1 = __importDefault(require("../controller/location.controller"));
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const router = express_1.default.Router();
router
    .route("/location")
    .get(location_controller_1.default.getAllLocations)
    .post(auth_middleware_1.default, location_controller_1.default.createLocation);
router
    .route("/location/:id")
    .put(auth_middleware_1.default, location_controller_1.default.updateLocation)
    .get(location_controller_1.default.getLocationById)
    .delete(auth_middleware_1.default, location_controller_1.default.deleteLocation);
exports.default = router;
//# sourceMappingURL=location.api.js.map