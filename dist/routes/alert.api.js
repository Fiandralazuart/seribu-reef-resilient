"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const alert_controller_1 = __importDefault(require("../controller/alert.controller"));
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const router = express_1.default.Router();
router
    .route("/alert")
    .get(auth_middleware_1.default, alert_controller_1.default.findAlerts)
    .post(auth_middleware_1.default, alert_controller_1.default.createAlert);
router
    .route("/alert/new-count")
    .get(auth_middleware_1.default, alert_controller_1.default.getNewAlertCount);
router
    .route("/alert/:id")
    .get(auth_middleware_1.default, alert_controller_1.default.findAlertById)
    .delete(auth_middleware_1.default, alert_controller_1.default.removeAlert);
router
    .route("/alert/:id/status")
    .patch(auth_middleware_1.default, alert_controller_1.default.updateAlertStatus);
exports.default = router;
//# sourceMappingURL=alert.api.js.map