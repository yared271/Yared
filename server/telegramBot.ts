import { askFitnessCoach } from "./geminiService";
import { WORKOUT_ROUTINES, FITNESS_TIPS } from "../src/data/exercises";

export interface BotLog {
  id: string;
  timestamp: string;
  type: "incoming" | "outgoing" | "system" | "error";
  chatId?: string | number;
  sender?: string;
  text: string;
  command?: string;
}

export class TelegramBotManager {
  private token: string;
  private defaultChatId: string;
  private isPolling: boolean = false;
  private offset: number = 0;
  private botInfo: any = null;
  private logs: BotLog[] = [];
  private messagesCount: number = 0;
  private startTime: number = Date.now();
  private lastError: string | null = null;
  private pollingAbortController: AbortController | null = null;

  constructor() {
    this.token = process.env.TELEGRAM_BOT_TOKEN || "8840553329:AAEjLOAQhfZsXGDgML3XgzLpqkVMVqk6_rY";
    this.defaultChatId = process.env.DEFAULT_CHAT_ID || "6689699811";
  }

  public getStatus() {
    return {
      online: this.isPolling && !!this.botInfo,
      botInfo: this.botInfo,
      polling: this.isPolling,
      defaultChatId: this.defaultChatId,
      uptimeSeconds: Math.floor((Date.now() - this.startTime) / 1000),
      messagesProcessed: this.messagesCount,
      lastActiveTime: new Date().toISOString(),
      error: this.lastError,
    };
  }

  public getLogs(): BotLog[] {
    return this.logs.slice(-50);
  }

