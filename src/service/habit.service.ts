import { prisma } from "../config/prisma.ts";
import { updateStreak } from "./streak.service.ts";


export const createHabit = async (userId: string, data: {
    sleep: number;
    work: number;
    exercise: number;
    mood: number;
    note?: string;
    entryDate: Date;
}) => {

    const normalizedDate = new Date(new Date(data.entryDate).setHours(0,0,0,0));

  const existingHabit = await prisma.habit.findUnique({
    where: {
      userId_entryDate: {
        userId,
        entryDate: normalizedDate,
      },
    },
  });

  if (existingHabit) {
    throw new Error("Habit for this date already exists");
  }

  const newHabit = await prisma.habit.create({
    data: {
      ...data,
      entryDate: normalizedDate,
      userId,
    },
  });
    await updateStreak(userId, normalizedDate);

  return newHabit;

}

export const getHabitsByUserId = async (userId: string) => {
    return await prisma.habit.findMany({
        where: { userId },
        orderBy: { entryDate: 'desc' },
    });
}

export const getHabitById = async (habitId: string, userId: string) => {
    const habit = await prisma.habit.findFirst({
        where: {
            id: habitId,
            userId,
        },
    });
    if (!habit) {
        throw new Error("Habit not found");
    }
    return habit;
}

export const editHabit = async (habitId: string, userId: string, data: {
    sleep?: number;
    work?: number;
    exercise?: number;
    mood?: number;
    note?: string;
    entryDate?: Date;
}) => {
    const existingHabit = await prisma.habit.findFirst({
    where: { id: habitId, userId },
  });

  if (!existingHabit) {
    throw new Error("Habit not found");
  }

  
  const updateData: any = {};

  if (data.sleep !== undefined) updateData.sleep = data.sleep;
  if (data.work !== undefined) updateData.work = data.work;
  if (data.exercise !== undefined) updateData.exercise = data.exercise;
  if (data.mood !== undefined) updateData.mood = data.mood;
  if (data.note !== undefined) updateData.note = data.note;

 
  if (data.entryDate) {
    const date = new Date(data.entryDate);
    if (isNaN(date.getTime())) {
      throw new Error("Invalid entryDate");
    }
    updateData.entryDate = date;
  }

  return await prisma.habit.update({
    where: { id: habitId },
    data: updateData,
  });
}

export const deleteHabit = async (habitId: string, userId: string) => {
    const existingHabit = await prisma.habit.findFirst({
        where: {
            id: habitId,
            userId,
        },
    });

    if (!existingHabit) {
        throw new Error("Habit not found");
    }

    return await prisma.habit.delete({
        where: { id: habitId },

    })

}