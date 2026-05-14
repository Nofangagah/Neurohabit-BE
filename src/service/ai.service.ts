export const generateAIInsight = async (habits: any[]) => {

  const compactHabits = habits.map((h) => ({
    sleep: h.sleep,
    work: h.work,
    exercise: h.exercise,
    mood: h.mood,
    note: h.note,
  }));

  const prompt = `
You are Neurohabit AI.

Analyze the user's habit data and create a short psychological wellness summary.

Focus on:
- emotional patterns
- behavior patterns
- productivity balance
- wellness observations

Habit Data:
${JSON.stringify(compactHabits)}

Rules:
- concise
- human-like
- supportive
- max 3 sentences

Return ONLY valid JSON:

{
  "summary": ""
}
`;

  try {
    const res = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${process.env.OPEN_ROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          model:
            "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",

          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          response_format: {
            type: "json_object",
          },

          temperature: 0.7,
        }),
      }
    );

    const json: any = await res.json();

    console.log("AI RAW RESPONSE:", json);

    let content =
      json.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("AI empty response");
    }


    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(content);

    return {
      summary:
        parsed.summary ||
        "Your habits are being monitored consistently.",
    };
  } catch (error) {
    console.log("AI ERROR:", error);


    return {
      summary:
        "Your habits show ongoing activity and self-monitoring.",
    };
  }
};