  private addLog(log: Omit<BotLog, "id" | "timestamp">) {
    const entry: BotLog = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      ...log,
    };
    this.logs.push(entry);
    if (this.logs.length > 150) {
      this.logs.shift();
    }
  }

  public async start() {
    if (this.isPolling) return;
    this.isPolling = true;
    this.addLog({
      type: "system",
      text: "🤖 FitBot 24/7 Telegram Service starting...",
    });

    try {
      const res = await fetch(`https://api.telegram.org/bot${this.token}/getMe`);
      const data = await res.json();
      if (data.ok) {
        this.botInfo = data.result;
        this.lastError = null;
        this.addLog({
          type: "system",
          text: `✅ Connected to @${this.botInfo.username} (${this.botInfo.first_name}). 24/7 Online.`,
        });

        // Send initial online announcement to default chat ID
        await this.sendMessage(
          this.defaultChatId,
          `🏋️‍♂️ *FitBot 24/7 ስፖርት ቦት በስኬት ተከፍቷል!* 🔥\n\nሰላም! የሰውነት ማጠንከሪያ እና የሙሉ ሰውነት ደረጃ በደረጃ ስፖርት ቦትዎ አሁን 24 ሰዓት ሙሉ መስራት ጀምሯል።\n\nከስር ያሉትን አዝራሮች በመጫን ወይም ትዕዛዞችን በመላክ ስፖርትዎን ይጀምሩ!\n\n👇 *የስፖርት አይነት ይምረጡ፡*`,
          {
            reply_markup: this.getMainKeyboard(),
          }
        );

        this.pollUpdates();
      } else {
        this.lastError = data.description || "Failed to authenticate bot token";
        this.addLog({
          type: "error",
          text: `❌ Telegram Bot Auth failed: ${this.lastError}`,
        });
      }
    } catch (err: any) {
      this.lastError = err.message;
      this.addLog({
        type: "error",
        text: `Telegram Connection Error: ${err.message}`,
      });
      // Retry after 5 seconds
      setTimeout(() => this.start(), 5000);
    }
  }

  public stop() {
    this.isPolling = false;
    if (this.pollingAbortController) {
      this.pollingAbortController.abort();
    }
    this.addLog({
      type: "system",
      text: "Telegram polling stopped.",
    });
  }

  private async pollUpdates() {
    while (this.isPolling) {
      try {
        this.pollingAbortController = new AbortController();
        const res = await fetch(
          `https://api.telegram.org/bot${this.token}/getUpdates?offset=${this.offset}&timeout=20`,
          { signal: this.pollingAbortController.signal }
        );
        const data = await res.json();

        if (data.ok && Array.isArray(data.result)) {
          for (const update of data.result) {
            this.offset = update.update_id + 1;
            await this.handleUpdate(update);
          }
        } else if (!data.ok) {
          this.lastError = data.description;
          await new Promise((r) => setTimeout(r, 4000));
        }
      } catch (err: any) {
        if (err.name !== "AbortError") {
          this.lastError = err.message;
          await new Promise((r) => setTimeout(r, 4000));
        }
      }
    }
  }

  private async handleUpdate(update: any) {
    this.messagesCount++;

    if (update.callback_query) {
      await this.handleCallbackQuery(update.callback_query);
      return;
    }

    if (update.message && update.message.text) {
      const msg = update.message;
      const chatId = msg.chat.id;
      const text = msg.text.trim();
      const senderName = msg.from.first_name || msg.from.username || "User";

      this.addLog({
        type: "incoming",
        chatId: chatId,
        sender: senderName,
        text: text,
      });

      if (text.startsWith("/")) {
        await this.handleCommand(chatId, text, senderName);
      } else {
        // Plain text inquiry: treat as AI fitness inquiry or conversational workout advice
        await this.handleAIQuestion(chatId, text, senderName);
      }
    }
  }

  private getMainKeyboard() {
    return {
      inline_keyboard: [
        [
          { text: "🔥 ሙሉ ሰውነት (Full Body)", callback_data: "cmd_fullbody" },
          { text: "💪 የደረት ስፖርት (Chest)", callback_data: "cmd_chest" },
        ],
        [
          { text: "🍫 6-ፓክ ሆድ (6-Pack Abs)", callback_data: "cmd_abs" },
          { text: "🦵 የእግር ጥንካሬ (Legs)", callback_data: "cmd_legs" },
        ],
        [
          { text: "🏃 ካርዲዮ እና ስብ (HIIT)", callback_data: "cmd_cardio" },
          { text: "💡 ጠቃሚ ምክር (Daily Tip)", callback_data: "cmd_tip" },
        ],
        [
          { text: "🥗 የአመጋገብ መመሪያ (Diet)", callback_data: "cmd_diet" },
          { text: "🤖 AI አሰልጣኝ ጠይቅ (Ask AI)", callback_data: "cmd_ai" },
        ],
      ],
    };
  }

  private async handleCommand(chatId: string | number, commandText: string, senderName: string) {
    const cmd = commandText.split(" ")[0].toLowerCase();
    const query = commandText.replace(cmd, "").trim();

    this.addLog({
      type: "incoming",
      chatId,
      sender: senderName,
      text: commandText,
      command: cmd,
    });

    switch (cmd) {
      case "/start":
      case "/menu":
      case "/help": {
        const welcomeText =
          `👋 *ሰላም ${senderName}! እንኳን ወደ 24/7 FitBot የስፖርት ቦት በደህና መጡ!* 🏋️‍♂️🇪🇹\n\n` +
          `ይህ ቦት ሙሉ የሰውነት እንቅስቃሴዎችን ደረጃ በደረጃ (Step-by-Step) የሚያሳይ እና 24 ሰዓት ሙሉ የሚሰራ የግል አሰልጣኝዎ ነው።\n\n` +
          `📌 *ዋና ዋና ትዕዛዞች (Commands):*\n` +
          `• /fullbody - 8 ደረጃ ያለው የሙሉ ሰውነት ስፖርት\n` +
          `• /chest - የደረት እና የእጅ ጡንቻ ማጠንከሪያ\n` +
          `• /abs - የሆድ ስብ ማቅለጫ እና 6-Pack\n` +
          `• /legs - የእግርና ዳሌ ጥንካሬ\n` +
          `• /cardio - ፈጣን የካርዲዮ ስብ ማቃጠያ\n` +
          `• /step - የእርምጃና ካሎሪ መመሪያ\n` +
          `• /diet - ጤናማ የአመጋገብ መመሪያ\n` +
          `• /tip - የዕለቱ የስፖርት ምክር\n` +
          `• /ai <ጥያቄዎ> - ማንኛውንም የስፖርት ጥያቄ በ AI ለመጠየቅ\n\n` +
          `ከስር ካሉት አማራጮች አንዱን ይምረጡ፡`;

        await this.sendMessage(chatId, welcomeText, {
          reply_markup: this.getMainKeyboard(),
        });
        break;
      }

      case "/fullbody": {
        await this.sendFullBodyRoutine(chatId);
        break;
      }

      case "/chest": {
        await this.sendRoutine(chatId, "chest-power");
        break;
      }

      case "/abs": {
        await this.sendRoutine(chatId, "six-pack-abs");
        break;
      }

      case "/legs": {
        await this.sendRoutine(chatId, "leg-power");
        break;
      }

      case "/cardio": {
        await this.sendRoutine(chatId, "hiit-cardio");
        break;
      }

      case "/tip": {
        const randomTip = FITNESS_TIPS[Math.floor(Math.random() * FITNESS_TIPS.length)];
        const tipMessage =
          `💡 *የዕለቱ የስፖርት እና የጤና ምክር (Daily Fitness Tip)* 🌟\n\n` +
          `🇪🇹 *በአማርኛ፡*\n${randomTip.am}\n\n` +
          `🇬🇧 *English:*\n${randomTip.en}\n\n` +
          `_ተከታታይነት የስኬት ቁልፍ ነው!_ 🚀`;
        await this.sendMessage(chatId, tipMessage, {
          reply_markup: {
            inline_keyboard: [
              [{ text: "🔄 ሌላ ምክር (Next Tip)", callback_data: "cmd_tip" }],
              [{ text: "🔥 ሙሉ ስፖርት ጀምር", callback_data: "cmd_fullbody" }],
            ],
          },
        });
        break;
      }

      case "/diet": {
        const dietMsg =
          `🥗 *ጤናማ የጡንቻ ግንባታ እና የስብ መቀነሻ አመጋገብ መመሪያ* 🥑\n\n` +
          `1️⃣ *ፕሮቲን (Protein):* እንቁላል፣ ዶሮ፣ አኩሪ አተር፣ ባቄላ፣ ሽምብራ፣ አሳ እና እርጎ በብዛት ይመገቡ።\n` +
          `2️⃣ *ካርቦሃይድሬት (Carbs):* ኦትስ (Oats)፣ ድንች፣ ቡናማ ሩዝ ለስፖርት ከፍተኛ ሃይል ይሰጣሉ።\n` +
          `3️⃣ *ጤናማ ቅባት (Healthy Fats):* አቮካዶ፣ ለውዝ፣ የወይራ ዘይት።\n` +
          `4️⃣ *የውሃ መጠን:* በቀን ከ 2.5 እስከ 3 ሊትር ውሃ መጠጣት ሜታቦሊዝምን ያፋጥናል።\n` +
          `5️⃣ *መራቅ ያለብን:* ስኳር የበዛባቸው ለስላሳ መጠጦች፣ ከመጠን ያለፈ ዘይት እና የተጠበሱ ምግቦች።\n\n` +
          `ለተጨማሪ ዝርዝር አመጋገብ ጥያቄዎትን በጽሁፍ ይላኩ!`;
        await this.sendMessage(chatId, dietMsg, {
          reply_markup: {
            inline_keyboard: [
              [{ text: "🔥 ስፖርት ጀምር (Start Workout)", callback_data: "cmd_fullbody" }],
              [{ text: "🏠 ዋና ሜኑ (Main Menu)", callback_data: "cmd_menu" }],
            ],
          },
        });
        break;
      }

      case "/step": {
        const stepMsg =
          `👣 *የዕለታዊ እርምጃ እና የካሎሪ መመሪያ (Step Tracker & Calorie Burn)* 📊\n\n` +
          `• *5,000 እርምጃ:* ቀላል እንቅስቃሴ (~150-200 Calorie)\n` +
          `• *8,000 እርምጃ:* መካከለኛ ንቁ ቀን (~250-320 Calorie)\n` +
          `• *10,000+ እርምጃ:* ከፍተኛ ስብ ማቃጠያ እና የልብ ጤንነት (~400-500 Calorie)\n\n` +
          `💡 *ጠቃሚ ምክር:* በቀን 10,000 እርምጃ ከ20 ደቂቃ የሰውነት ስፖርት ጋር ማጣመር ክብደትን በፍጥነት ለመቀነስ ይረዳል!`;
        await this.sendMessage(chatId, stepMsg, {
          reply_markup: {
            inline_keyboard: [
              [{ text: "🔥 የ20 ደቂቃ ሙሉ ስፖርት ጀምር", callback_data: "cmd_fullbody" }],
              [{ text: "🏠 ዋና ሜኑ", callback_data: "cmd_menu" }],
            ],
          },
        });
        break;
      }

      case "/ai": {
        if (!query) {
          await this.sendMessage(
            chatId,
            `🤖 *FitBot AI አሰልጣኝ:* እባክዎ ጥያቄዎን ከ /ai በኋላ ይጻፉ።\n\nለምሳሌ፡\n• \`/ai የሆድ ስብ እንዴት ይቀንሳል?\`\n• \`/ai ለደረት ጡንቻ የሚሆኑ ምርጥ ስፖርቶች ምንድናቸው?\``
          );
          return;
        }
        await this.handleAIQuestion(chatId, query, senderName);
        break;
      }

      default: {
        await this.sendMessage(
          chatId,
          `ይቅርታ \`${cmd}\` የሚል ትዕዛዝ አልተገኘም። እባክዎ /menu ወይም /start ይጫኑ።`,
          {
            reply_markup: this.getMainKeyboard(),
          }
        );
      }
    }
  }

  private async handleCallbackQuery(cb: any) {
    const chatId = cb.message.chat.id;
    const data = cb.data;
    const messageId = cb.message.message_id;

    // Answer callback query to remove loading spinner in Telegram
    try {
      await fetch(`https://api.telegram.org/bot${this.token}/answerCallbackQuery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ callback_query_id: cb.id }),
      });
    } catch (e) {}

    if (data === "cmd_menu") {
      await this.handleCommand(chatId, "/menu", cb.from.first_name || "User");
    } else if (data === "cmd_fullbody") {
      await this.sendFullBodyRoutine(chatId);
    } else if (data === "cmd_chest") {
      await this.sendRoutine(chatId, "chest-power");
    } else if (data === "cmd_abs") {
      await this.sendRoutine(chatId, "six-pack-abs");
    } else if (data === "cmd_legs") {
      await this.sendRoutine(chatId, "leg-power");
    } else if (data === "cmd_cardio") {
      await this.sendRoutine(chatId, "hiit-cardio");
    } else if (data === "cmd_tip") {
      await this.handleCommand(chatId, "/tip", cb.from.first_name || "User");
    } else if (data === "cmd_diet") {
      await this.handleCommand(chatId, "/diet", cb.from.first_name || "User");
    } else if (data === "cmd_ai") {
      await this.sendMessage(
        chatId,
        `🤖 *FitBot AI አሰልጣኝ ተዘጋጅቷል!* ማንኛውንም ጥያቄ (ስለ ስፖርት፣ አመጋገብ፣ ክብደት መቀነስ ወይም መጨመር) በቀጥታ በጽሁፍ ይላኩልኝ!`
      );
    } else if (data.startsWith("step_")) {
      // e.g. "step_fullbody_1"
      const parts = data.split("_");
      const routineId = parts[1];
      const stepNum = parseInt(parts[2], 10);
      await this.sendSpecificStep(chatId, routineId, stepNum);
    }
  }

  public async sendFullBodyRoutine(chatId: string | number) {
    const routine = WORKOUT_ROUTINES.find((r) => r.id === "full-body-master") || WORKOUT_ROUTINES[0];

    let msg = `🔥 *${routine.title.am}* 🔥\n`;
    msg += `⏱ *የሚፈጀው ጊዜ:* ${routine.totalDurationMinutes} ደቂቃ | 🔥 *ካሎሪ:* ~${routine.estimatedCalories} Kcal | 🎯 *ደረጃዎች:* ${routine.steps.length}\n\n`;
    msg += `📝 *የእንቅስቃሴዎች ቅደም ተከተል (Steps):*\n`;

    routine.steps.forEach((step) => {
      msg += `\n*ደረጃ ${step.stepNumber}:* ${step.title.am}\n`;
      msg += `  ⏱ ጊዜ/ድግግሞሽ: ${step.durationSeconds ? `${step.durationSeconds} ሰከንድ` : step.reps} (እረፍት: ${step.restSeconds}s)\n`;
      msg += `  🎯 ኢላማ ጡንቻ: ${step.targetMuscles.join(", ")}\n`;
    });

    msg += `\n👉 *ደረጃ በደረጃ ለመስራት ከታች ያለውን የመጀመሪያውን ደረጃ ይጫኑ:*`;

    const keyboard = {
      inline_keyboard: [
        [{ text: "▶️ ደረጃ 1 ጀምር (Start Step 1)", callback_data: "step_full-body-master_1" }],
        [
          { text: "💪 ደረት", callback_data: "cmd_chest" },
          { text: "🍫 ሆድ", callback_data: "cmd_abs" },
        ],
        [{ text: "🏠 ዋና ሜኑ (Main Menu)", callback_data: "cmd_menu" }],
      ],
    };

    await this.sendMessage(chatId, msg, { reply_markup: keyboard });
  }

  public async sendRoutine(chatId: string | number, routineId: string) {
    const routine = WORKOUT_ROUTINES.find((r) => r.id === routineId);
    if (!routine) return;

    let msg = `🏋️ *${routine.title.am}*\n`;
    msg += `⏱ *ጊዜ:* ${routine.totalDurationMinutes} ደቂቃ | 🔥 *ካሎሪ:* ~${routine.estimatedCalories} Kcal\n\n`;

    routine.steps.forEach((step) => {
      msg += `*${step.title.am}*\n`;
      msg += `⏱ ${step.reps ? step.reps : `${step.durationSeconds} ሰከንድ`} (እረፍት: ${step.restSeconds}s)\n`;
      msg += `📌 አሰራር: ${step.instructions.am[0]}\n\n`;
    });

    const keyboard = {
      inline_keyboard: [
        [{ text: `▶️ ደረጃ 1 ጀምር (${routine.steps[0].title.en})`, callback_data: `step_${routine.id}_1` }],
        [{ text: "🔥 የሙሉ ሰውነት ስፖርት (Full Body)", callback_data: "cmd_fullbody" }],
        [{ text: "🏠 ዋና ሜኑ", callback_data: "cmd_menu" }],
      ],
    };

    await this.sendMessage(chatId, msg, { reply_markup: keyboard });
  }

  public async sendSpecificStep(chatId: string | number, routineId: string, stepNumber: number) {
    const routine = WORKOUT_ROUTINES.find((r) => r.id === routineId) || WORKOUT_ROUTINES[0];
    const step = routine.steps.find((s) => s.stepNumber === stepNumber);
    if (!step) return;

    let msg = `⚡ *${routine.title.am}*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `📍 *${step.title.am}*\n`;
    msg += `🛡️ *የሚያስፈልግ እቃ:* ${step.equipment || "ምንም የጂም እቃ አያስፈልግም (Bodyweight)"}\n\n`;
    msg += `⏱ *የሚቆየው ጊዜ / ድግግሞሽ:* ${step.durationSeconds ? `⏱ ${step.durationSeconds} ሰከንድ` : `🔄 ${step.reps}`}\n`;
    msg += `⏸ *የእረፍት ጊዜ:* ${step.restSeconds} ሰከንድ\n`;
    msg += `🎯 *ኢላማ ጡንቻዎች:* ${step.targetMuscles.join(", ")}\n`;
    msg += `🔥 *የሚቃጠል ካሎሪ:* ~${step.caloriesBurn} Kcal\n\n`;
    
    if (step.formCheckpoints?.am && step.formCheckpoints.am.length > 0) {
      msg += `📐 *ትክክለኛ አቋቋም (Form & Posture):*\n`;
      step.formCheckpoints.am.forEach((cue) => {
        msg += `• ${cue}\n`;
      });
      msg += `\n`;
    }

    msg += `📖 *ደረጃ በደረጃ አሰራር:*\n`;
    step.instructions.am.forEach((inst, idx) => {
      msg += `${idx + 1}. ${inst}\n`;
    });
    msg += `\n💡 *የአሰልጣኝ ምክር:* ${step.tips.am}\n`;

    const buttons: any[] = [];
    const nextStepNum = stepNumber + 1;

    if (nextStepNum <= routine.steps.length) {
      buttons.push([
        {
          text: `⏩ ቀጣይ ደረጃ ${nextStepNum} (Next Step)`,
          callback_data: `step_${routine.id}_${nextStepNum}`,
        },
      ]);
    } else {
      buttons.push([
        {
          text: "🎉 ስፖርቱን ጨርሰዋል! (Workout Completed)",
          callback_data: "cmd_menu",
        },
      ]);
    }

    if (stepNumber > 1) {
      buttons.push([
        {
          text: `⏪ ወደ ኋላ (ደረጃ ${stepNumber - 1})`,
          callback_data: `step_${routine.id}_${stepNumber - 1}`,
        },
        { text: "📋 ሙሉ ዝርዝር", callback_data: `cmd_${routine.category}` },
      ]);
    } else {
      buttons.push([{ text: "📋 ሙሉ ዝርዝር", callback_data: `cmd_${routine.category}` }]);
    }

    buttons.push([{ text: "🏠 ዋና ሜኑ", callback_data: "cmd_menu" }]);

    await this.sendMessage(chatId, msg, {
      reply_markup: { inline_keyboard: buttons },
    });
  }

  private async handleAIQuestion(chatId: string | number, userQuestion: string, senderName: string) {
    this.addLog({
      type: "system",
      text: `Processing AI Fitness inquiry from ${senderName}: "${userQuestion}"`,
    });

    // Send typing status
    try {
      await fetch(`https://api.telegram.org/bot${this.token}/sendChatAction`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, action: "typing" }),
      });
    } catch (e) {}

    const aiAnswer = await askFitnessCoach(userQuestion, "am");

    const replyText =
      `🤖 *FitBot AI አሰልጣኝ ምላሽ፡*\n\n${aiAnswer}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `_የፈለጉትን ተጨማሪ የስፖርት ጥያቄ መላክ ይችላሉ!_ 🚀`;

    await this.sendMessage(chatId, replyText, {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🔥 የሙሉ ሰውነት ስፖርት ጀምር", callback_data: "cmd_fullbody" }],
          [{ text: "🏠 ዋና ሜኑ (Main Menu)", callback_data: "cmd_menu" }],
        ],
      },
    });
  }

  public async sendMessage(chatId: string | number, text: string, extra: any = {}): Promise<boolean> {
    try {
      const payload: any = {
        chat_id: chatId,
        text: text,
        parse_mode: "Markdown",
        ...extra,
      };

      const res = await fetch(`https://api.telegram.org/bot${this.token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.ok) {
        this.addLog({
          type: "outgoing",
          chatId,
          text: text.substring(0, 100) + (text.length > 100 ? "..." : ""),
        });
        return true;
      } else {
        // Retry with plain text without markdown if parsing fails
        if (payload.parse_mode) {
          delete payload.parse_mode;
          const retryRes = await fetch(`https://api.telegram.org/bot${this.token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const retryData = await retryRes.json();
          if (retryData.ok) {
            this.addLog({
              type: "outgoing",
              chatId,
              text: text.substring(0, 100) + "...",
            });
            return true;
          }
        }
        this.addLog({
          type: "error",
          chatId,
          text: `Failed to send to Telegram: ${data.description}`,
        });
        return false;
      }
    } catch (err: any) {
      this.addLog({
        type: "error",
        chatId,
        text: `Error sending message: ${err.message}`,
      });
      return false;
    }
  }
}

export const telegramBot = new TelegramBotManager();
