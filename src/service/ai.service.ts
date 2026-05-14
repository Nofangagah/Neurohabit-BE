interface HabitData {
  id: string;
  createdAt: Date;
  userId: string;
  sleep: number;
  work: number;
  exercise: number;
  mood: number;
  note: string | null;
  entryDate: Date;
}

interface AIInsightResponse {
  summary: string;
}

export const generateAIInsight = async (
  habits: HabitData[]
): Promise<AIInsightResponse> => {
  const compactHabits = habits.map((h) => ({
    sleep: h.sleep,
    work: h.work,
    exercise: h.exercise,
    mood: h.mood,
    note: h.note,
  }));

  const prompt = `
You are Neurohabit AI.

Analyze the user's wellness habits and generate a short wellness insight summary.

Focus on:
- mood patterns
- sleep balance
- exercise consistency
- productivity and wellness balance

Rules:
- ALWAYS respond in English
- maximum 1 sentence
- natural and human-like
- concise and supportive
- avoid robotic wording
- avoid repeating too many numbers
- focus only on the most important insight
- do not exaggerate
- no markdown
- no extra explanation

Habit Data:
${JSON.stringify(compactHabits)}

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
              role: "system",
              content:
                "You are a concise wellness insight assistant that ALWAYS responds in clear natural English.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],

          response_format: {
            type: "json_object",
          },

          temperature: 0.3,
        }),
      }
    );

    if (!res.ok) {
      throw new Error("Failed to generate AI insight");
    }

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
        parsed.summary?.trim() ||
        "Your wellness condition appears fairly stable this week.",
    };
  } catch (error) {
    console.log("AI ERROR:", error);

    return {
      summary:
        "Your wellness condition appears fairly stable this week.",
    };
  }
};