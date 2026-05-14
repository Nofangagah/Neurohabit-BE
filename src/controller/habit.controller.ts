import { createHabit, getHabitById, getHabitsByUserId, editHabit, deleteHabit } from "../service/habit.service.ts";
import type { GlobalResponse } from "../interface/global.response.ts";

export const createHabitController = async (req: any, res: any) => {
    const userId = req.userId;
    console.log("User ID in createHabitController:", userId);
    const { sleep, work, exercise, mood, note, entryDate } = req.body;
    try {
        const newHabit = await createHabit(userId, { sleep, work, exercise, mood, note, entryDate: new Date(entryDate) });
        const response: GlobalResponse = {
            success: true,
            message: "Habit created successfully",
            data: newHabit,
        };
        res.status(201).json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to create habit",
            error: error.message,
        };
        res.status(400).json(response);
    }
};

export const getHabitsbyUserIdController = async (req: any, res: any) => {
    const userId = req.userId;
    try {
        const habits = await getHabitsByUserId(userId);
        const response: GlobalResponse = {  
            success: true,
            message: "Habits retrieved successfully",
            data: habits,
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve habits",
            error: error.message,
        };
        res.status(400).json(response);
    }
};

export const getHabitbyIdController = async (req: any, res: any) => {
    const userId = req.userId;
    const habitId = req.params.id;
    try {
        const habit = await getHabitById(habitId, userId);
        const response: GlobalResponse = {
            success: true,
            message: "Habit retrieved successfully",
            data: habit,
        };
        res.json(response);
    }
    catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve habit",
            error: error.message,
        };
        res.status(404).json(response);
    }
};

export const editHabitController = async (req: any, res: any) => {
  const userId = req.userId;
  const habitId = req.params.id;

  const { sleep, work, exercise, mood, note, entryDate } = req.body;

  try {
    const payload: any = {
      sleep,
      work,
      exercise,
      mood,
      note,
    };

    if (entryDate !== undefined) {
      const parsedDate = new Date(entryDate);

      if (isNaN(parsedDate.getTime())) {
        throw new Error("Invalid entryDate format");
      }

      payload.entryDate = parsedDate;
    }

    const updatedHabit = await editHabit(habitId, userId, payload);

    const response: GlobalResponse = {
      success: true,
      message: "Habit updated successfully",
      data: updatedHabit,
    };

    res.json(response);

  } catch (error: any) {
    const response: GlobalResponse = {
      success: false,
      message: "Failed to update habit",
      error: error.message,
    };

    res.status(400).json(response);
  }
};

export const deleteHabitController = async (req: any, res: any) => {
    const userId = req.userId;
    const habitId = req.params.id;
    try {
        await deleteHabit(habitId, userId);
        const response: GlobalResponse = {
            success: true,
            message: "Habit deleted successfully",
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to delete habit",
            error: error.message,
        };
        res.status(400).json(response);
    }
};