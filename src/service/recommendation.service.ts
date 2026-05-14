export const generateSmartRecommendation = (correlations: any) => {
  const recs: string[] = [];

  if (correlations.sleepMood > 0.5) {
    recs.push("Tidur sangat berpengaruh ke mood, pertahankan atau tambah durasi tidur");
  }

  if (correlations.exerciseMood > 0.5) {
    recs.push("Olahraga punya dampak besar ke mood, lakukan secara konsisten");
  }

  if (correlations.workMood < -0.5) {
    recs.push("Jam kerja tinggi menurunkan mood, pertimbangkan mengurangi beban kerja");
  }

  if (recs.length === 0) {
    recs.push("Pertahankan kebiasaan saat ini dan monitor perubahan");
  }

  return recs.join(". ");
};