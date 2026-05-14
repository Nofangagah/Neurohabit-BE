import { generateInsight, GetInsightHistory, getLatestInsight } from "../service/insight.service.ts";
import type { GlobalResponse } from "../interface/global.response.ts";
;

export const getInsightController = async (req: any, res: any) => {
    const userId = req.userId;
    console.log("Generating insight for user:", userId);
    try {
        const insight = await generateInsight(userId);
        const response: GlobalResponse = {
            success: true,
            message: "Insight generated successfully",
            data: insight,
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to generate insight",
            error: error.message,
        };
        res.status(500).json(response);
    }
};

export const getInsightHistoryController = async (req: any, res: any) => {
    const userId = req.userId;
    console.log("Retrieving insight history for user:", userId);
    try {
        const insights = await GetInsightHistory(userId);
        const response: GlobalResponse = {
            success: true,
            message: "Insight history retrieved successfully",
            data: insights,
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve insight history",
            error: error.message,
        };
        res.status(500).json(response);
    }
};

export const getLatestInsightController = async (req: any, res: any) => {
    const userId = req.userId;
    console.log("Retrieving latest insight for user:", userId);
    try {
        const insight = await getLatestInsight(userId);
        const response: GlobalResponse = {
            success: true,
            message: insight ? "Insight found" : "No insight yet",
            data: insight ?? null,
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve latest insight",
            error: error.message,
        };
        res.status(500).json(response);
    }
};