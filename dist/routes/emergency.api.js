"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const emergency_controller_1 = __importDefault(require("../controller/emergency.controller"));
const router = express_1.default.Router();
router
    .route("/emergency-report")
    .get(auth_middleware_1.default, emergency_controller_1.default.findEmergencyReport)
    .post(auth_middleware_1.default, emergency_controller_1.default.createEmergencyReport);
router
    .route("/emergency-report/my-report")
    .get(auth_middleware_1.default, emergency_controller_1.default.findMyEmergencyReport);
router
    .route("/emergency-report/:id/status")
    .put(auth_middleware_1.default, emergency_controller_1.default.updateEmergencyReportStatus);
router
    .route("/emergency-report/:id")
    .get(auth_middleware_1.default, emergency_controller_1.default.findEmergencyReportById)
    .delete(auth_middleware_1.default, emergency_controller_1.default.deleteEmergencyReport);
exports.default = router;
//# sourceMappingURL=emergency.api.js.map