import { Request } from "express";
import { UserRole } from "../../generated/prisma";

export interface IUserToken {
	id: string;
	role: UserRole;
}

export interface IReqUser extends Request {
	user?: IUserToken;
}
