import { prisma } from "../config/prisma.ts";

const isSameDay = (d1: Date, d2: Date) =>
  d1.toDateString() === d2.toDateString();

const isNextDay = (last: Date, now: Date) => {
  const diff = (now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24);
  return diff === 1;
};

export const updateStreak = async (userId: string, entryDate: Date) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) throw new Error("User not found");

  const lastDate = user.lastEntryDate;

  
  if (!lastDate) {
    return await prisma.user.update({
      where: { id: userId },
      data: {
        currentStreak: 1,
        longestStreak: 1,
        lastEntryDate: entryDate,
      },
    });
  }

  
  if (isSameDay(lastDate, entryDate)) {
    return user;
  }

  let newStreak = 1;

  if (isNextDay(lastDate, entryDate)) {
    newStreak = user.currentStreak + 1;
  }

  return await prisma.user.update({
    where: { id: userId },
    data: {
      currentStreak: newStreak,
      longestStreak: Math.max(user.longestStreak, newStreak),
      lastEntryDate: entryDate,
    },
  });
};