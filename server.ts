import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { telegramBot } from "./server/telegramBot";
import { askFitnessCoach } from "./server/geminiService";
import { WORKOUT_ROUTINES, FITNESS_TIPS } from "./src/data/exercises";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Telegram bot status endpoint
  app.get("/api/telegram/status", (req, res) => {
    res.json(telegramBot.getStatus());
  });

  // Telegram bot logs endpoint
  app.get("/api/telegram/logs", (req, res) => {
    res.json({ logs: telegramBot.getLogs() });
  });

  // Send custom message to Telegram
  app.post("/api/telegram/send", async (req, res) => {
    const { chatId, message, extra } = req.body;
    const targetChatId = chatId || process.env.DEFAULT_CHAT_ID || "6689699811";
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    const success = await telegramBot.sendMessage(targetChatId, message, extra || {});
    res.json({ success, targetChatId });
  });

  // Send full workout routine to Telegram
  app.post("/api/telegram/send-routine", async (req, res) => {
    const { chatId, routineId } = req.body;
    const targetChatId = chatId || process.env.DEFAULT_CHAT_ID || "6689699811";
    const selectedRoutineId = routineId || "full-body-master";

    if (selectedRoutineId === "full-body-master") {
      await telegramBot.sendFullBodyRoutine(targetChatId);
    } else {
      await telegramBot.sendRoutine(targetChatId, selectedRoutineId);
    }
    res.json({ success: true, routineId: selectedRoutineId, targetChatId });
  });

  // Send specific workout step to Telegram
  app.post("/api/telegram/send-step", async (req, res) => {
    const { chatId, routineId, stepNumber } = req.body;
    const targetChatId = chatId || process.env.DEFAULT_CHAT_ID || "6689699811";
    await telegramBot.sendSpecificStep(targetChatId, routineId || "full-body-master", stepNumber || 1);
    res.json({ success: true, targetChatId, stepNumber });
  });

  // Ask AI Fitness Coach
  app.post("/api/gemini/coach", async (req, res) => {
    try {
      const { prompt, language } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }
      const response = await askFitnessCoach(prompt, language || "am");
      res.json({ response });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to generate AI advice" });
    }
  });

  // Get workout routines
  app.get("/api/workouts", (req, res) => {
    res.json({ workouts: WORKOUT_ROUTINES, tips: FITNESS_TIPS });
  });

  // Vite middleware for development vs static in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`FitBot Server running on http://localhost:${PORT}`);
    // Start Telegram Bot Long Polling 24/7
    telegramBot.start();
  });
}

startServer();
