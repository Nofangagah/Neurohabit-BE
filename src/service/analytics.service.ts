export const calculateAverage = (arr: number[]) => {
  if (!arr.length) return 0;

  return arr.reduce((a, b) => a + b, 0) / arr.length;
};


export const calculateScore = (habits: any[]) => {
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


  const sleepScore = Math.min(avgSleep / 8, 1);

  const exerciseScore = Math.min(avgExercise / 1, 1);

  const moodScore = avgMood / 10;

  const total =
    sleepScore * 0.3 +
    exerciseScore * 0.3 +
    moodScore * 0.4;

  return Math.round(total * 100);
};


export const calculateTrend = (habits: any[]) => {
  if (habits.length < 2) {
    return "stable";
  }

  const firstMood = habits[0].mood;

  const lastMood = habits[habits.length - 1].mood;

  if (lastMood > firstMood) {
    return "improving";
  }

  if (lastMood < firstMood) {
    return "declining";
  }

  return "stable";
};


export const calculateConsistency = (habits: any[]) => {
  const expectedDays = 7;

  const consistency = habits.length / expectedDays;

  return Number(Math.min(consistency, 1).toFixed(2));
};


export const predictNextMood = (habits: any[]) => {
  if (habits.length < 3) {
    return null;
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