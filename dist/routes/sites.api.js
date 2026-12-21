"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const sites_controller_1 = __importDefault(require("../controller/sites.controller"));
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const router = express_1.default.Router();
router
    .route("/sites")
    .get(sites_controller_1.default.getAllSites)
    .post(auth_middleware_1.default, sites_controller_1.default.createSites);
router
    .route("/sites/:id")
    .put(auth_middleware_1.default, sites_controller_1.default.updateSites)
    .get(sites_controller_1.default.getOneSites)
    .delete(auth_middleware_1.default, sites_controller_1.default.deleteSites);
exports.default = router;
//# sourceMappingURL=sites.api.js.map