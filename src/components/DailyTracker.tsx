import React, { useState } from 'react';
import {
  Footprints,
  Droplet,
  Calculator,
  Flame,
  Plus,
  Minus,
  Send,
  CheckCircle2,
  TrendingUp,
  Target
} from 'lucide-react';
import { Language } from '../types';

interface DailyTrackerProps {
  language: Language;
  onSendCustomTelegram: (message: string) => Promise<void>;
}

export const DailyTracker: React.FC<DailyTrackerProps> = ({
  language,
  onSendCustomTelegram,
}) => {
  const [steps, setSteps] = useState(6500);
  const [waterGlasses, setWaterGlasses] = useState(6);
  const [weightKg, setWeightKg] = useState(70);
  const [heightCm, setHeightCm] = useState(175);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [syncedToTelegram, setSyncedToTelegram] = useState(false);

  // Calculations
  const caloriesFromSteps = Math.round(steps * 0.04);
  const distanceKm = (steps * 0.00075).toFixed(1);
  const bmi = (weightKg / ((heightCm / 100) * (heightCm / 100))).toFixed(1);

  // BMR & Daily Maintenance Calories calculation (Mifflin-St Jeor equation)
  const bmr =
    gender === 'male'
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  const maintenanceCalories = Math.round(bmr * 1.4); // Moderate activity
  const fatLossTarget = Math.round(maintenanceCalories - 450);
  const muscleGainTarget = Math.round(maintenanceCalories + 350);

  const handleSyncToTelegram = async () => {
    const msg =
      `📊 *የዕለታዊ የስፖርት እና የጤና ሪፖርት (Daily Fitness Log)* 🏋️‍♂️\n\n` +
      `👣 *የተራመዱት እርምጃ:* ${steps.toLocaleString()} እርምጃ (~${distanceKm} ኪ.ሜ)\n` +
      `🔥 *ከእርምጃ የተቃጠለ ካሎሪ:* ~${caloriesFromSteps} Kcal\n` +
      `💧 *የጠጡት ውሃ:* ${waterGlasses} ብርጭቆ (${waterGlasses * 250} ml)\n` +
      `⚖️ *የሰውነት ግዝፈት መለኪያ (BMI):* ${bmi}\n` +
      `🥗 *የቀን የካሎሪ ፍላጎት:* ~${maintenanceCalories} Kcal (ለክብደት መቀነስ: ~${fatLossTarget} Kcal)\n\n` +
      `_በየቀኑ ራስዎን ማሸነፍዎን ይቀጥሉ!_ 🚀`;

    await onSendCustomTelegram(msg);
    setSyncedToTelegram(true);
    setTimeout(() => setSyncedToTelegram(false), 3500);
  };

  return (
    <div id="daily-tracker-container" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            {language === 'am' ? 'የዕለታዊ እርምጃ፣ ውሃ እና የካሎሪ መከታተያ' : 'Daily Steps, Hydration & Calorie Calculator'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            {language === 'am'
              ? 'የዕለቱን የአካል ብቃት እንቅስቃሴ ይቆጣጠሩ እና ወደ ቴሌግራም ያስቀምጡ'
              : 'Track daily activity milestones and calculate tailored calorie targets'}
          </p>
        </div>

        <button
          onClick={handleSyncToTelegram}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95 transition-all self-start sm:self-auto"
        >
          {syncedToTelegram ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>{language === 'am' ? 'ተልኳል! ✅' : 'Synced to Telegram!'}</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>{language === 'am' ? 'ሪፖርቱን ለቴሌግራም ላክ' : 'Sync Log to Telegram'}</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Step Tracker Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                <Footprints className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">
                  {language === 'am' ? 'የዕለት እርምጃ (Steps)' : 'Daily Step Counter'}
                </h3>
                <span className="text-xs text-slate-400">Target: 10,000</span>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-400">
              {Math.round((steps / 10000) * 100)}%
            </span>
          </div>

          <div className="text-center py-2">
            <div className="font-mono text-4xl font-extrabold text-white">
              {steps.toLocaleString()}
            </div>
            <div className="text-xs text-slate-400 mt-1 flex items-center justify-center space-x-3">
              <span>📍 ~{distanceKm} km</span>
              <span>•</span>
              <span className="text-amber-400">🔥 ~{caloriesFromSteps} Kcal</span>
            </div>
          </div>

          {/* Quick Adjust Buttons */}
          <div className="flex items-center justify-center space-x-2 pt-2 border-t border-slate-800">
            <button
              onClick={() => setSteps((prev) => Math.max(0, prev - 1000))}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
            >
              -1,000
            </button>
            <button
              onClick={() => setSteps((prev) => Math.max(0, prev - 500))}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
            >
              -500
            </button>
            <button
              onClick={() => setSteps((prev) => prev + 500)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-400 transition-colors"
            >
              +500
            </button>
            <button
              onClick={() => setSteps((prev) => prev + 1000)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-400 transition-colors"
            >
              +1,000
            </button>
          </div>
        </div>

        {/* Water Hydration Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center">
                <Droplet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">
                  {language === 'am' ? 'የውሃ መጠጥ (Water)' : 'Hydration Tracker'}
                </h3>
                <span className="text-xs text-slate-400">Target: 8 Glasses</span>
              </div>
            </div>
            <span className="text-xs font-bold text-sky-400">
              {waterGlasses * 250} ml
            </span>
          </div>

          <div className="flex items-center justify-center space-x-4 py-3">
            <button
              onClick={() => setWaterGlasses((prev) => Math.max(0, prev - 1))}
              className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <div className="text-center font-mono text-3xl font-extrabold text-white">
              {waterGlasses} <span className="text-sm font-sans font-normal text-slate-400">Glasses</span>
            </div>
            <button
              onClick={() => setWaterGlasses((prev) => prev + 1)}
              className="p-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-400 text-center pt-2 border-t border-slate-800">
            {language === 'am'
              ? 'በስፖርት ወቅት ጡንቻዎች በቂ ውሃ ማግኘታቸው የጉዳት ስጋትን በ 40% ይቀንሳል።'
              : 'Proper hydration increases metabolic rate and prevents muscle fatigue.'}
          </p>
        </div>

        {/* Calorie & BMI Target Calculator */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                {language === 'am' ? 'የካሎሪ እና BMI አስሊ' : 'BMI & Calorie Target'}
              </h3>
              <span className="text-xs text-slate-400">Personalized Goal</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-slate-400 font-medium">Weight (kg):</label>
              <input
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white font-mono mt-1"
              />
            </div>
            <div>
              <label className="text-slate-400 font-medium">Height (cm):</label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white font-mono mt-1"
              />
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">BMI:</span>
              <span className="font-bold text-emerald-400">{bmi} (Normal)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Maintenance:</span>
              <span className="font-bold text-white">{maintenanceCalories} Kcal</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Fat Loss Target:</span>
              <span className="font-bold text-amber-400">{fatLossTarget} Kcal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
