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

            const normalizeTime = (
                value: string | null | undefined,
            ) => {
                if (!value) return null;

                const normalized =
                    value.length === 5 ? `${value}:00` : value;

                return new Date(`1970-01-01T${normalized}Z`);
            };

            const result = await prisma.$transaction(async (tx) => {
                const location = await tx.location.create({
                    data: {
                        name: data.name,
                        description: data.description ?? null,
                        address: data.address ?? null,
                        latitude: data.latitude,
                        longitude: data.longitude,
                    },
                });

                const tourismSite = await tx.tourismSite.create({
                    data: {
                        locationId: location.id,
                        name: data.name,
                        category: data.category,
                        description: data.description ?? null,
                        imageUrl: data.imageUrl ?? null,
                        status: data.status,
                        operationalStatus: data.operationalStatus,
                        capacityLimit: data.capacityLimit ?? null,
                        openingTime: normalizeTime(data.openingTime),
                        closingTime: normalizeTime(data.closingTime),
                    },
                    include: {
                        location: true,
                    },
                });

                return tourismSite;
            });

            io.emit("tourismSiteCreated", result);

            return response.created(res, result);
        } catch (error) {
            return response.error(
                res,
                error,
                "Failed to create tourism site",
            );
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

			if (!id || Array.isArray(id)) {
				return response.notFound(res, "Invalid ID");
			}

			const validation = updateTourismSiteSchema.safeParse(req.body);

			if (!validation.success) {
				return res.status(400).json({
					message: "Validation failed",
					errors: validation.error.issues,
				});
			}

			const data = validation.data;

			const result = await prisma.$transaction(async (tx) => {
				const existingSite = await tx.tourismSite.findUnique({
					where: { id },
					include: { location: true },
				});

				if (!existingSite) {
					throw new Error("Tourism site not found");
				}

				const updateData: Prisma.TourismSiteUpdateInput = {};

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

				const locationData: Prisma.LocationUpdateInput = {};

				if (data.latitude !== undefined) {
					locationData.latitude = data.latitude;
				}

				if (data.longitude !== undefined) {
					locationData.longitude = data.longitude;
				}

				if (data.name !== undefined) {
					locationData.name = data.name;
				}

				if (data.description !== undefined) {
					locationData.description = data.description;
				}

				if (data.address !== undefined) {
					locationData.address = data.address;
				}

				if (data.capacityLimit !== undefined) {
					locationData.capacityLimit = data.capacityLimit;
				}

				if (data.operationalStatus !== undefined) {
					locationData.operationalStatus = data.operationalStatus;
				}

				if (Object.keys(locationData).length > 0) {
					await tx.location.update({
						where: { id: existingSite.locationId },
						data: locationData,
					});
				}

				return tx.tourismSite.update({
					where: { id },
					data: updateData,
					include: { location: true },
				});
			});

			io.emit("updateSites", result);

			return response.success(res, result, "Success update sites");
		} catch (error) {
			if (error instanceof Error && error.message === "Tourism site not found") {
				return response.notFound(res, error.message);
			}

			return response.error(res, error, "Failed to update tourism site");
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
