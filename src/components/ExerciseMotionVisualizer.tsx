import React, { useState } from 'react';
import { ExerciseStep, Language } from '../types';
import {
  Play,
  Eye,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Zap,
  Info,
  Layers,
  Activity
} from 'lucide-react';

interface ExerciseMotionVisualizerProps {
  step: ExerciseStep;
  language: Language;
  isActive: boolean;
  isResting: boolean;
}

export const ExerciseMotionVisualizer: React.FC<ExerciseMotionVisualizerProps> = ({
  step,
  language,
  isActive,
  isResting,
}) => {
  const [viewMode, setViewMode] = useState<'animation' | 'form'>('animation');
  const animationType = step.animationType || 'jumping_jacks';

  // Render dedicated SVG Animation depending on the calisthenics / bodyweight movement
  const renderMovementAnimation = () => {
    switch (animationType) {
      case 'arm_circles':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            {/* Person silhouette */}
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              {/* Head */}
              <circle cx="50" cy="20" r="8" fill="#D7FF00" />
              {/* Torso */}
              <line x1="50" y1="28" x2="50" y2="60" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              {/* Arms rotating */}
              <g className={isActive && !isResting ? "animate-spin origin-[50px_35px]" : ""}>
                <line x1="20" y1="35" x2="80" y2="35" stroke="#D7FF00" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="20" cy="35" r="3" fill="#D7FF00" />
                <circle cx="80" cy="35" r="3" fill="#D7FF00" />
              </g>
              {/* Legs */}
              <line x1="50" y1="60" x2="38" y2="92" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <line x1="50" y1="60" x2="62" y2="92" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              {/* Rotation guide dashes */}
              <circle cx="50" cy="35" r="32" stroke="#D7FF00" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity="0.3" />
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              🔄 360° Shoulder Rotation
            </div>
          </div>
        );

      case 'jumping_jacks':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              {/* Head */}
              <circle cx="50" cy="18" r="8" fill="#D7FF00" />
              {/* Torso */}
              <line x1="50" y1="26" x2="50" y2="58" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              {/* Animated Jumping Jack Movement */}
              <g className={isActive && !isResting ? "animate-bounce" : ""}>
                {/* Arms */}
                <line x1="50" y1="32" x2="20" y2="15" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
                <line x1="50" y1="32" x2="80" y2="15" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
                {/* Legs wide */}
                <line x1="50" y1="58" x2="25" y2="92" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                <line x1="50" y1="58" x2="75" y2="92" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              </g>
              {/* Motion arc indicators */}
              <path d="M 20 50 Q 15 25 35 15" stroke="#D7FF00" strokeWidth="1.5" strokeDasharray="2 2" fill="none" opacity="0.5" />
              <path d="M 80 50 Q 85 25 65 15" stroke="#D7FF00" strokeWidth="1.5" strokeDasharray="2 2" fill="none" opacity="0.5" />
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              ⚡ Full Body Cardio Pulse
            </div>
          </div>
        );

      case 'push_up':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              {/* Floor line */}
              <line x1="10" y1="80" x2="90" y2="80" stroke="#333333" strokeWidth="3" strokeLinecap="round" />
              
              {/* Push up animated group */}
              <g className={isActive && !isResting ? "animate-pulse origin-bottom" : ""}>
                {/* Head */}
                <circle cx="28" cy="46" r="7" fill="#D7FF00" />
                {/* Straight Body Plank */}
                <line x1="28" y1="52" x2="80" y2="68" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
                {/* Arms pushing */}
                <line x1="38" y1="55" x2="38" y2="80" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
                {/* Feet on floor */}
                <circle cx="80" cy="78" r="3" fill="#D7FF00" />
              </g>
              {/* Angle guide */}
              <path d="M 38 65 Q 48 65 48 55" stroke="#D7FF00" strokeWidth="1.5" strokeDasharray="2 2" fill="none" opacity="0.6" />
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              📐 45° Elbows • Straight Core
            </div>
          </div>
        );

      case 'squat':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              {/* Floor */}
              <line x1="15" y1="88" x2="85" y2="88" stroke="#333333" strokeWidth="3" strokeLinecap="round" />
              
              {/* Squat Figure */}
              <g className={isActive && !isResting ? "animate-bounce" : ""}>
                {/* Head */}
                <circle cx="42" cy="24" r="7" fill="#D7FF00" />
                {/* Torso tilted properly */}
                <line x1="42" y1="31" x2="36" y2="54" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                {/* Arms straight forward */}
                <line x1="42" y1="36" x2="68" y2="36" stroke="#D7FF00" strokeWidth="3.5" strokeLinecap="round" />
                {/* Thighs parallel 90 deg */}
                <line x1="36" y1="54" x2="62" y2="58" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
                {/* Shin down to feet */}
                <line x1="62" y1="58" x2="60" y2="88" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              </g>
              {/* Depth indicator line */}
              <line x1="30" y1="58" x2="70" y2="58" stroke="#D7FF00" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              🏋️‍♂️ Thighs Parallel to Floor (90°)
            </div>
          </div>
        );

      case 'plank':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              {/* Floor */}
              <line x1="10" y1="78" x2="90" y2="78" stroke="#333333" strokeWidth="3" strokeLinecap="round" />
              {/* Head */}
              <circle cx="25" cy="52" r="7" fill="#D7FF00" />
              {/* Straight Rigid Body */}
              <line x1="25" y1="57" x2="80" y2="62" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
              {/* Forearm on ground */}
              <line x1="33" y1="58" x2="33" y2="78" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
              <line x1="33" y1="78" x2="22" y2="78" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
              {/* Toes on ground */}
              <circle cx="80" cy="76" r="3" fill="#D7FF00" />
              {/* Core alignment line */}
              <line x1="20" y1="52" x2="85" y2="62" stroke="#D7FF00" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.6" />
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              🔒 100% Flat Line • Core Engaged
            </div>
          </div>
        );

      case 'mountain_climbers':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <line x1="10" y1="82" x2="90" y2="82" stroke="#333333" strokeWidth="3" strokeLinecap="round" />
              <circle cx="28" cy="40" r="7" fill="#D7FF00" />
              <line x1="28" y1="46" x2="70" y2="52" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <line x1="35" y1="48" x2="35" y2="82" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
              
              {/* Animated Knee Drive */}
              <g className={isActive && !isResting ? "animate-pulse" : ""}>
                <line x1="70" y1="52" x2="45" y2="60" stroke="#D7FF00" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="45" y1="60" x2="48" y2="80" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
                {/* Back leg */}
                <line x1="70" y1="52" x2="85" y2="82" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              </g>
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              🔥 Rapid Alternating Knee Drives
            </div>
          </div>
        );

      case 'lunges':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <line x1="10" y1="88" x2="90" y2="88" stroke="#333333" strokeWidth="3" strokeLinecap="round" />
              <circle cx="48" cy="22" r="7" fill="#D7FF00" />
              <line x1="48" y1="29" x2="48" y2="52" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              {/* Front Leg (90 deg) */}
              <line x1="48" y1="52" x2="68" y2="52" stroke="#D7FF00" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="68" y1="52" x2="68" y2="88" stroke="#D7FF00" strokeWidth="4.5" strokeLinecap="round" />
              {/* Back Leg (90 deg dropping) */}
              <line x1="48" y1="52" x2="30" y2="68" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <line x1="30" y1="68" x2="30" y2="86" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              🦵 Front Knee at 90° • Chest Tall
            </div>
          </div>
        );

      case 'crunches':
      case 'bicycle_crunch':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <line x1="10" y1="80" x2="90" y2="80" stroke="#333333" strokeWidth="3" strokeLinecap="round" />
              {/* Torso curving up */}
              <circle cx="30" cy="52" r="7" fill="#D7FF00" />
              <path d="M 30 58 Q 42 68 55 78" stroke="#ffffff" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              {/* Hands behind head */}
              <line x1="30" y1="55" x2="22" y2="48" stroke="#D7FF00" strokeWidth="3.5" strokeLinecap="round" />
              {/* Legs bent in air */}
              <g className={isActive && !isResting ? "animate-pulse" : ""}>
                <line x1="55" y1="78" x2="68" y2="52" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
                <line x1="68" y1="52" x2="82" y2="60" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
              </g>
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              🍫 Contract Abs • Elbow to Knee
            </div>
          </div>
        );

      case 'tricep_dips':
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <line x1="10" y1="88" x2="90" y2="88" stroke="#333333" strokeWidth="3" strokeLinecap="round" />
              {/* Chair/Ledge */}
              <rect x="20" y="50" width="22" height="38" fill="#222222" stroke="#444444" strokeWidth="1.5" rx="2" />
              {/* Figure */}
              <circle cx="48" cy="32" r="7" fill="#D7FF00" />
              <line x1="48" y1="39" x2="48" y2="68" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              {/* Arms on chair */}
              <line x1="48" y1="45" x2="38" y2="45" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
              <line x1="38" y1="45" x2="38" y2="50" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
              {/* Legs extended */}
              <line x1="48" y1="68" x2="72" y2="88" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              🪑 Home Chair / Bed Ledge Dips
            </div>
          </div>
        );

      default:
        return (
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <circle cx="50" cy="25" r="9" fill="#D7FF00" />
              <line x1="50" y1="34" x2="50" y2="68" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="50" y1="42" x2="25" y2="28" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
              <line x1="50" y1="42" x2="75" y2="28" stroke="#D7FF00" strokeWidth="4" strokeLinecap="round" />
              <line x1="50" y1="68" x2="32" y2="92" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="50" y1="68" x2="68" y2="92" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
            </svg>
            <div className="absolute bottom-1 bg-black/70 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#D7FF00] border border-[#D7FF00]/30">
              ⚡ No Equipment (Bodyweight Calisthenics)
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-black/60 border border-white/10 rounded-3xl p-5 relative overflow-hidden shadow-inner">
      {/* Top Bar with Mode Toggle & Equipment Badge */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D7FF00]/10 border border-[#D7FF00]/30 text-[#D7FF00] text-[11px] font-bold uppercase tracking-wider">
          <Zap className="w-3.5 h-3.5" />
          <span>{step.equipment || '100% No Equipment (Bodyweight)'}</span>
        </div>

        <div className="flex items-center bg-white/5 rounded-full p-0.5 border border-white/10">
          <button
            onClick={() => setViewMode('animation')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              viewMode === 'animation'
                ? 'bg-[#D7FF00] text-black shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            {language === 'am' ? '🎥 እንቅስቃሴ' : 'Live Motion'}
          </button>
          <button
            onClick={() => setViewMode('form')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              viewMode === 'form'
                ? 'bg-[#D7FF00] text-black shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            {language === 'am' ? '📐 አቋቋም (Form)' : 'Form Guide'}
          </button>
        </div>
      </div>

      {/* Main Motion Canvas / Form View */}
      {viewMode === 'animation' ? (
        <div className="py-2 flex flex-col items-center justify-center">
          {renderMovementAnimation()}

          <div className="mt-3 flex items-center justify-between w-full text-xs text-white/50 px-2 pt-2 border-t border-white/5 font-mono">
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-[#D7FF00]" />
              <span>Tempo: {step.tempo || '2s Eccentric • 1s Hold'}</span>
            </span>
            <span className="text-[#D7FF00] font-bold">
              {isActive && !isResting ? '🟢 Active Movement' : isResting ? '🟡 Rest Interval' : '⚪ Ready'}
            </span>
          </div>
        </div>
      ) : (
        /* Form Checkpoints View */
        <div className="space-y-3 py-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#D7FF00] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>{language === 'am' ? 'ትክክለኛ የሰውነት አቋቋም ነጥቦች (Form Alignment):' : 'Key Form & Posture Cues:'}</span>
          </div>

          <div className="space-y-2">
            {(step.formCheckpoints?.[language] || [
              language === 'am' ? 'ጀርባዎን ሁልጊዜ ቀጥ ያድርጉ፤ አያጉብጡ።' : 'Keep your spine neutral and core tightly engaged.',
              language === 'am' ? 'አተነፋፈስዎን በሪትም ይጠብቁ (ወደ ታች ሲወርዱ ይተንፍሱ፣ ወደ ላይ ሲገፉ ያስወጡ)።' : 'Breathe smoothly (inhale on the way down, exhale on exertion).',
              language === 'am' ? 'ጉልበትዎን ከእግር ጣቶችዎ በላይ እንዳያልፍ ያድርጉ።' : 'Keep joints aligned; never lock your knees forcefully.'
            ]).map((cue, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-white/80"
              >
                <span className="w-4 h-4 rounded-full bg-[#D7FF00]/20 text-[#D7FF00] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{cue}</span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p>
              {language === 'am'
                ? 'ምንም አይነት የጂም እቃ አያስፈልግም! ክብደትዎን ብቻ በመጠቀም ከፍተኛ ጡንቻ መገንባት ይቻላል።'
                : 'Zero gym equipment required! Calisthenics uses pure gravity and body resistance for lean muscle mass.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
