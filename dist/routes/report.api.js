"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const report_controller_1 = __importDefault(require("../controller/report.controller"));
const router = express_1.default.Router();
router
    .route("/report")
    .get(auth_middleware_1.default, report_controller_1.default.findReport)
    .post(auth_middleware_1.default, report_controller_1.default.createReport);
router
    .route("/report/:id")
    .get(auth_middleware_1.default, report_controller_1.default.findReportById)
    .put(auth_middleware_1.default, report_controller_1.default.updateReport)
    .delete(auth_middleware_1.default, report_controller_1.default.deleteReport);
router
    .route("/report/:id/review")
    .patch(auth_middleware_1.default, report_controller_1.default.reviewReport);
exports.default = router;
//# sourceMappingURL=report.api.js.map