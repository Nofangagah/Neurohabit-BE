import { prisma } from "../config/prisma.ts";
import { generateInsight } from "./insight.service.ts";

const normalizeDate = (date: Date) => {
    const normalized = new Date(date);
    normalized.setHours(0, 0, 0, 0);
    return normalized;
}

export const createHabitLog = async (
  userId: string,
  habitId: string,
  value: number,
  date?: Date
) => {
  const logDate = normalizeDate(date ?? new Date());


  const habit = await prisma.habit.findFirst({
    where: { id: habitId, userId },
  });

  if (!habit) {
    throw new Error("Habit not found");
  }

  try {
    const log = await prisma.habitLog.create({
      data: {
        userId,
        habitId,
        value,
        date: logDate,
      },
    });

    const count = await prisma.habitLog.count({
      where: {
        userId,
      },
    });

    const lastInsight = await prisma.insight.findFirst({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const today = new Date().toDateString();

    const isSameDay = lastInsight?.createdAt.toDateString() === today;


    const triggerCount = Number(process.env.AI_TRIGGER_COUNT || 5);
  const isDev = process.env.AI_DEV_MODE === "true";

  if (!isSameDay && (isDev || count % triggerCount === 0)) {
  console.log("🔥 AI TRIGGERED");
  
  await generateInsight(userId).catch((err) => {
    console.error("AI ERROR:", err.message);
  });
  }


    return log;

  } catch (error: any) {
   
    if (error.code === "P2002") {
      throw new Error("Log already exists for this date");
    }
    throw error;
  }
};

export const getHabitLogsByHabitId = async (habitId: string, userId: string) => {
    const habit = await prisma.habit.findMany({
        where: {
            id: habitId,
            userId,
        },
    });

    if (!habit) {
        throw new Error("Habit not found");
    }

    return await prisma.habitLog.findMany({
        where: {
            userId,
            habitId,
        },
        orderBy: {
            date: "asc",
        },
    });
}

export const getHabitLogsByRange = async (userId: string,
    habitId: string,
    startDate: Date,
    endDate: Date
) => {
const habit = await prisma.habit.findFirst({
    where: {
        id: habitId,
        userId,
    },
});

if (!habit) {
    throw new Error("Habit not found");
}

return await prisma.habitLog.findMany({
    where: {
        userId,
        habitId,
        date: {
            gte: normalizeDate(startDate),
            lte: normalizeDate(endDate),
        },
    },
    orderBy: {
        date: "asc",
    },
});
}

export const deleteHabitLogsByHabitId = async (userId: string, logId: string) => {
const existing = await prisma.habitLog.findFirst({
    where: {
      id: logId,
      userId,
    },
  });

  if (!existing) {
    throw new Error("Habit log not found");
  }

  return await prisma.habitLog.delete({
    where: { id: logId },
  });

}