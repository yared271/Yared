import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  SkipBack,
  Send,
  Flame,
  Clock,
  CheckCircle2,
  Volume2,
  VolumeX,
  Sparkles,
  ChevronRight,
  Shield,
  Activity,
  Heart,
  Award,
  Zap
} from 'lucide-react';
import { WorkoutRoutine, ExerciseStep, Language } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { ExerciseMotionVisualizer } from './ExerciseMotionVisualizer';

interface FullBodyWorkoutPlayerProps {
  routine: WorkoutRoutine;
  language: Language;
  onSendRoutineTelegram: (routineId: string) => Promise<void>;
  onSendStepTelegram: (routineId: string, stepNumber: number) => Promise<void>;
  onSelectRoutine: (routineId: string) => void;
  allRoutines: WorkoutRoutine[];
}

export const FullBodyWorkoutPlayer: React.FC<FullBodyWorkoutPlayerProps> = ({
  routine,
  language,
  onSendRoutineTelegram,
  onSendStepTelegram,
  onSelectRoutine,
  allRoutines,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [isActive, setIsActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isSendingStep, setIsSendingStep] = useState(false);
  const [stepSentSuccess, setStepSentSuccess] = useState(false);
  const [workoutFinished, setWorkoutFinished] = useState(false);

  const currentStep: ExerciseStep = routine.steps[currentStepIndex] || routine.steps[0];
  const totalSteps = routine.steps.length;

  // Initialize timer on step change
  useEffect(() => {
    if (isResting) {
      setSecondsLeft(currentStep.restSeconds || 20);
    } else {
      setSecondsLeft(currentStep.durationSeconds || 45);
    }
  }, [currentStepIndex, isResting, routine]);

  // Main countdown timer interval
  useEffect(() => {
    let interval: any = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 4 && prev > 1 && soundEnabled) {
            soundEffects.playBeep(450, 0.1);
          } else if (prev === 1 && soundEnabled) {
            soundEffects.playBeep(800, 0.3);
          }
          return prev - 1;
        });
      }, 1000);
    } else if (isActive && secondsLeft === 0) {
      if (!isResting && currentStep.restSeconds > 0) {
        // Mark step completed
        setCompletedSteps((prev) => Array.from(new Set([...prev, currentStep.stepNumber])));
        setIsResting(true);
        if (soundEnabled) soundEffects.playBeep(550, 0.2);
      } else {
        // Move to next step or finish
        if (currentStepIndex + 1 < totalSteps) {
          setIsResting(false);
          setCurrentStepIndex((prev) => prev + 1);
          if (soundEnabled) soundEffects.playStartChime();
        } else {
          // Finished routine
          setCompletedSteps((prev) => Array.from(new Set([...prev, currentStep.stepNumber])));
          setIsActive(false);
          setWorkoutFinished(true);
          if (soundEnabled) soundEffects.playVictory();
        }
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, secondsLeft, isResting, currentStepIndex, totalSteps, soundEnabled, currentStep]);

  const toggleTimer = () => {
    if (!isActive && secondsLeft === 0) {
      setSecondsLeft(currentStep.durationSeconds || 45);
    }
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setIsResting(false);
    setSecondsLeft(currentStep.durationSeconds || 45);
  };

  const handleNextStep = () => {
    setCompletedSteps((prev) => Array.from(new Set([...prev, currentStep.stepNumber])));
    if (currentStepIndex + 1 < totalSteps) {
      setIsResting(false);
      setCurrentStepIndex((prev) => prev + 1);
      setIsActive(false);
    } else {
      setWorkoutFinished(true);
      setIsActive(false);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setIsResting(false);
      setCurrentStepIndex((prev) => prev - 1);
      setIsActive(false);
    }
  };

  const handleSendStepToTelegram = async () => {
    setIsSendingStep(true);
    setStepSentSuccess(false);
    try {
      await onSendStepTelegram(routine.id, currentStep.stepNumber);
      setStepSentSuccess(true);
      setTimeout(() => setStepSentSuccess(false), 3500);
    } finally {
      setIsSendingStep(false);
    }
  };

  const currentTotalDuration = isResting
    ? currentStep.restSeconds || 20
    : currentStep.durationSeconds || 45;
  const progressPercent = Math.max(0, Math.min(100, ((currentTotalDuration - secondsLeft) / currentTotalDuration) * 100));

  // Burned calories so far
  const totalBurned = completedSteps.reduce((acc, stepNum) => {
    const s = routine.steps.find((item) => item.stepNumber === stepNum);
    return acc + (s ? s.caloriesBurn : 25);
  }, 0);

  return (
    <div id="full-body-player-container" className="space-y-6">
      {/* Top Banner / Workout Selector */}
      <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#D7FF00]/10 blur-[60px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D7FF00]/10 text-[#D7FF00] border border-[#D7FF00]/30 tracking-wider uppercase">
                {routine.badge}
              </span>
              <span className="text-xs text-white/40 font-mono font-medium">
                Telegram: <code className="text-[#D7FF00] font-semibold">{routine.telegramCommand}</code>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white tracking-tight">
              {routine.title[language].split('(')[0]}
              {routine.title[language].includes('(') && (
                <span className="font-bold italic text-[#D7FF00]">
                  ({routine.title[language].split('(')[1]}
                </span>
              )}
            </h1>
            <p className="text-sm text-white/60 mt-2 max-w-2xl leading-relaxed">
              {routine.description[language]}
            </p>
          </div>

          {/* Quick stats chips & Telegram button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white/5 rounded-2xl border border-white/5 text-xs font-semibold text-white/90">
              <Clock className="w-4 h-4 text-[#D7FF00]" />
              <span>{routine.totalDurationMinutes} Min</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white/5 rounded-2xl border border-white/5 text-xs font-semibold text-white/90">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>~{routine.estimatedCalories} Kcal</span>
            </div>
            <button
              id="send-entire-routine-telegram-btn"
              onClick={() => onSendRoutineTelegram(routine.id)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#D7FF00] hover:bg-[#c4eb00] text-black uppercase tracking-wider shadow-[0_0_15px_rgba(215,255,0,0.25)] active:scale-95 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{language === 'am' ? 'ሙሉውን ለቴሌግራም ላክ' : 'Push to Bot'}</span>
            </button>
          </div>
        </div>

        {/* Workout Category Selector Pills */}
        <div className="flex items-center gap-2 mt-6 pt-5 border-t border-white/5 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs text-white/40 uppercase tracking-widest font-bold whitespace-nowrap mr-1">
            {language === 'am' ? 'ስፖርት ቀይር:' : 'Routines:'}
          </span>
          {allRoutines.map((r) => (
            <button
              key={r.id}
              onClick={() => {
                onSelectRoutine(r.id);
                setCurrentStepIndex(0);
                setIsActive(false);
                setIsResting(false);
                setWorkoutFinished(false);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                r.id === routine.id
                  ? 'bg-[#D7FF00] text-black shadow-[0_0_12px_rgba(215,255,0,0.3)]'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {r.title[language].split('(')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Workout Arena */}
      {!workoutFinished ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Timer & Main Step Player */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-center">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D7FF00]/5 blur-[60px] pointer-events-none" />

              {/* Rest Mode Indicator Banner */}
              {isResting && (
                <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider animate-pulse">
                  <Activity className="w-4 h-4" />
                  <span>{language === 'am' ? 'የእረፍት ጊዜ! ውሃ ይጠጡ' : 'REST INTERVAL • Breathe & Recover'}</span>
                </div>
              )}

              {/* Step indicator */}
              <div className="flex items-center justify-between text-xs text-white/40 uppercase tracking-widest font-bold mb-4">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-white/80 font-mono">
                  {language === 'am'
                    ? `ደረጃ ${currentStep.stepNumber} / ${totalSteps}`
                    : `Step ${currentStep.stepNumber} of ${totalSteps}`}
                </span>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="flex items-center gap-1.5 text-white/60 hover:text-[#D7FF00] transition-colors lowercase"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4 text-[#D7FF00]" /> : <VolumeX className="w-4 h-4" />}
                  <span>{soundEnabled ? 'sound on' : 'muted'}</span>
                </button>
              </div>

              {/* Step Title */}
              <h2 className="text-2xl sm:text-3xl font-light text-white mb-3">
                {isResting ? (
                  <>
                    <span className="text-white/50 text-base block mb-1">
                      {language === 'am' ? 'ቀጣይ እንቅስቃሴ:' : 'Next up:'}
                    </span>
                    <span className="font-bold italic text-white">
                      {routine.steps[currentStepIndex + 1]?.title[language] || 'Finishing Routine'}
                    </span>
                  </>
                ) : (
                  <span className="font-bold italic text-white">
                    {currentStep.title[language]}
                  </span>
                )}
              </h2>

              {/* Target muscles badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                {currentStep.targetMuscles.map((muscle) => (
                  <span
                    key={muscle}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-white/80 border border-white/5"
                  >
                    🎯 {muscle}
                  </span>
                ))}
                {currentStep.reps && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#D7FF00]/10 text-[#D7FF00] border border-[#D7FF00]/20 font-mono">
                    ⚡ {currentStep.reps}
                  </span>
                )}
              </div>

              {/* Live Calisthenics Motion Visualizer / Home Workout Posture Model */}
              <div className="mb-6 text-left">
                <ExerciseMotionVisualizer
                  step={currentStep}
                  language={language}
                  isActive={isActive}
                  isResting={isResting}
                />
              </div>

              {/* Big Animated Circular Countdown Timer */}
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 mx-auto my-6 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background Track */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    className="text-white/5"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  {/* Progress Indicator */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    className={`transition-all duration-300 ${
                      isResting ? 'text-amber-400' : 'text-[#D7FF00]'
                    }`}
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray={264}
                    strokeDashoffset={264 - (264 * progressPercent) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                {/* Inner Timer Display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-black italic text-5xl sm:text-6xl tracking-tighter text-white">
                    {secondsLeft}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-bold mt-1">
                    {isResting
                      ? language === 'am'
                        ? 'እረፍት'
                        : 'Rest Secs'
                      : language === 'am'
                      ? 'ሰከንድ'
                      : 'Seconds'}
                  </span>
                </div>
              </div>

              {/* Player Controls */}
              <div className="flex items-center justify-center gap-3 sm:gap-4 mt-6">
                <button
                  id="player-prev-step-btn"
                  onClick={handlePrevStep}
                  disabled={currentStepIndex === 0}
                  className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed border border-white/5 transition-all active:scale-95"
                  title="Previous Step"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button
                  id="player-play-pause-btn"
                  onClick={toggleTimer}
                  className={`flex items-center justify-center w-16 h-16 rounded-full font-black text-black shadow-xl transition-all active:scale-95 ${
                    isActive
                      ? 'bg-amber-400 hover:bg-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.35)]'
                      : 'bg-[#D7FF00] hover:bg-[#c4eb00] shadow-[0_0_25px_rgba(215,255,0,0.35)]'
                  }`}
                  title={isActive ? 'Pause' : 'Start'}
                >
                  {isActive ? <Pause className="w-7 h-7 fill-black" /> : <Play className="w-7 h-7 fill-black ml-1" />}
                </button>

                <button
                  id="player-reset-step-btn"
                  onClick={handleReset}
                  className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5 transition-all active:scale-95"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>

                <button
                  id="player-skip-step-btn"
                  onClick={handleNextStep}
                  className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5 transition-all active:scale-95"
                  title="Next Step"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              {/* Push this exact step to Telegram button */}
              <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-left text-xs text-white/40 font-mono">
                  <span>Chat ID: </span>
                  <span className="text-[#D7FF00] font-bold">6689699811</span>
                </div>
                <button
                  id="send-current-step-telegram-btn"
                  onClick={handleSendStepToTelegram}
                  disabled={isSendingStep}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${
                    stepSentSuccess
                      ? 'bg-[#D7FF00] text-black shadow-[0_0_12px_rgba(215,255,0,0.3)]'
                      : 'bg-white/5 hover:bg-white/10 text-[#D7FF00] border border-[#D7FF00]/30'
                  }`}
                >
                  {stepSentSuccess ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-black" />
                      <span>{language === 'am' ? 'ተልኳል! ✅' : 'Sent to Bot! ✅'}</span>
                    </>
                  ) : (
                    <>
                      <Send className={`w-3.5 h-3.5 ${isSendingStep ? 'animate-spin' : ''}`} />
                      <span>
                        {language === 'am'
                          ? `ደረጃ ${currentStep.stepNumber} ለቴሌግራም ላክ`
                          : `Push Step ${currentStep.stepNumber} to Bot`}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Step Instructions & Routine Progress */}
          <div className="lg:col-span-5 space-y-6">
            {/* Step Instructions Card */}
            <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-white/5">
                <Shield className="w-5 h-5 text-[#D7FF00]" />
                <h3 className="font-bold text-white text-base">
                  {language === 'am' ? 'የደረጃው ትክክለኛ አሰራር መመሪያ' : 'Step Instructions'}
                </h3>
              </div>

              <ol className="space-y-3">
                {currentStep.instructions[language].map((instruction, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-black text-[#D7FF00] border border-white/10 font-mono text-xs font-bold flex items-center justify-center mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{instruction}</span>
                  </li>
                ))}
              </ol>

              {/* Trainer Pro Tip */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-white/80">
                <div className="flex items-center gap-1.5 font-bold text-[#D7FF00] mb-1 uppercase tracking-wider text-[11px]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D7FF00]" />
                  <span>{language === 'am' ? 'የአሰልጣኝ ምክር (Pro Tip)' : 'Trainer Pro Tip'}</span>
                </div>
                <p className="leading-relaxed">{currentStep.tips[language]}</p>
              </div>
            </div>

            {/* Steps Progress List */}
            <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <h3 className="font-bold text-white text-sm uppercase tracking-wider">
                  {language === 'am' ? 'የሙሉ ስፖርት ደረጃዎች' : 'Routine Sequence'}
                </h3>
                <span className="text-xs font-mono font-bold text-[#D7FF00]">
                  {completedSteps.length}/{totalSteps} Done
                </span>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {routine.steps.map((step, idx) => {
                  const isCurrent = idx === currentStepIndex;
                  const isDone = completedSteps.includes(step.stepNumber);

                  return (
                    <div
                      key={step.stepNumber}
                      onClick={() => {
                        setCurrentStepIndex(idx);
                        setIsResting(false);
                        setIsActive(false);
                      }}
                      className={`flex items-center justify-between p-3.5 rounded-2xl cursor-pointer text-xs transition-all border ${
                        isCurrent
                          ? 'bg-white/10 border-[#D7FF00] text-white font-bold shadow-[0_0_12px_rgba(215,255,0,0.15)]'
                          : isDone
                          ? 'bg-white/5 border-white/5 text-white/40 line-through'
                          : 'bg-white/5 border-white/5 text-white/70 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                            isCurrent
                              ? 'bg-[#D7FF00] text-black'
                              : isDone
                              ? 'bg-black text-[#D7FF00]'
                              : 'bg-black text-white/40'
                          }`}
                        >
                          {step.stepNumber < 10 ? `0${step.stepNumber}` : step.stepNumber}
                        </div>
                        <span className="truncate">{step.title[language]}</span>
                      </div>
                      <span className="text-[11px] text-white/40 shrink-0 ml-2 font-mono">
                        {step.durationSeconds ? `${step.durationSeconds}s` : step.reps}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Victory Screen */
        <div className="bg-[#111111] border border-[#D7FF00]/40 rounded-3xl p-8 sm:p-12 text-center shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D7FF00]/10 blur-[80px] pointer-events-none" />

          <div className="w-20 h-20 mx-auto rounded-full bg-[#D7FF00] flex items-center justify-center text-black font-black text-3xl shadow-[0_0_30px_rgba(215,255,0,0.4)]">
            🏆
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-light text-white">
              {language === 'am' ? '🎉 እንኳን ደስ አለዎት!' : '🎉 Session Complete!'}
            </h2>
            <p className="text-xl font-bold italic text-[#D7FF00]">
              {language === 'am' ? 'ስፖርቱን በተሳካ ሁኔታ አጠናቀዋል!' : 'Workout Crushed with 100% Excellence!'}
            </p>
            <p className="text-white/60 text-sm max-w-lg mx-auto mt-2 leading-relaxed">
              {language === 'am'
                ? `ዛሬ ሁሉንም ${totalSteps} ደረጃዎች ሰርተው ወደ ${routine.estimatedCalories} ካሎሪ አቃጥለዋል! በየቀኑ መስራትዎን ይቀጥሉ።`
                : `You crushed all ${totalSteps} steps and burned approximately ~${routine.estimatedCalories} calories! Keep this daily momentum going.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setWorkoutFinished(false);
                setCurrentStepIndex(0);
                setCompletedSteps([]);
                setIsActive(true);
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/10 active:scale-95 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{language === 'am' ? 'እንደገና ጀምር' : 'Repeat Workout'}</span>
            </button>

            <button
              onClick={() => onSendRoutineTelegram(routine.id)}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#D7FF00] hover:bg-[#c4eb00] text-black font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(215,255,0,0.3)] active:scale-95 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{language === 'am' ? 'ውጤቴን ለቴሌግራም ላክ' : 'Log on Telegram'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
