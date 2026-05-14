import { createHabitLog, getHabitLogsByHabitId, getHabitLogsByRange, deleteHabitLogsByHabitId } from "../service/habitlog.service.ts";
import type { GlobalResponse } from "../interface/global.response.ts";

export const createHabitLogController = async (req: any, res: any) => {
    const userId = req.userId;
    const { habitId, value, date } = req.body;
    try {
        const newHabitLog = await createHabitLog(userId, habitId, value, date ? new Date(date) : undefined);
        const response: GlobalResponse = {
            success: true,
            message: "Habit log created successfully",
            data: newHabitLog,
        };
        res.status(201).json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to create habit log",
            error: error.message,
        };
        res.status(400).json(response);
    }
};

export const getHabitLogsByHabitIdController = async (req: any, res: any) => {
    const userId = req.userId;
    const habitId = req.params.habitId;
    try {
        const habitLogs = await getHabitLogsByHabitId(habitId, userId);
        const response: GlobalResponse = {
            success: true,
            message: "Habit logs retrieved successfully",
            data: habitLogs,
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve habit logs",
            error: error.message,
        };
        res.status(400).json(response);
    }
};

export const getHabitLogsByRangeController = async (req: any, res: any) => {
    const userId = req.userId;
    const habitId = req.params.habitId;
    const { startDate, endDate } = req.body;
    try {
        const habitLogs = await getHabitLogsByRange(userId, habitId, startDate, endDate);
        const response: GlobalResponse = {
            success: true,
            message: "Habit logs retrieved successfully",
            data: habitLogs,
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve habit logs",
            error: error.message,
        };
        res.status(400).json(response);
    }
};

export const deleteHabitLogsByHabitIdController = async (req: any, res: any) => {
    const userId = req.userId;
    const habitId = req.params.habitId;
    try {
        await deleteHabitLogsByHabitId(habitId, userId);
        const response: GlobalResponse = {
            success: true,
            message: "Habit logs deleted successfully",
        };
        res.json(response);
    }
    catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to delete habit logs",
            error: error.message,
        };
        res.status(400).json(response);
    }
};