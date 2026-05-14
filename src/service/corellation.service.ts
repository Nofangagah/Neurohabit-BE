export const calculateCorrelation = (x: number[], y: number[]) => {

if (x.length !== y.length || x.length < 2) return 0;

const n = x.length;
  const avgX = x.reduce((a, b) => a + b, 0) / n;
  const avgY = y.reduce((a, b) => a + b, 0) / n;

  let numerator = 0;
  let denomX = 0;
  let denomY = 0;

  for (let i = 0; i < n; i++) {
    const dx = x[i]! - avgX;
    const dy = y[i]! - avgY;

    numerator += dx * dy;
    denomX += dx * dx;
    denomY += dy * dy;
  }

  const denominator = Math.sqrt(denomX * denomY);
  if (denominator === 0) return 0;

  return Number((numerator / denominator).toFixed(4));
};

export const analyzeCorrelations = (habits: any[]) => {
  const sleep = habits.map(h => h.sleep);
  const exercise = habits.map(h => h.exercise);
  const work = habits.map(h => h.work);
  const mood = habits.map(h => h.mood);

  return {
    sleepMood: calculateCorrelation(sleep, mood),
    exerciseMood: calculateCorrelation(exercise, mood),
    workMood: calculateCorrelation(work, mood),
  };

}