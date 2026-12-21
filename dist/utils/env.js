"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLOUDINARY_API_SECRET = exports.CLOUDINARY_API_KEY = exports.CLOUDINARY_CLOUD_NAME = exports.EMAIL_SMTP_SERVICE_NAME = exports.EMAIL_SMTP_HOST = exports.EMAIL_SMTP_PORT = exports.EMAIL_SMTP_USER = exports.EMAIL_SMTP_PASS = exports.EMAIL_SMTP_SECURE = exports.LOG_LEVEL = exports.FRONTEND_URL = exports.CLIENT_HOST = exports.DATABASE_URL = exports.JWT_EXPIRES_IN = exports.JWT_SECRET = exports.NODE_ENV = exports.PORT = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.PORT = Number(process.env.PORT) || 3000;
exports.NODE_ENV = process.env.NODE_ENV || "development";
exports.JWT_SECRET = process.env.JWT_SECRET || "";
exports.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";
exports.DATABASE_URL = process.env.DATABASE_URL || "";
exports.CLIENT_HOST = process.env.CLIENT_HOST || "http://localhost:3001";
exports.FRONTEND_URL = process.env.FRONTEND_URL || exports.CLIENT_HOST;
exports.LOG_LEVEL = process.env.LOG_LEVEL || "info";
exports.EMAIL_SMTP_SECURE = Boolean(process.env.EMAIL_SMTP_SECURE) || false;
exports.EMAIL_SMTP_PASS = process.env.EMAIL_SMTP_PASS || "";
exports.EMAIL_SMTP_USER = process.env.EMAIL_SMTP_USER || "";
exports.EMAIL_SMTP_PORT = Number(process.env.EMAIL_SMTP_PORT) || 465;
exports.EMAIL_SMTP_HOST = process.env.EMAIL_SMTP_HOST || "";
exports.EMAIL_SMTP_SERVICE_NAME = process.env.EMAIL_SMTP_SERVICE_NAME || "";
exports.CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || "";
exports.CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY || "";
exports.CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET || "";
//# sourceMappingURL=env.js.map