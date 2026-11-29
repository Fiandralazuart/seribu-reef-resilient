import { Request, Response } from "express";
import analyticService from "../services/analytic.service";

const getDashboardAnalytics = async (req: Request, res: Response) => {
	try {
		const { startDate, endDate, destinationId } = req.query;

		const result = await analyticService.getDashboardAnalytics({
			startDate: startDate as string | undefined,
			endDate: endDate as string | undefined,
			destinationId: destinationId as string | undefined,
		});

		return res.status(200).json({
			success: true,
			message: "Analytics data retrieved successfully",
			data: result,
		});
	} catch (error: any) {
		console.error("Error getting dashboard analytics:", error);

		return res.status(500).json({
			success: false,
			message: error.message || "Failed to retrieve analytics data",
		});
	}
};

export default {
	getDashboardAnalytics,
};
