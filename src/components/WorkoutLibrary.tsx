import React, { useState } from 'react';
import {
  Dumbbell,
  Flame,
  Clock,
  Send,
  Play,
  CheckCircle2,
  ChevronRight,
  Filter,
  Zap,
  Shield,
  Layers,
  Heart
} from 'lucide-react';
import { WorkoutRoutine, Language } from '../types';

interface WorkoutLibraryProps {
  routines: WorkoutRoutine[];
  language: Language;
  onSelectRoutine: (routineId: string) => void;
  onSendRoutineTelegram: (routineId: string) => Promise<void>;
}

export const WorkoutLibrary: React.FC<WorkoutLibraryProps> = ({
  routines,
  language,
  onSelectRoutine,
  onSendRoutineTelegram,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sendingId, setSendingId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: { en: 'All Routines', am: 'ሁሉም ስፖርቶች' } },
    { id: 'fullbody', label: { en: 'Full Body', am: 'ሙሉ ሰውነት' } },
    { id: 'chest', label: { en: 'Chest & Arms', am: 'ደረትና እጅ' } },
    { id: 'abs', label: { en: 'Core & Abs', am: 'ሆድና 6-ፓክ' } },
    { id: 'legs', label: { en: 'Legs & Glutes', am: 'እግርና ዳሌ' } },
    { id: 'cardio', label: { en: 'HIIT Cardio', am: 'ካርዲዮና ስብ' } },
  ];

  const filteredRoutines = selectedCategory === 'all'
    ? routines
    : routines.filter((r) => r.category === selectedCategory);

  const handleSendTelegram = async (routineId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSendingId(routineId);
    try {
      await onSendRoutineTelegram(routineId);
    } finally {
      setSendingId(null);
    }
  };

  return (
    <div id="workout-library-container" className="space-y-8">
      {/* Header & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-white/40 uppercase text-xs font-bold tracking-[0.2em] mb-1">
            {language === 'am' ? 'የስፖርት ቤተ-መጽሐፍት' : 'Training Catalogue'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-white">
            {language === 'am' ? (
              <>የስፖርት እና <span className="font-bold italic text-[#D7FF00]">የአካል ብቃት ፕሮግራሞች</span></>
            ) : (
              <>Workout Routines & <span className="font-bold italic text-[#D7FF00]">Exercise Library</span></>
            )}
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-xl">
            {language === 'am'
              ? 'ደረጃ በደረጃ የተዘጋጁ የሙሉ ሰውነት እና የጡንቻ ማጠንከሪያ ስፖርቶች'
              : 'Targeted muscle group splits and comprehensive step-by-step routines'}
          </p>
        </div>

        {/* Category filter pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#D7FF00] text-black shadow-[0_0_15px_rgba(215,255,0,0.3)]'
                  : 'bg-white/5 text-white/60 hover:text-white border border-white/5 hover:bg-white/10'
              }`}
            >
              {cat.label[language]}
            </button>
          ))}
        </div>
      </div>

      {/* Routine Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRoutines.map((routine) => (
          <div
            key={routine.id}
            onClick={() => onSelectRoutine(routine.id)}
            className="bg-[#111111] border border-white/5 hover:border-[#D7FF00]/40 rounded-3xl p-6 sm:p-8 shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#D7FF00]/5 blur-[60px] group-hover:bg-[#D7FF00]/10 transition-colors pointer-events-none" />

            <div>
              {/* Header tags */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D7FF00]/10 text-[#D7FF00] border border-[#D7FF00]/30 uppercase tracking-wider">
                    {routine.badge}
                  </span>
                  <span className="text-xs font-mono text-white/40">
                    {routine.telegramCommand}
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-white/70">
                  {routine.level}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-light text-white group-hover:text-[#D7FF00] transition-colors">
                {routine.title[language].split('(')[0]}
                {routine.title[language].includes('(') && (
                  <span className="font-bold italic text-white/90">
                    ({routine.title[language].split('(')[1]}
                  </span>
                )}
              </h3>
              <p className="text-xs sm:text-sm text-white/60 mt-2 line-clamp-2 leading-relaxed">
                {routine.description[language]}
              </p>

              {/* Steps Preview Pill List */}
              <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
                  {language === 'am' ? 'የደረጃዎች ቅደም ተከተል:' : 'Exercise Steps Preview:'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80">
                  {routine.steps.slice(0, 4).map((step) => (
                    <div key={step.stepNumber} className="flex items-center gap-2 truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D7FF00] shrink-0" />
                      <span className="truncate">{step.title[language].split('(')[0]}</span>
                    </div>
                  ))}
                  {routine.steps.length > 4 && (
                    <div className="text-xs text-[#D7FF00] font-semibold pl-3">
                      +{routine.steps.length - 4} {language === 'am' ? 'ተጨማሪ ደረጃዎች' : 'more steps...'}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom metadata & buttons */}
            <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs text-white/60 font-medium">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D7FF00]" />
                  <span>{routine.totalDurationMinutes}m</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  <span>~{routine.estimatedCalories} Kcal</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-sky-400" />
                  <span>{routine.stepsCount} Steps</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => handleSendTelegram(routine.id, e)}
                  disabled={sendingId === routine.id}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white/80 border border-white/5 transition-colors"
                  title="Send to Telegram"
                >
                  <Send className={`w-3.5 h-3.5 ${sendingId === routine.id ? 'animate-spin text-[#D7FF00]' : ''}`} />
                </button>

                <button
                  onClick={() => onSelectRoutine(routine.id)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#D7FF00] hover:bg-[#c4eb00] text-black uppercase tracking-wider shadow-[0_0_15px_rgba(215,255,0,0.25)] active:scale-95 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>{language === 'am' ? 'ጀምር' : 'Start'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
