import React, { useState } from 'react';
import {
  X,
  Copy,
  Check,
  Server,
  Github,
  Terminal,
  ExternalLink,
  ShieldCheck,
  Zap,
  Globe,
  Layers,
  Sparkles
} from 'lucide-react';
import { Language } from '../types';

interface RenderDeployGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const RenderDeployGuideModal: React.FC<RenderDeployGuideModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const gitCommands = `git init
git add .
git commit -m "FitBot Telegram 24/7 Full Body Fitness Bot"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/fitbot-telegram.git
git push -u origin main`;

  const renderConfig = `Build Command: npm install && npm run build
Start Command: npm start
Node Version: 20+`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#0c0c0c] border border-white/10 w-full max-w-3xl rounded-3xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#D7FF00]/10 border border-[#D7FF00]/30 flex items-center justify-center text-[#D7FF00]">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <span>{language === 'am' ? 'Render & GitHub 24/7 የማሰማሪያ መመሪያ' : 'Render 24/7 Deployment Guide'}</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D7FF00] text-black font-bold uppercase tracking-wider">
                Production
              </span>
            </h2>
            <p className="text-xs text-white/50 mt-0.5">
              {language === 'am'
                ? 'ቦትዎ 24 ሰዓት ሙሉ ኮምፒውተርዎ ወይም ብራውዘርዎ ቢዘጋም እንዲሰራ በነፃ ማስተናገጃ ላይ ይጫኑ'
                : 'Deploy to Render cloud so your Telegram bot responds 24/7 non-stop.'}
            </p>
          </div>
        </div>

        {/* Quick Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
            <Github className="w-5 h-5 text-[#D7FF00]" />
            <div>
              <div className="text-[11px] text-white/40 uppercase tracking-wider font-bold">Step 1</div>
              <div className="text-xs font-semibold text-white">Push to GitHub</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
            <Globe className="w-5 h-5 text-[#D7FF00]" />
            <div>
              <div className="text-[11px] text-white/40 uppercase tracking-wider font-bold">Step 2</div>
              <div className="text-xs font-semibold text-white">Connect Render.com</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
            <Zap className="w-5 h-5 text-[#D7FF00]" />
            <div>
              <div className="text-[11px] text-white/40 uppercase tracking-wider font-bold">Step 3</div>
              <div className="text-xs font-semibold text-white">24/7 Telegram Live</div>
            </div>
          </div>
        </div>

        {/* Step 1: Git Commands */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#D7FF00]" />
              <span>{language === 'am' ? '1. በ GitHub ላይ Save ለማድረግ (Git Commands):' : '1. Save files to GitHub:'}</span>
            </h3>
            <button
              onClick={() => copyToClipboard(gitCommands, 'git')}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-[#D7FF00] transition-colors"
            >
              {copiedIndex === 'git' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedIndex === 'git' ? 'Copied!' : 'Copy Commands'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-black border border-white/10 font-mono text-xs text-white/80 overflow-x-auto leading-relaxed">
            <pre>{gitCommands}</pre>
          </div>
        </div>

        {/* Step 2: Render Configuration */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Server className="w-4 h-4 text-[#D7FF00]" />
              <span>{language === 'am' ? '2. በ Render.com ላይ የሚሞሉ Settings:' : '2. Render.com Service Settings:'}</span>
            </h3>
            <a
              href="https://dashboard.render.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-xs text-[#D7FF00] hover:underline"
            >
              <span>Open Render Dashboard</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-white/40 font-mono uppercase text-[10px]">Build Command</span>
              <div className="font-mono text-[#D7FF00] font-bold">npm install && npm run build</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-white/40 font-mono uppercase text-[10px]">Start Command</span>
              <div className="font-mono text-[#D7FF00] font-bold">npm start</div>
            </div>
          </div>
        </div>

        {/* Step 3: Environment Variables Checklist */}
        <div className="space-y-3 mb-6">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D7FF00]" />
            <span>{language === 'am' ? '3. በ Render ላይ የሚገቡ Environment Variables:' : '3. Render Environment Variables:'}</span>
          </h3>

          <div className="space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-white/10">
              <span className="text-[#D7FF00]">TELEGRAM_BOT_TOKEN</span>
              <div className="flex items-center gap-2">
                <span className="text-white/60 truncate max-w-[200px]">8840553329:AAEjLOAQ...</span>
                <button
                  onClick={() => copyToClipboard('8840553329:AAEjLOAQhfZsXGDgML3XgzLpqkVMVqk6_rY', 'token')}
                  className="p-1 text-white/60 hover:text-white"
                  title="Copy Token"
                >
                  {copiedIndex === 'token' ? <Check className="w-3.5 h-3.5 text-[#D7FF00]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-white/10">
              <span className="text-[#D7FF00]">DEFAULT_CHAT_ID</span>
              <div className="flex items-center gap-2">
                <span className="text-white/60">6689699811</span>
                <button
                  onClick={() => copyToClipboard('6689699811', 'chatId')}
                  className="p-1 text-white/60 hover:text-white"
                  title="Copy Chat ID"
                >
                  {copiedIndex === 'chatId' ? <Check className="w-3.5 h-3.5 text-[#D7FF00]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-black border border-white/10">
              <span className="text-[#D7FF00]">NODE_ENV</span>
              <span className="text-white/60">production</span>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-white/40">
            📄 All deployment files (`render.yaml`, `Dockerfile`, `DEPLOY_RENDER.md`) are saved in the project root.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#D7FF00] hover:bg-[#c4eb00] text-black font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all"
          >
            {language === 'am' ? 'ተረድቻለሁ • ዝጋ' : 'Got it • Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
