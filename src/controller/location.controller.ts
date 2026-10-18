import { Response } from "express";
import { IReqUser } from "../utils/interface";
import response from "../utils/response";
import { prisma } from "../utils/prisma";
import { Prisma } from "../../generated/prisma";
import { createLocationSchema, locationIdSchema, updateLocationSchema } from "../validation/location.validate";

export default {
    // CREATE LOCATION
    async createLocation(req: IReqUser, res: Response) {
        try {
            const data = createLocationSchema.parse(req.body);

            const result = await prisma.location.create({
                data: {
                    name: data.name,
                    description: data.description,
                    address: data.address,
                    latitude: data.latitude,
                    longitude: data.longitude,
                    capacityLimit: data.capacityLimit,
                    operationalStatus: data.operationalStatus,
                },
            });

            return response.created(
                res,
                result,
                "Location created successfully",
            );
        } catch (error) {
            return response.error(
                res,
                error,
                "Failed to create location",
            );
        }
    },

    // GET ALL LOCATIONS
    async getAllLocations(req: IReqUser, res: Response) {
        try {
            const search =
                typeof req.query.search === "string"
                    ? req.query.search.trim()
                    : "";

            const page = Math.max(
                1,
                Number.parseInt(String(req.query.page ?? "1"), 10) || 1,
            );

            const limit = Math.min(
                100,
                Math.max(
                    1,
                    Number.parseInt(String(req.query.limit ?? "10"), 10) || 10,
                ),
            );

            const where: Prisma.LocationWhereInput = {};

            if (search) {
                where.OR = [
                    {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        address: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        description: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                ];
            }

            if (
                typeof req.query.operationalStatus === "string"
            ) {
                where.operationalStatus =
                    req.query.operationalStatus as
                        | "ACTIVE"
                        | "INACTIVE"
                        | "MAINTENANCE";
            }

            const [data, totalData] = await Promise.all([
                prisma.location.findMany({
                    where,
                    orderBy: {
                        createdAt: "desc",
                    },
                    skip: (page - 1) * limit,
                    take: limit,
                }),

                prisma.location.count({
                    where,
                }),
            ]);

            return response.success(
                res,
                {
                    data,
                    pagination: {
                        page,
                        limit,
                        totalData,
                        totalPage: Math.ceil(totalData / limit),
                    },
                },
                "Locations retrieved successfully",
            );
        } catch (error) {
            return response.error(
                res,
                error,
                "Failed to retrieve locations",
            );
        }
    },

    // GET LOCATION BY ID
    async getLocationById(req: IReqUser, res: Response) {
        try {
            const { id } = locationIdSchema.parse(req.params);

            const result = await prisma.location.findUnique({
                where: {
                    id,
                },
                include: {
                    weatherLogs: {
                        orderBy: {
                            recordedAt: "desc",
                        },
                        take: 5,
                    },
                    tourismSites: true,
                },
            });

            if (!result) {
                return response.notFound(res, "Location not found");
            }

            return response.success(
                res,
                result,
                "Location retrieved successfully",
            );
        } catch (error) {
            return response.error(
                res,
                error,
                "Failed to retrieve location",
            );
        }
    },

    // UPDATE LOCATION
    async updateLocation(req: IReqUser, res: Response) {
        try {
            const { id } = locationIdSchema.parse(req.params);
            const data = updateLocationSchema.parse(req.body);

            const updateData: Prisma.LocationUpdateInput = {};

            if (data.name !== undefined) {
                updateData.name = data.name;
            }

            if (data.description !== undefined) {
                updateData.description = data.description;
            }

            if (data.address !== undefined) {
                updateData.address = data.address;
            }

            if (data.latitude !== undefined) {
                updateData.latitude = data.latitude;
            }

            if (data.longitude !== undefined) {
                updateData.longitude = data.longitude;
            }

            if (data.capacityLimit !== undefined) {
                updateData.capacityLimit = data.capacityLimit;
            }

            if (data.operationalStatus !== undefined) {
                updateData.operationalStatus = data.operationalStatus;
                updateData.lastStatusUpdate = new Date();
            }

            const result = await prisma.location.update({
                where: {
                    id,
                },
                data: updateData,
            });

            return response.success(
                res,
                result,
                "Location updated successfully",
            );
        } catch (error) {
            return response.error(
                res,
                error,
                "Failed to update location",
            );
        }
    },

    // DELETE LOCATION
    async deleteLocation(req: IReqUser, res: Response) {
        try {
            const { id } = locationIdSchema.parse(req.params);

            const location = await prisma.location.findUnique({
                where: {
                    id,
                },
                include: {
                    _count: {
                        select: {
                            weatherLogs: true,
                            tourismSites: true,
                        },
                    },
                },
            });

            if (!location) {
                return response.notFound(res, "Location not found");
            }

            if (
                location._count.weatherLogs > 0 ||
                location._count.tourismSites > 0
            ) {
                return response.error(
                    res,
                    new Error("Location still has related data"),
                    "Cannot delete location that has weather logs or tourism sites",
                );
            }

            const result = await prisma.location.delete({
                where: {
                    id,
                },
            });

            return response.success(
                res,
                result,
                "Location deleted successfully",
            );
        } catch (error) {
            return response.error(
                res,
                error,
                "Failed to delete location",
            );
        }
    },
};