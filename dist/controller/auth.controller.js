"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.USER_OMIT = void 0;
const response_1 = __importDefault(require("../utils/response"));
const auth_validation_1 = require("../validation/auth.validation");
const prisma_1 = require("../utils/prisma");
const bcrypt_1 = require("bcrypt");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../utils/env");
const jwt_1 = require("../utils/jwt");
exports.USER_OMIT = {
    password: true,
};
exports.default = {
    async login(req, res) {
        try {
            const data = auth_validation_1.loginSchema.parse(req.body);
            const user = await prisma_1.prisma.user.findUnique({
                where: {
                    email: data.email,
                },
            });
            console.log(data.password);
            if (!user)
                return response_1.default.unauthorized(res, "Invalid Password or Email");
            const isMatch = await (0, bcrypt_1.compare)(data.password, user.password);
            console.log(isMatch);
            if (!isMatch)
                return response_1.default.unauthorized(res, "Invalid Password or Email");
            const token = jsonwebtoken_1.default.sign({
                id: user.id,
                roleId: user.role,
            }, env_1.JWT_SECRET, {
                expiresIn: "1d",
            });
            response_1.default.success(res, {
                token,
                user: {
                    ...user,
                },
            }, "Login success");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to login");
        }
    },
    async activationCode(req, res) {
        try {
            const { token } = req.params;
            const data = (0, jwt_1.verifyActivationToken)(token);
            if (!data)
                return response_1.default.unauthorized(res, "Failed to activated account");
            const result = await prisma_1.prisma.user.update({
                where: {
                    id: data.id,
                },
                data: {
                    emailVerified: true,
                },
            });
            if (!result)
                return response_1.default.notFound(res, "User not found");
            return response_1.default.success(res, data, "Success Activated Account");
        }
        catch (error) {
            return response_1.default.error(res, error, "Failed to activated account");
        }
    },
    async aboutMe(req, res) {
        try {
            const userId = req.user?.id;
            if (!userId)
                response_1.default.unauthorized(res, "Unauthorized: Invalid Id");
            const result = await prisma_1.prisma.user.findUnique({
                where: {
                    id: userId,
                },
                include: {
                    creator: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                    updater: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
                omit: exports.USER_OMIT,
            });
            if (!result)
                return response_1.default.notFound(res, "User not found");
            return response_1.default.success(res, result, "Success get user data");
        }
        catch (error) { }
    },
    async register(req, res) {
        try {
        }
        catch (error) { }
    },
};
//# sourceMappingURL=auth.controller.js.map