import { prisma } from "../config/prisma.ts";

import { generateAIInsight } from "./ai.service.ts";

import {
  calculateConsistency,
  calculateTrend,
  predictNextMood,
  calculateScore,
} from "./analytics.service.ts";

import { analyzeCorrelations } from "./corellation.service.ts";

import { generateSmartRecommendation } from "./recommendation.service.ts";

export const generateInsight = async (userId: string) => {
  const habits = await prisma.habit.findMany({
    where: { userId },
    orderBy: { entryDate: "desc" },
    take: 30,
  });

  const isDev = process.env.AI_DEV_MODE === "true";

  // 🔥 minimal data untuk production
  if (!isDev && habits.length < 5) {
    return {
      summary: "Not enough data to generate insight",
      recommendation: "Keep tracking your habits daily",
      score: 0,
      riskLevel: "low",
      trend: "stable",
    };
  }

  // 🔥 period calculation
  let period: "DAILY" | "WEEKLY" | "MONTHLY";

  let startDate: Date;

  const endDate: Date = new Date();

  if (habits.length >= 30) {
    period = "MONTHLY";

    startDate = new Date();

    startDate.setDate(endDate.getDate() - 30);
  } else if (habits.length >= 7) {
    period = "WEEKLY";

    startDate = new Date();

    startDate.setDate(endDate.getDate() - 7);
  } else {
    period = "DAILY";

    startDate = habits[habits.length - 1]!.entryDate;
  }

  
  const filteredHabits = habits.filter(
    (h) => new Date(h.entryDate) >= startDate
  );

 

  const score = calculateScore(filteredHabits);

  const trend = calculateTrend(filteredHabits);

  const consistency = calculateConsistency(filteredHabits);

  const prediction = predictNextMood(filteredHabits);

  

  const correlations = analyzeCorrelations(filteredHabits);

  

  const smartRecommendation =
    generateSmartRecommendation(correlations);

 

  const aiResult = await generateAIInsight(filteredHabits);

 

  const result = {
    summary: aiResult.summary,

    recommendation: smartRecommendation,

    score,

    trend,

    consistency,

    prediction,

    correlations,

    riskLevel:
      score < 40
        ? "high"
        : score < 70
        ? "medium"
        : "low",

    period,

    startDate,

    endDate,
  };

  

  await prisma.insight.create({
    data: {
      userId,

      summary: result.summary,

      recommendation: result.recommendation,

      period,

      startDate,

      endDate,
    },
  });

  return result;
};

export const GetInsightHistory = async (userId: string) => {
  const history = await prisma.insight.findMany({
    where: { userId },

    orderBy: { createdAt: "desc" },
  });

  return history;
};

export const getLatestInsight = async (userId: string) => {
  const insight = await prisma.insight.findFirst({
    where: { userId },

    orderBy: { createdAt: "desc" },
  });

  return insight;
};