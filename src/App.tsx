import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { FullBodyWorkoutPlayer } from './components/FullBodyWorkoutPlayer';
import { WorkoutLibrary } from './components/WorkoutLibrary';
import { AIFitnessCoach } from './components/AIFitnessCoach';
import { TelegramBotConsole } from './components/TelegramBotConsole';
import { DailyTracker } from './components/DailyTracker';
import { RenderDeployGuideModal } from './components/RenderDeployGuideModal';
import { WORKOUT_ROUTINES, FITNESS_TIPS } from './data/exercises';
import { BotStatus, TelegramLogEntry, Language, WorkoutRoutine } from './types';
import { Send, CheckCircle2, Shield, Activity, Dumbbell, Sparkles } from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>('am');
  const [activeTab, setActiveTab] = useState<'fullbody' | 'workouts' | 'ai' | 'tracker' | 'console'>('fullbody');
  const [selectedRoutineId, setSelectedRoutineId] = useState<string>('full-body-master');
  const [status, setStatus] = useState<BotStatus | null>(null);
  const [logs, setLogs] = useState<TelegramLogEntry[]>([]);
  const [isSendingTelegram, setIsSendingTelegram] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDeployGuideOpen, setIsDeployGuideOpen] = useState(false);

  // Fetch bot status & logs periodically
  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/telegram/status');
      if (res.ok) {
        const data = await res.json();
        setStatus(data);
      }
    } catch (e) {}
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/telegram/logs');
      if (res.ok) {
        const data = await res.json();
        setLogs(data.logs || []);
      }
    } catch (e) {}
  };

  useEffect(() => {
    fetchStatus();
    fetchLogs();
    const interval = setInterval(() => {
      fetchStatus();
      fetchLogs();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Push routine to Telegram
  const handleSendRoutineTelegram = async (routineId: string) => {
    setIsSendingTelegram(true);
    try {
      const res = await fetch('/api/telegram/send-routine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chatId: '6689699811',
          routineId: routineId,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(language === 'am' ? 'የስፖርት መመሪያው ለቴሌግራም ተልኳል! ✅' : 'Workout plan sent to Telegram! ✅');
      }
    } catch (e) {
      showToast(language === 'am' ? 'መላክ አልተቻለም' : 'Failed to send to Telegram');
    } finally {
      setIsSendingTelegram(false);
      fetchLogs();
    }
  };

  // Push specific step to Telegram
  const handleSendStepTelegram = async (routineId: string, stepNumber: number) => {
    try {
      const res = await fetch('/api/telegram/send-step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chatId: '6689699811',
          routineId: routineId,
          stepNumber: stepNumber,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(language === 'am' ? `ደረጃ ${stepNumber} ለቴሌግራም ተልኳል! ✅` : `Step ${stepNumber} sent to Telegram! ✅`);
      }
    } catch (e) {}
    fetchLogs();
  };

  // Push custom message to Telegram
  const handleSendCustomMessage = async (chatId: string, message: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/telegram/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chatId: chatId || '6689699811', message }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(language === 'am' ? 'መልእክቱ ለቴሌግራም ተልኳል! ✅' : 'Message dispatched to Telegram! ✅');
        fetchLogs();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  };

  const handleQuickPushTelegram = async () => {
    await handleSendRoutineTelegram(selectedRoutineId);
  };

  const currentRoutine = WORKOUT_ROUTINES.find((r) => r.id === selectedRoutineId) || WORKOUT_ROUTINES[0];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-[#D7FF00] selection:text-black relative overflow-x-hidden">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2.5 px-5 py-3 rounded-full bg-[#D7FF00] text-black font-bold text-xs shadow-[0_0_25px_rgba(215,255,0,0.4)] animate-bounce border border-black/10">
          <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        status={status}
        language={language}
        onLanguageChange={setLanguage}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onQuickPushTelegram={handleQuickPushTelegram}
        isSendingTelegram={isSendingTelegram}
        onOpenDeployGuide={() => setIsDeployGuideOpen(true)}
      />

      {/* 24/7 Render & GitHub Deployment Modal */}
      <RenderDeployGuideModal
        isOpen={isDeployGuideOpen}
        onClose={() => setIsDeployGuideOpen(false)}
        language={language}
      />

      {/* Main Content Area with Immersive Background glow */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'fullbody' && (
          <FullBodyWorkoutPlayer
            routine={currentRoutine}
            language={language}
            onSendRoutineTelegram={handleSendRoutineTelegram}
            onSendStepTelegram={handleSendStepTelegram}
            onSelectRoutine={(id) => setSelectedRoutineId(id)}
            allRoutines={WORKOUT_ROUTINES}
          />
        )}

        {activeTab === 'workouts' && (
          <WorkoutLibrary
            routines={WORKOUT_ROUTINES}
            language={language}
            onSelectRoutine={(id) => {
              setSelectedRoutineId(id);
              setActiveTab('fullbody');
            }}
            onSendRoutineTelegram={handleSendRoutineTelegram}
          />
        )}

        {activeTab === 'ai' && (
          <AIFitnessCoach
            language={language}
            onSendCustomTelegram={async (msg) => {
              await handleSendCustomMessage('6689699811', msg);
            }}
          />
        )}

        {activeTab === 'tracker' && (
          <DailyTracker
            language={language}
            onSendCustomTelegram={async (msg) => {
              await handleSendCustomMessage('6689699811', msg);
            }}
          />
        )}

        {activeTab === 'console' && (
          <TelegramBotConsole
            status={status}
            logs={logs}
            language={language}
            onRefreshLogs={fetchLogs}
            onSendCustomMessage={handleSendCustomMessage}
            onSendRoutineTelegram={handleSendRoutineTelegram}
          />
        )}
      </main>

      {/* Immersive Footer */}
      <footer className="px-6 sm:px-8 py-5 bg-[#0A0A0A] border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#D7FF00] animate-pulse" />
          <span className="text-[#D7FF00]/70">FitBot AI 24/7 Telegram Fitness System</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Target Chat ID: <span className="font-mono text-white/60">6689699811</span></span>
          <span className="text-white/10 hidden sm:inline">|</span>
          <span className="text-white/40">24/7 Monitoring Enabled</span>
        </div>
      </footer>
    </div>
  );
}
