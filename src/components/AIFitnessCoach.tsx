import React, { useState } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  User,
  CheckCircle2,
  Dumbbell,
  Apple,
  Zap,
  Flame,
  HelpCircle
} from 'lucide-react';
import { AICoachMessage, Language } from '../types';

interface AIFitnessCoachProps {
  language: Language;
  onSendCustomTelegram: (message: string) => Promise<void>;
}

export const AIFitnessCoach: React.FC<AIFitnessCoachProps> = ({
  language,
  onSendCustomTelegram,
}) => {
  const [messages, setMessages] = useState<AICoachMessage[]>([
    {
      id: 'welcome',
      sender: 'coach',
      text:
        language === 'am'
          ? 'ሰላም! እኔ FitBot AI የግል የስፖርት እና የአካል ብቃት አሰልጣኝ ነኝ። 💪\nስለ ሙሉ ሰውነት ስፖርት፣ የሆድ ስብ መቀነሻ፣ የጡንቻ ማሳደጊያ አመጋገብ ወይም ብጁ የስፖርት ፕሮግራም ማንኛውንም ጥያቄ ይጠይቁኝ!'
          : "Hello! I'm your FitBot AI 24/7 fitness and nutrition coach. 💪\nAsk me anything about step-by-step workout routines, muscle building, weight loss, or high-protein diet plans!",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sentTelegramMap, setSentTelegramMap] = useState<Record<string, boolean>>({});

  const samplePrompts = language === 'am'
    ? [
        'የ20 ደቂቃ የቤት ውስጥ ሙሉ ሰውነት ስፖርት አዘጋጅልኝ',
        'የሆድ ስብን በፍጥነት ለማቅለጥ ምን ማድረግ አለብኝ?',
        'ለጡንቻ ግንባታ የሚሆኑ ከፍተኛ ፕሮቲን ያላቸው የኢትዮጵያ ምግቦች ምንድናቸው?',
        'ጀማሪ ነኝ፣ ስፖርት እንዴት መጀመር አለብኝ?',
      ]
    : [
        'Create a 20-min no-equipment full body workout plan',
        'How to lose stubborn belly fat and get 6-pack abs?',
        'Best high-protein meal plan for muscle recovery',
        'Daily step goal calculation for burning 500 calories',
      ];

  const handleSendMessage = async (customPrompt?: string) => {
    const promptToSend = customPrompt || inputText;
    if (!promptToSend.trim() || isLoading) return;

    const userMsg: AICoachMessage = {
      id: Math.random().toString(36).substring(2, 9),
      sender: 'user',
      text: promptToSend,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputText('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptToSend,
          language: language,
        }),
      });
      const data = await res.json();

      const coachMsg: AICoachMessage = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'coach',
        text: data.response || (language === 'am' ? 'ይቅርታ መልስ ማመንጨት አልተቻለም።' : 'Could not generate advice.'),
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, coachMsg]);
    } catch (err) {
      const errorMsg: AICoachMessage = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'coach',
        text: language === 'am'
          ? 'ይቅርታ የአውታረ መረብ ችግር ተፈጥሯል፤ እባክዎ እንደገና ይሞክሩ።'
          : 'Network error occurred. Please try again.',
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePushMessageToTelegram = async (msgId: string, text: string) => {
    try {
      await onSendCustomTelegram(`🤖 *FitBot AI አሰልጣኝ ምክር፡*\n\n${text}`);
      setSentTelegramMap((prev) => ({ ...prev, [msgId]: true }));
      setTimeout(() => {
        setSentTelegramMap((prev) => ({ ...prev, [msgId]: false }));
      }, 4000);
    } catch (e) {}
  };

  return (
    <div id="ai-coach-container" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Chat Area */}
      <div className="lg:col-span-8 flex flex-col bg-slate-900 border border-slate-800 rounded-3xl shadow-xl overflow-hidden min-h-[580px]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-400 to-teal-300 flex items-center justify-center shadow-md shadow-emerald-500/20">
              <Bot className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-white text-base">FitBot AI Fitness Coach</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  Gemini 3.7 Pro
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {language === 'am' ? 'የግል ስፖርት እና የአመጋገብ መካሪ' : 'Specialized in Full Body workouts & Nutrition'}
              </p>
            </div>
          </div>

          <div className="text-right text-xs text-slate-400 hidden sm:block">
            <span>Direct Telegram Sync: </span>
            <code className="text-emerald-400 font-mono">6689699811</code>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 max-h-[460px]">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            const wasSent = sentTelegramMap[msg.id];

            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-2.5 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                    isUser
                      ? 'bg-blue-600 text-white'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`max-w-[85%] sm:max-w-[75%] space-y-2`}>
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-line shadow-md ${
                      isUser
                        ? 'bg-blue-600 text-white rounded-tr-none'
                        : 'bg-slate-800/90 text-slate-100 border border-slate-700/60 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Push to Telegram Action for AI Coach messages */}
                  {!isUser && (
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-[11px] text-slate-500">{msg.timestamp}</span>
                      <button
                        onClick={() => handlePushMessageToTelegram(msg.id, msg.text)}
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                          wasSent
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-slate-800 hover:bg-slate-700 text-sky-400 border border-sky-500/20'
                        }`}
                      >
                        {wasSent ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{language === 'am' ? 'ተልኳል! ✅' : 'Sent to Telegram!'}</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3 h-3" />
                            <span>{language === 'am' ? 'ይህን ለቴሌግራም ላክ' : 'Push to Telegram'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-start space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700/60 text-slate-300 text-xs rounded-tl-none flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
                <span>{language === 'am' ? 'FitBot AI እያሰበ ነው...' : 'FitBot AI is formulating your fitness plan...'}</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-950/80 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            <input
              id="ai-coach-input-field"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                language === 'am'
                  ? 'ስለ ስፖርት፣ አመጋገብ ወይም የሰውነት ማጠንከሪያ ጥያቄ ይጻፉ...'
                  : 'Ask about full body workouts, exercises, or diet tips...'
              }
              className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              id="ai-coach-submit-btn"
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="p-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 rounded-2xl font-bold transition-all shadow-md shadow-emerald-500/20 active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Suggested Quick Prompts & AI Capabilities Card */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white text-base">
              {language === 'am' ? 'የተዘጋጁ የጥያቄ ምሳሌዎች' : 'Quick Prompt Ideas'}
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            {language === 'am'
              ? 'ከታች ካሉት ጥያቄዎች አንዱን በመጫን ፈጣን ምላሽ ያግኙ፡'
              : 'Click any quick prompt to instantly generate a routine:'}
          </p>

          <div className="space-y-2">
            {samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={isLoading}
                className="w-full text-left p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-800 hover:border-emerald-500/40 border border-slate-700/60 text-xs text-slate-200 transition-all active:scale-[0.98]"
              >
                💬 {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* 24/7 AI Feature Card */}
        <div className="bg-gradient-to-br from-emerald-950/50 to-slate-900 border border-emerald-500/30 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
            <Zap className="w-4 h-4" />
            <span>{language === 'am' ? 'በቴሌግራምም ይገኛል!' : 'Also Active in Telegram!'}</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {language === 'am'
              ? 'በቀጥታ በቴሌግራም ላይ `/ai <ጥያቄዎ>` ብለው በመላክ ማንኛውንም ጥያቄ 24 ሰዓት ሙሉ መጠየቅ ይችላሉ።'
              : 'You can also ask questions anytime inside Telegram by sending `/ai <your question>`.'}
          </p>
          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-emerald-300">
            /ai ለሆድ ስብ የሚሆን ምርጥ ስፖርት ምንድነው?
          </div>
        </div>
      </div>
    </div>
  );
};
