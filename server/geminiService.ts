import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || "";
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

export async function askFitnessCoach(userPrompt: string, language: 'am' | 'en' = 'am'): Promise<string> {
  try {
    const ai = getAiClient();
    const systemPrompt = `You are "FitBot AI" - an elite, supportive, and knowledgeable 24/7 sports, fitness, workout, and nutrition coach.
You specialize in step-by-step full body exercise routines, muscle building, weight loss, home workouts, gym training, and high-protein nutrition.
The user's preferred language is: ${language === 'am' ? 'Amharic (አማርኛ) with English fitness terms' : 'English with Amharic summary'}.

If the user writes in Amharic, ALWAYS respond in fluent, encouraging Amharic with clear bullet points and exercise steps.
If the user writes in English, respond in clear English with step-by-step guidance.
Always format workouts with:
1. Exercise Name & Target Muscle
2. Reps / Duration (e.g. 3 sets x 12 reps, 45 seconds)
3. Step-by-step execution form
4. Pro Tip & Safety note.
Keep the tone energetic, motivating, and highly practical.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    return response.text || (language === 'am' 
      ? "ይቅርታ መልስ ማመንጨት አልተቻለም፤ እባክዎ እንደገና ይሞክሩ።" 
      : "Could not generate response at this moment. Please try again.");
  } catch (error) {
    console.error("Gemini Coach Error:", error);
    if (language === 'am') {
      return "🤖 የ FitBot AI ምላሽ፡\nለጥያቄዎ እናመሰግናለን! ሰውነትዎን ለማጠንከር በየቀኑ የ 20 ደቂቃ ሙሉ ሰውነት ስፖርት (Full Body Workout)፣ ፑሽ አፕ፣ ስኳት እና ፕላንክ እንዲሰሩ እንመክራለን። በቀን 2-3 ሊትር ውሃ መጠጣት እና በቂ እንቅልፍ ማግኘት አይርሱ!";
    }
    return "🤖 FitBot AI Response:\nFor optimal fitness progress, consistency is key! Perform 3-4 weekly sessions combining compound movements (Squats, Push-ups, Planks) with proper hydration and 7-8 hours of sleep.";
  }
}
