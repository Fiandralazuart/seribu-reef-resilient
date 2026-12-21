"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const analytic_controller_1 = __importDefault(require("../controller/analytic.controller"));
const router = express_1.default.Router();
router
    .route("/analytics/dashboard")
    .get(auth_middleware_1.default, analytic_controller_1.default.getDashboardAnalytics);
exports.default = router;
//# sourceMappingURL=analytic.api.js.map