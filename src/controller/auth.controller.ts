import { Request, Response } from "express";
import { IReqUser } from "../utils/interface";
import response from "../utils/response";
import { LoginDTO, loginSchema } from "../validation/auth.validation";
import { prisma } from "../utils/prisma";
import { compare } from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../utils/env";
import { verifyActivationToken } from "../utils/jwt";

type activationParams = {
	token: string;
};

export const USER_OMIT = {
	password: true,
} as const;

export default {
	async login(req: IReqUser, res: Response) {
		try {
			const data: LoginDTO = loginSchema.parse(req.body);

			const user = await prisma.user.findUnique({
				where: {
					email: data.email,
				},
			});

			console.log(data.password)
			if (!user) return response.unauthorized(res, "Invalid Password or Email");
			
			const isMatch = await compare(data.password, user.password);
			
			console.log(isMatch)
			if (!isMatch) return response.unauthorized(res, "Invalid Password or Email");

			const token = jwt.sign(
				{
					id: user.id,
					roleId: user.role,
				},
				JWT_SECRET!,
				{
					expiresIn: "1d",
				},
			);

			response.success(
				res,
				{
					token,
					user: {
						...user,
					},
				},
				"Login success",
			);
		} catch (error) {
			return response.error(res, error, "Failed to login");
		}
	},
	async activationCode(req: Request<activationParams>, res: Response) {
		try {
			const { token } = req.params;

			const data = verifyActivationToken(token);

			if (!data) return response.unauthorized(res, "Failed to activated account");

			const result = await prisma.user.update({
				where: {
					id: data.id,
				},
				data: {
					emailVerified: true,
				},
			});

			if (!result) return response.notFound(res, "User not found");

			return response.success(res, data, "Success Activated Account");
		} catch (error) {
			return response.error(res, error, "Failed to activated account");
		}
	},
	async aboutMe(req: IReqUser, res: Response) {
		try {
			const userId = req.user?.id;
			if (!userId) response.unauthorized(res, "Unauthorized: Invalid Id");

			const result = await prisma.user.findUnique({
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
				omit: USER_OMIT,
			});

			if (!result) return response.notFound(res, "User not found")

			return response.success(res, result, "Success get user data")
		} catch (error) {}
	},
	async register(req: IReqUser, res: Response) {
		try {
		} catch (error) {}
	},
};
