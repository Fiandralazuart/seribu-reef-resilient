import { Response } from "express";
import { IReqUser } from "../utils/interface";
import response from "../utils/response";
import {
	createTourismSiteSchema,
	updateTourismSiteSchema,
} from "../validation/sites.validation";
import { prisma } from "../utils/prisma";
import { Prisma } from "../../generated/prisma";

export default {
	async createSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");
			const validation = createTourismSiteSchema.safeParse(req.body);

			if (!validation.success) {
				return res.status(400).json({
					message: "Validation failed",
					errors: validation.error.issues,
				});
			}

			const data = validation.data;
			const result = await prisma.tourismSite.create({
				data: {
					locationId: data.locationId,
					name: data.name,
					category: data.category,
					description: data.description,
					address: data.address,
					imageUrl: data.imageUrl,
					status: data.status,
					operationalStatus: data.operationalStatus,
					capacityLimit: data.capacityLimit,

					openingTime: data.openingTime
						? new Date(`1970-01-01T${data.openingTime}Z`)
						: undefined,

					closingTime: data.closingTime
						? new Date(`1970-01-01T${data.closingTime}Z`)
						: undefined,
				},
			});

			io.emit("sitesCreated", result);
			return response.created(res, result);
		} catch (error) {
			return response.error(res, error, "Failed to create sites");
		}
	},
	async getAllSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");
			const page = Number(req.query.page ?? 1);
			const limit = Number(req.query.limit ?? 10);
			const search = String(req.query.search ?? "");

			const skip = (page - 1) * limit;

			const where: Prisma.TourismSiteWhereInput = {};

			if (search) {
				where.OR = [
					{
						name: {
							contains: search,
							mode: "insensitive",
						},
					},
				];
			}

			const [data, totalData] = await Promise.all([
				prisma.tourismSite.findMany({
					where,
					skip,
					take: limit,
					orderBy: {
						createdAt: "desc",
					},
				}),
				prisma.tourismSite.count({
					where,
				}),
			]);

			io.emit("getOneSites", data);
			return response.success(
				res,
				{
					data,
					meta: {
						page,
						limit,
						totalData,
						totalPage: Math.ceil(totalData / limit),
					},
				},
				"Success Create Sites",
			);
		} catch (error) {
			return response.error(res, error, "Failed to get all sites");
		}
	},
	async getOneSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");
			const { id } = req.params;
			if (!id || Array.isArray(id)) return response.notFound(res, "Invalid ID");

			const result = await prisma.tourismSite.findUnique({
				where: {
					id,
				},
			});

			if (!result) return response.notFound(res, "Data not found");

			io.emit("getAllSites", result);
			return response.success(res, result, "Success find one sites");
		} catch (error) {
			return response.error(res, error, "Failed to find one sites");
		}
	},
	async updateSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");
			const { id } = req.params;
			if (!id || Array.isArray(id)) return response.notFound(res, "Invalid ID");

			const validation = updateTourismSiteSchema.safeParse(req.body);

			if (!validation.success) {
				return res.status(400).json({
					message: "Validation failed",
					errors: validation.error.issues,
				});
			}

			const data = validation.data;
			const updateData: Prisma.TourismSiteUpdateInput = {};

			if (data.locationId !== undefined) {
				updateData.location = {
					connect: {
						id: data.locationId,
					},
				};
			}

			if (data.name !== undefined) {
				updateData.name = data.name;
			}

			if (data.description !== undefined) {
				updateData.description = data.description;
			}

			if (data.category !== undefined) {
				updateData.category = data.category;
			}

			if (data.address !== undefined) {
				updateData.address = data.address;
			}

			if (data.imageUrl !== undefined) {
				updateData.imageUrl = data.imageUrl;
			}

			if (data.status !== undefined) {
				updateData.status = data.status;
			}

			if (data.operationalStatus !== undefined) {
				updateData.operationalStatus = data.operationalStatus;
			}

			if (data.capacityLimit !== undefined) {
				updateData.capacityLimit = data.capacityLimit;
			}

			if (data.openingTime !== undefined) {
				updateData.openingTime = data.openingTime
					? new Date(`1970-01-01T${data.openingTime}Z`)
					: null;
			}

			if (data.closingTime !== undefined) {
				updateData.closingTime = data.closingTime
					? new Date(`1970-01-01T${data.closingTime}Z`)
					: null;
			}

			const result = await prisma.tourismSite.update({
				where: {
					id,
				},
				data: updateData,
			});

			io.emit("updateSites", result);

			return response.success(res, result, "Success update sites");
		} catch (error) {
			response.error(res, error, "Failed to");
		}
	},
	async deleteSites(req: IReqUser, res: Response) {
		try {
			const io = req.app.get("io");
			const { id } = req.params;
			if (!id || Array.isArray(id)) return response.notFound(res, "Invalid ID");

			const result = await prisma.tourismSite.delete({
				where: {
					id,
				},
			});

			io.emit("deleteSites", result);
			return response.success(res, result, "Success delete one sites");
		} catch (error) {
			response.error(res, error, "Failed to");
		}
	},
};
