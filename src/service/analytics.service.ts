import { TrendEnum } from "../enum/insight.enum.ts";

interface HabitData {
  sleep: number;
  exercise: number;
  mood: number;
  entryDate: Date;
}

export const calculateAverage = (arr: number[]): number => {
  if (!arr.length) return 0;

  return arr.reduce((a, b) => a + b, 0) / arr.length;
};

export const calculateScore = (
  habits: HabitData[]
): number => {
  if (!habits.length) return 0;

  const avgSleep = calculateAverage(
    habits.map((h) => h.sleep)
  );

  const avgExercise = calculateAverage(
    habits.map((h) => h.exercise)
  );

  const avgMood = calculateAverage(
    habits.map((h) => h.mood)
  );

 const MAX_SLEEP = 8;

const MAX_EXERCISE = 1;

const MAX_MOOD = 10;

const SLEEP_WEIGHT = 0.3;

const EXERCISE_WEIGHT = 0.3;

const MOOD_WEIGHT = 0.4;

const sleepScore = Math.min(
  avgSleep / MAX_SLEEP,
  1
);

const exerciseScore = Math.min(
  avgExercise / MAX_EXERCISE,
  1
);

const moodScore = Math.min(
  avgMood / MAX_MOOD,
  1
);

const totalScore =
  sleepScore * SLEEP_WEIGHT +
  exerciseScore * EXERCISE_WEIGHT +
  moodScore * MOOD_WEIGHT;

return Math.round(totalScore * 100);
};

export const calculateTrend = (
  habits: HabitData[]
): TrendEnum => {
  if (habits.length < 2) {
    return TrendEnum.STABLE;
  }

  const firstMood = habits[0]!.mood;

  const lastMood = habits[habits.length - 1]!.mood;

  if (lastMood > firstMood) {
    return TrendEnum.UP;
  }

  if (lastMood < firstMood) {
    return TrendEnum.DOWN;
  }

  return TrendEnum.STABLE;
};

export const calculateConsistency = (
  habits: HabitData[]
): number => {
  const EXPECTED_DAYS = 7;

  const consistencyScore =
    habits.length / EXPECTED_DAYS;

  return Number(
    Math.min(consistencyScore, 1).toFixed(2)
  );
};
export const predictNextMood = (
  habits: HabitData[]
): number | "UNAVAILABLE" => {
  if (habits.length < 3) {
    return "UNAVAILABLE";
  }

  const last3 = habits.slice(-3);

  const avgMood = calculateAverage(
    last3.map((h) => h.mood)
  );

  const avgSleep = calculateAverage(
    last3.map((h) => h.sleep)
  );

  const avgExercise = calculateAverage(
    last3.map((h) => h.exercise)
  );

  let prediction = avgMood;

  if (avgSleep < 6) {
    prediction -= 1;
  }

  if (avgExercise > 0.5) {
    prediction += 0.5;
  }

  prediction = Math.max(
    1,
    Math.min(10, prediction)
  );

  return Math.round(prediction);
};