import { Response } from "express";
import { IReqUser } from "../utils/interface";
import response from "../utils/response";
import { LoginDTO, loginSchema } from "../validation/auth.validation";
import { prisma } from "../utils/prisma";
import { compare } from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../utils/env";

export default {
	async login(req: IReqUser, res: Response) {
		try {
			const data: LoginDTO = loginSchema.parse(req.body);

			const user = await prisma.user.findUnique({
				where: {
					email: data.email,
				},
			});

			if (!user) return response.unauthorized(res, "Invalid Password or Email");
			
			const isMatch = compare(data.password, user.password);
			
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
	async register(req: IReqUser, res: Response) {
		try {
		} catch (error) {}
	},
	async aboutMe(req: IReqUser, res: Response) {
		try {
		} catch (error) {}
	},
	async activationCode(req: IReqUser, res: Response) {
		try {
		} catch (error) {}
	},
};
