import React, { useState } from 'react';
import {
  Send,
  Terminal,
  RefreshCw,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Zap,
  Activity,
  MessageSquare,
  AlertTriangle,
  Clock,
  Dumbbell,
  Server,
  Sparkles
} from 'lucide-react';
import { BotStatus, TelegramLogEntry, Language } from '../types';

interface TelegramBotConsoleProps {
  status: BotStatus | null;
  logs: TelegramLogEntry[];
  language: Language;
  onRefreshLogs: () => void;
  onSendCustomMessage: (chatId: string, message: string) => Promise<boolean>;
  onSendRoutineTelegram: (routineId: string) => Promise<void>;
  onOpenDeployGuide?: () => void;
}

export const TelegramBotConsole: React.FC<TelegramBotConsoleProps> = ({
  status,
  logs,
  language,
  onRefreshLogs,
  onSendCustomMessage,
  onSendRoutineTelegram,
  onOpenDeployGuide,
}) => {
  const [customChatId, setCustomChatId] = useState(status?.defaultChatId || '6689699811');
  const [customMessage, setCustomMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState<boolean | null>(null);

  const isOnline = status?.online ?? false;
  const botUsername = status?.botInfo?.username || 'FitBot';

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMessage.trim() || isSending) return;

    setIsSending(true);
    setSendSuccess(null);
    try {
      const ok = await onSendCustomMessage(customChatId, customMessage);
      setSendSuccess(ok);
      if (ok) {
        setCustomMessage('');
        setTimeout(() => setSendSuccess(null), 3000);
      }
    } finally {
      setIsSending(false);
      onRefreshLogs();
    }
  };

  const handleQuickAction = async (action: string) => {
    setIsSending(true);
    try {
      if (action === 'ping') {
        await onSendCustomMessage(
          customChatId,
          '🔔 *FitBot 24/7 የቴስት መልእክት (Test Ping)* 🟢\nቦቱ በሙሉ አቅም እየሰራ ይገኛል!'
        );
      } else if (action === 'fullbody') {
        await onSendRoutineTelegram('full-body-master');
      } else if (action === 'tip') {
        await onSendCustomMessage(
          customChatId,
          '💡 *የዕለቱ የስፖርት ምክር፡*\nውሃ በብዛት ይጠጡ፤ በስፖርት ወቅት ጡንቻዎች እንዳይደክሙ ይረዳል!'
        );
      }
      onRefreshLogs();
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div id="telegram-console-container" className="space-y-6">
      {/* Bot Identity & 24/7 Status Header Card */}
      <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#D7FF00]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-[#D7FF00] flex items-center justify-center shadow-lg shadow-[#D7FF00]/20 shrink-0 text-black font-black italic text-xl">
              FB
            </div>

            <div>
              <div className="flex items-center space-x-2.5">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  @{botUsername}
                </h2>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                    isOnline
                      ? 'bg-[#D7FF00]/10 text-[#D7FF00] border border-[#D7FF00]/30 shadow-[0_0_8px_rgba(215,255,0,0.2)]'
                      : 'bg-amber-400/10 text-amber-300 border border-amber-400/30'
                  }`}
                >
                  {isOnline ? '🟢 24/7 ONLINE' : '🟡 CONNECTING'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 mt-1">
                {language === 'am'
                  ? 'የቴሌግራም ስፖርት ቦት በሰርቨር ላይ 24 ሰዓት ሙሉ እየሰራ ነው።'
                  : 'Telegram Bot is running 24/7 with long-polling and real-time command processing.'}
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-white/40">
                <span>
                  Default Chat ID: <code className="text-[#D7FF00] font-mono font-bold">6689699811</code>
                </span>
                <span>•</span>
                <span>
                  Uptime: <code className="text-white font-mono">{status?.uptimeSeconds || 0}s</code>
                </span>
                <span>•</span>
                <span>
                  Updates Processed: <code className="text-white font-mono">{status?.messagesProcessed || 0}</code>
                </span>
              </div>
            </div>
          </div>

          {/* Direct Telegram Open Link & Ping Button */}
          <div className="flex flex-wrap items-center gap-3">
            {status?.botInfo?.username && (
              <a
                href={`https://t.me/${status.botInfo.username}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-bold bg-[#D7FF00] hover:bg-[#c4eb00] text-black shadow-md shadow-[#D7FF00]/20 active:scale-95 transition-all"
              >
                <span>{language === 'am' ? 'በቴሌግራም ክፈት' : 'Open in Telegram'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={() => handleQuickAction('ping')}
              disabled={isSending}
              className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold bg-white/5 hover:bg-white/10 text-[#D7FF00] border border-[#D7FF00]/30 transition-all active:scale-95"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{language === 'am' ? 'የሙከራ መልእክት (Ping)' : 'Send Test Ping'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Direct Message Dispatcher + Live Activity Log Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Direct Message Dispatcher */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-[#D7FF00]" />
              <h3 className="font-bold text-white text-base">
                {language === 'am' ? 'ወደ ቴሌግራም መልእክት መላኪያ' : 'Direct Telegram Message Dispatcher'}
              </h3>
            </div>
            <p className="text-xs text-white/50">
              {language === 'am'
                ? 'ለተጠቃሚው Chat ID ማንኛውንም የስፖርት መመሪያ ወይም ማሳሰቢያ ይላኩ።'
                : 'Send custom workout alerts or notifications straight to the Telegram Chat ID.'}
            </p>

            <form onSubmit={handleSendMessage} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-white/60 mb-1">
                  Telegram Chat ID:
                </label>
                <input
                  type="text"
                  value={customChatId}
                  onChange={(e) => setCustomChatId(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-mono text-[#D7FF00] focus:outline-none focus:border-[#D7FF00]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/60 mb-1">
                  {language === 'am' ? 'የመልእክት ጽሁፍ (Message):' : 'Message Text:'}
                </label>
                <textarea
                  rows={4}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder={
                    language === 'am'
                      ? 'የዛሬውን የሙሉ ሰውነት ስፖርት ሰርተዋል? አሁን ይጀምሩ!'
                      : 'Time for your daily 20-min full body workout routine!'
                  }
                  className="w-full bg-black border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D7FF00]"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                {sendSuccess === true && (
                  <span className="text-xs text-[#D7FF00] font-semibold flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{language === 'am' ? 'በስኬት ተልኳል! ✅' : 'Sent successfully!'}</span>
                  </span>
                )}
                {sendSuccess === false && (
                  <span className="text-xs text-rose-400 font-semibold flex items-center space-x-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{language === 'am' ? 'መላክ አልተቻለም' : 'Failed to send'}</span>
                  </span>
                )}
                {!sendSuccess && <span />}

                <button
                  type="submit"
                  disabled={!customMessage.trim() || isSending}
                  className="flex items-center space-x-1.5 px-4 py-2.5 bg-[#D7FF00] hover:bg-[#c4eb00] disabled:opacity-40 text-black rounded-full text-xs font-bold shadow-md active:scale-95 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{language === 'am' ? 'ላክ (Send)' : 'Send to Telegram'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Quick Preset Push Buttons */}
          <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 shadow-xl space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-white/40">
              {language === 'am' ? 'ፈጣን የስፖርት መላኪያ አዝራሮች:' : 'Quick Push Presets:'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => handleQuickAction('fullbody')}
                disabled={isSending}
                className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-left text-xs font-semibold text-white/80 border border-white/5 transition-colors"
              >
                🔥 {language === 'am' ? 'ሙሉ ስፖርት ላክ' : 'Push Full Body'}
              </button>
              <button
                onClick={() => onSendRoutineTelegram('chest-power')}
                disabled={isSending}
                className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-left text-xs font-semibold text-white/80 border border-white/5 transition-colors"
              >
                💪 {language === 'am' ? 'የደረት ስፖርት' : 'Push Chest Plan'}
              </button>
              <button
                onClick={() => onSendRoutineTelegram('six-pack-abs')}
                disabled={isSending}
                className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-left text-xs font-semibold text-white/80 border border-white/5 transition-colors"
              >
                🍫 {language === 'am' ? 'የሆድ ስፖርት' : 'Push Abs Plan'}
              </button>
              <button
                onClick={() => handleQuickAction('tip')}
                disabled={isSending}
                className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-left text-xs font-semibold text-white/80 border border-white/5 transition-colors"
              >
                💡 {language === 'am' ? 'የዕለቱ ምክር' : 'Push Daily Tip'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Telegram Activity Log Feed */}
        <div className="lg:col-span-7 flex flex-col bg-black border border-white/5 rounded-3xl p-6 shadow-xl overflow-hidden min-h-[480px]">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
            <div className="flex items-center space-x-2">
              <Terminal className="w-5 h-5 text-[#D7FF00]" />
              <h3 className="font-bold text-white text-sm">
                {language === 'am' ? 'የቦቱ የቀጥታ እንቅስቃሴዎች (Live 24/7 Logs)' : 'Live Telegram Activity Stream'}
              </h3>
            </div>
            <button
              onClick={onRefreshLogs}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
              title="Refresh Logs"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Logs scroll terminal */}
          <div className="flex-1 overflow-y-auto font-mono text-xs space-y-2 pr-1 max-h-[420px]">
            {logs.length === 0 ? (
              <div className="text-white/40 italic text-center py-12">
                {language === 'am'
                  ? 'ቦቱ ትዕዛዞችን ለመቀበል ዝግጁ ነው...'
                  : 'Bot is listening for Telegram commands & interactions 24/7...'}
              </div>
            ) : (
              logs.map((log) => {
                let badgeColor = 'text-white/40 bg-white/5';
                if (log.type === 'incoming') badgeColor = 'text-sky-300 bg-sky-950/60 border border-sky-500/30';
                if (log.type === 'outgoing') badgeColor = 'text-[#D7FF00] bg-[#D7FF00]/10 border border-[#D7FF00]/30';
                if (log.type === 'error') badgeColor = 'text-rose-300 bg-rose-950/60 border border-rose-500/30';
                if (log.type === 'system') badgeColor = 'text-purple-300 bg-purple-950/60 border border-purple-500/30';

                return (
                  <div
                    key={log.id}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-1"
                  >
                    <div className="flex items-center justify-between text-[10px] text-white/40">
                      <span className={`px-2 py-0.5 rounded-md font-bold uppercase ${badgeColor}`}>
                        {log.type}
                      </span>
                      <span>{log.timestamp}</span>
                    </div>

                    <div className="text-white/90 break-words mt-1">
                      {log.sender && <span className="text-sky-400 font-bold">[{log.sender}]: </span>}
                      {log.text}
                    </div>

                    {log.chatId && (
                      <div className="text-[10px] text-white/40">
                        Chat ID: {log.chatId}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
