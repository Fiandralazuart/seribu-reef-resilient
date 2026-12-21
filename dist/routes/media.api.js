"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const media_controller_1 = __importDefault(require("../controller/media.controller"));
const auth_middleware_1 = __importDefault(require("../middleware/auth.middleware"));
const media_middleware_1 = __importDefault(require("../middleware/media.middleware"));
const router = express_1.default.Router();
router.post("/media/upload-single", [auth_middleware_1.default, media_middleware_1.default.single("file")], media_controller_1.default.single);
router.post("/media/upload-multiple", [auth_middleware_1.default, media_middleware_1.default.single("files")], media_controller_1.default.multiple);
router.delete("/media/remove", auth_middleware_1.default, media_controller_1.default.remove);
exports.default = router;
//# sourceMappingURL=media.api.js.map