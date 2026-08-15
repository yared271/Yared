import React from 'react';
import { Dumbbell, Send, RefreshCw, Globe, CheckCircle2, ShieldAlert } from 'lucide-react';
import { BotStatus, Language } from '../types';

interface NavbarProps {
  status: BotStatus | null;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeTab: 'fullbody' | 'workouts' | 'ai' | 'tracker' | 'console';
  onTabChange: (tab: 'fullbody' | 'workouts' | 'ai' | 'tracker' | 'console') => void;
  onQuickPushTelegram: () => void;
  isSendingTelegram: boolean;
  onOpenDeployGuide?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  status,
  language,
  onLanguageChange,
  activeTab,
  onTabChange,
  onQuickPushTelegram,
  isSendingTelegram,
  onOpenDeployGuide,
}) => {
  const isOnline = status?.online ?? false;
  const botUsername = status?.botInfo?.username || 'yared_ethio_bot';

  return (
    <header id="app-header" className="sticky top-0 z-50 bg-[#0A0A0A] border-b border-white/10 text-white backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none group"
            onClick={() => onTabChange('fullbody')}
          >
            <div className="w-10 h-10 bg-[#D7FF00] rounded-full flex items-center justify-center text-black font-black italic text-base shadow-[0_0_15px_rgba(215,255,0,0.35)] group-hover:scale-105 transition-transform">
              FB
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-bold tracking-tight uppercase">
                  FitBot AI <span className="text-[#D7FF00]">24/7</span>
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#D7FF00]/10 border border-[#D7FF00]/30 text-[#D7FF00]">
                  LIVE
                </span>
              </div>
              <p className="text-[11px] text-white/40 hidden sm:block tracking-wide">
                {language === 'am' ? 'የሙሉ ሰውነት ስፖርት እና የአካል ብቃት ቦት' : 'Full Body Fitness & Workout Engine'}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              id="nav-tab-fullbody"
              onClick={() => onTabChange('fullbody')}
              className={`transition-all pb-1 cursor-pointer ${
                activeTab === 'fullbody'
                  ? 'text-[#D7FF00] border-b-2 border-[#D7FF00] font-bold'
                  : 'text-white/60 hover:text-white border-b-2 border-transparent'
              }`}
            >
              {language === 'am' ? 'ሙሉ ሰውነት ስፖርት' : 'Full Body'}
            </button>
            <button
              id="nav-tab-workouts"
              onClick={() => onTabChange('workouts')}
              className={`transition-all pb-1 cursor-pointer ${
                activeTab === 'workouts'
                  ? 'text-[#D7FF00] border-b-2 border-[#D7FF00] font-bold'
                  : 'text-white/60 hover:text-white border-b-2 border-transparent'
              }`}
            >
              {language === 'am' ? 'የስፖርት ዝርዝር' : 'Exercises'}
            </button>
            <button
              id="nav-tab-ai"
              onClick={() => onTabChange('ai')}
              className={`transition-all pb-1 cursor-pointer ${
                activeTab === 'ai'
                  ? 'text-[#D7FF00] border-b-2 border-[#D7FF00] font-bold'
                  : 'text-white/60 hover:text-white border-b-2 border-transparent'
              }`}
            >
              {language === 'am' ? 'AI አሰልጣኝ' : 'AI Coach'}
            </button>
            <button
              id="nav-tab-tracker"
              onClick={() => onTabChange('tracker')}
              className={`transition-all pb-1 cursor-pointer ${
                activeTab === 'tracker'
                  ? 'text-[#D7FF00] border-b-2 border-[#D7FF00] font-bold'
                  : 'text-white/60 hover:text-white border-b-2 border-transparent'
              }`}
            >
              {language === 'am' ? 'እርምጃና ካሎሪ' : 'Tracker'}
            </button>
            <button
              id="nav-tab-console"
              onClick={() => onTabChange('console')}
              className={`transition-all pb-1 cursor-pointer ${
                activeTab === 'console'
                  ? 'text-[#D7FF00] border-b-2 border-[#D7FF00] font-bold'
                  : 'text-white/60 hover:text-white border-b-2 border-transparent'
              }`}
            >
              {language === 'am' ? 'ቴሌግራም ቦት' : 'Bot Console'}
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Telegram Connection Badge */}
            <div
              className="flex items-center gap-2.5 cursor-pointer bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/5 transition-colors"
              onClick={() => onTabChange('console')}
              title={isOnline ? `Telegram Bot @${botUsername} active 24/7` : 'Connecting...'}
            >
              <div className="flex flex-col items-end text-right">
                <span className="text-[10px] uppercase tracking-wider text-white/40 leading-none">
                  Connected via
                </span>
                <span className="text-xs font-mono font-semibold text-[#D7FF00] leading-tight">
                  @{botUsername}
                </span>
              </div>
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  isOnline
                    ? 'bg-[#D7FF00] animate-pulse shadow-[0_0_8px_#D7FF00]'
                    : 'bg-amber-400'
                }`}
              />
            </div>

            {/* 24/7 Render Deploy Guide Button */}
            {onOpenDeployGuide && (
              <button
                id="open-render-deploy-guide-btn"
                onClick={onOpenDeployGuide}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#D7FF00]/10 hover:bg-[#D7FF00]/20 text-[#D7FF00] border border-[#D7FF00]/30 transition-all cursor-pointer shadow-[0_0_10px_rgba(215,255,0,0.15)]"
                title="Render & GitHub 24/7 Deployment Guide"
              >
                <span>🚀</span>
                <span className="hidden sm:inline">Render 24/7</span>
              </button>
            )}

            {/* Language Toggle */}
            <button
              id="language-toggle-btn"
              onClick={() => onLanguageChange(language === 'am' ? 'en' : 'am')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
              title="ቋንቋ ቀይር / Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#D7FF00]" />
              <span className="tracking-wider">{language === 'am' ? 'አማ' : 'EN'}</span>
            </button>

            {/* Send to Telegram Instant Button */}
            <button
              id="quick-push-telegram-btn"
              onClick={onQuickPushTelegram}
              disabled={isSendingTelegram}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-[#D7FF00] hover:bg-[#c4eb00] text-black uppercase tracking-wider shadow-[0_0_15px_rgba(215,255,0,0.25)] active:scale-95 transition-all disabled:opacity-50"
            >
              <Send className={`w-3.5 h-3.5 ${isSendingTelegram ? 'animate-spin' : ''}`} />
              <span>{language === 'am' ? 'ወደ ቴሌግራም' : 'Push to Bot'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="md:hidden flex items-center justify-around px-2 py-2.5 bg-[#050505] border-t border-white/10 text-xs">
        <button
          onClick={() => onTabChange('fullbody')}
          className={`px-2.5 py-1 rounded-full font-bold transition-colors ${
            activeTab === 'fullbody'
              ? 'text-black bg-[#D7FF00]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          {language === 'am' ? 'ሙሉ ስፖርት' : 'Full Body'}
        </button>
        <button
          onClick={() => onTabChange('workouts')}
          className={`px-2.5 py-1 rounded-full font-bold transition-colors ${
            activeTab === 'workouts'
              ? 'text-black bg-[#D7FF00]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          {language === 'am' ? 'ስፖርቶች' : 'Exercises'}
        </button>
        <button
          onClick={() => onTabChange('ai')}
          className={`px-2.5 py-1 rounded-full font-bold transition-colors ${
            activeTab === 'ai'
              ? 'text-black bg-[#D7FF00]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          {language === 'am' ? 'AI' : 'AI'}
        </button>
        <button
          onClick={() => onTabChange('tracker')}
          className={`px-2.5 py-1 rounded-full font-bold transition-colors ${
            activeTab === 'tracker'
              ? 'text-black bg-[#D7FF00]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          {language === 'am' ? 'እርምጃ' : 'Tracker'}
        </button>
        <button
          onClick={() => onTabChange('console')}
          className={`px-2.5 py-1 rounded-full font-bold transition-colors ${
            activeTab === 'console'
              ? 'text-black bg-[#D7FF00]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          {language === 'am' ? 'ቦት' : 'Console'}
        </button>
      </div>
    </header>
  );
};

