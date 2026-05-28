import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, Minus, Play, Pause, RotateCcw, GlassWater, Dumbbell, 
  Flame, Activity, Gauge, ShieldCheck, Heart, Sparkles, Clock, AlertTriangle
} from 'lucide-react';
import { EvolutionCategory, UserStats } from '../types';

interface CalibrationHubProps {
  category: EvolutionCategory;
}

export default function CalibrationHub({ category }: CalibrationHubProps) {
  // Stat inputs
  const [weight, setWeight] = useState<number>(82); // in kg
  const [isMetric, setIsMetric] = useState<boolean>(true);
  const [height, setHeight] = useState<number>(178); // in cm
  const [activity, setActivity] = useState<'sedentary' | 'lightly_active' | 'moderately_active' | 'intense'>('moderately_active');
  const [intensity, setIntensity] = useState<'low' | 'medium' | 'high'>('medium');

  // Hydration state
  const [waterLogged, setWaterLogged] = useState<number>(0);

  // Rest Timer State (Muscle)
  const [restTime, setRestTime] = useState<number>(60);
  const [isRestRunning, setIsRestRunning] = useState<boolean>(false);
  const restMax = 60;

  // HIIT Timer State (Weight)
  const [hiitPhase, setHiitPhase] = useState<'WORK' | 'REST'>('WORK');
  const [hiitTime, setHiitTime] = useState<number>(30);
  const [isHiitRunning, setIsHiitRunning] = useState<boolean>(false);
  const [hiitCycle, setHiitCycle] = useState<number>(1);
  const hiitWorkDuration = 30;
  const hiitRestDuration = 15;

  // Pace Strain State (Endurance)
  const [aerobicPace, setAerobicPace] = useState<number>(5.5); // min/km

  // Timer intervals
  const restIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const hiitIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Convert weight for display
  const displayWeight = isMetric ? weight : Math.round(weight * 2.20462);

  // Reset trackers on category changes
  useEffect(() => {
    setWaterLogged(0);
    setIsRestRunning(false);
    setRestTime(60);
    setIsHiitRunning(false);
    setHiitPhase('WORK');
    setHiitTime(30);
    setHiitCycle(1);
  }, [category]);

  // REST TIMER Tick Effect
  useEffect(() => {
    if (isRestRunning) {
      restIntervalRef.current = setInterval(() => {
        setRestTime((prev) => {
          if (prev <= 1) {
            setIsRestRunning(false);
            // Flash a dynamic signal
            return 60;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (restIntervalRef.current) clearInterval(restIntervalRef.current);
    }
    return () => {
      if (restIntervalRef.current) clearInterval(restIntervalRef.current);
    };
  }, [isRestRunning]);

  // HIIT TIMER Tick Effect
  useEffect(() => {
    if (isHiitRunning) {
      hiitIntervalRef.current = setInterval(() => {
        setHiitTime((prev) => {
          if (prev <= 1) {
            if (hiitPhase === 'WORK') {
              setHiitPhase('REST');
              return hiitRestDuration;
            } else {
              setHiitPhase('WORK');
              setHiitCycle((c) => c + 1);
              return hiitWorkDuration;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (hiitIntervalRef.current) clearInterval(hiitIntervalRef.current);
    }
    return () => {
      if (hiitIntervalRef.current) clearInterval(hiitIntervalRef.current);
    };
  }, [isHiitRunning, hiitPhase]);

  // Mifflin-St Jeor Equations
  const bmr = 10 * weight + 6.25 * height - 5 * 28 + 5; // Assumes 28 yr old standard athlete

  const activityMultiplier = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    intense: 1.725
  }[activity];

  const tdee = bmr * activityMultiplier;

  // Calorie & Macro distribution based on chosen Evolution Category
  let targetCalories = Math.round(tdee);
  let proteinGrams = 0;
  let fatGrams = 0;
  let carbGrams = 0;

  if (category === 'muscle') {
    targetCalories = Math.round(tdee + 500); // Hypertrophy surplus
    proteinGrams = Math.round(weight * 2.4); // 2.4g/kg
    fatGrams = Math.round((targetCalories * 0.22) / 9); // 22% fats
    carbGrams = Math.round((targetCalories - (proteinGrams * 4) - (fatGrams * 9)) / 4);
  } else if (category === 'weight') {
    targetCalories = Math.round(tdee - 500); // Safe deficit
    proteinGrams = Math.round(weight * 2.2); // Maintain LBM
    fatGrams = Math.round((targetCalories * 0.35) / 9); // Higher healthy fats for keto-adapt
    carbGrams = Math.max(20, Math.round((targetCalories - (proteinGrams * 4) - (fatGrams * 9)) / 4));
  } else {
    // Peak Endurance
    targetCalories = Math.round(tdee + 250); // Small surplus for continuous load
    proteinGrams = Math.round(weight * 1.8); // Aerobic base protein
    fatGrams = Math.round((targetCalories * 0.20) / 9); // Low fat, high carb loading
    carbGrams = Math.round((targetCalories - (proteinGrams * 4) - (fatGrams * 9)) / 4);
  }

  // Active hydration target: base (weight in kg * 0.035L) + training intensity adjustments
  const baseHydrationGoal = Number((weight * 0.035).toFixed(1));
  const activeHydrationGoal = baseHydrationGoal + (intensity === 'high' ? 1.0 : intensity === 'medium' ? 0.6 : 0.2);

  // Format Pace display (e.g. 5.5 min/km -> 5:30 min/km)
  const formatPace = (paceVal: number) => {
    const mins = Math.floor(paceVal);
    const secs = Math.round((paceVal - mins) * 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Convert Pace back to speed in km/h
  const kmhSpeed = Number((60 / aerobicPace).toFixed(1));

  // Determine heart rate strain zone predictions based on pace helper
  const getStrainZone = (paceVal: number) => {
    if (paceVal < 4.5) return { name: 'VO2 Max Threshold (Zone 5)', color: 'text-[#ff525f]', maxHR: '90-100%' };
    if (paceVal < 5.5) return { name: 'Lactate Threshold (Zone 4)', color: 'text-amber-400', maxHR: '80-90%' };
    if (paceVal < 6.5) return { name: 'Aerobic Pace (Zone 3)', color: 'text-sky-300', maxHR: '70-80%' };
    return { name: 'Active Recovery (Zone 2)', color: 'text-[#c3f400]', maxHR: '60-70%' };
  };

  const currentStrain = getStrainZone(aerobicPace);

  return (
    <div className="rounded-2xl border border-white/10 bg-surface-container/40 p-4 sm:p-6 md:p-8 space-y-8 font-sans" id="calibration-hub-panel">
      {/* Dynamic Header Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#c3f400] uppercase mb-1">
            <Sparkles className="h-4 w-4" /> BIOMETRIC CALIBRATION ALGORITHMS ACTIVE
          </div>
          <h3 className="font-archivo text-2xl font-black uppercase tracking-tight text-white italic">
            Calibrated Core Matrix
          </h3>
          <p className="text-xs text-on-surface-variant font-medium mt-1">
            Custom calculated metabolic rate matching path: <span className="text-white font-bold uppercase">{category === 'muscle' ? 'STRENGTH EXPLOSION' : category === 'weight' ? 'METABOLIC ACCELERATION' : 'AEROBIC HEADROOM'}</span>
          </p>
        </div>
        
        {/* Toggle metric/imperial unit */}
        <div className="flex bg-neutral-950/80 rounded-lg p-1 border border-white/10 shrink-0 self-start sm:self-center">
          <button
            onClick={() => setIsMetric(true)}
            className={`px-3 py-1 text-xs font-mono font-bold rounded-md transition-colors ${isMetric ? 'bg-[#c3f400] text-black' : 'text-zinc-500 hover:text-white'}`}
          >
            KG
          </button>
          <button
            onClick={() => setIsMetric(false)}
            className={`px-3 py-1 text-xs font-mono font-bold rounded-md transition-colors ${!isMetric ? 'bg-[#c3f400] text-black' : 'text-zinc-500 hover:text-white'}`}
          >
            LBS
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Input sliders to configure stats */}
        <div className="lg:col-span-5 space-y-6">
          <h4 className="font-archivo text-xs font-bold uppercase tracking-widest text-[#c3f400] mb-4">
            01. STATS PARAMETERS
          </h4>

          {/* Body Weight Slider */}
          <div className="space-y-2 bg-neutral-950/40 p-4 rounded-xl border border-white/5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-zinc-440 flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5" /> Weight</span>
              <span className="text-white font-bold">{displayWeight} {isMetric ? 'kg' : 'lbs'}</span>
            </div>
            <input
              type="range"
              min={isMetric ? 45 : 100}
              max={isMetric ? 140 : 310}
              value={displayWeight}
              onChange={(e) => {
                const val = Number(e.target.value);
                setWeight(isMetric ? val : Math.round(val / 2.20462));
              }}
              className="w-full accent-[#c3f400] bg-zinc-850 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-600 font-mono">
              <span>{isMetric ? '45 kg' : '100 lbs'}</span>
              <span>{isMetric ? '140 kg' : '310 lbs'}</span>
            </div>
          </div>

          {/* Height Slider */}
          <div className="space-y-2 bg-neutral-950/40 p-4 rounded-xl border border-white/5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-zinc-440">📏 Tall Height</span>
              <span className="text-white font-bold">{height} cm</span>
            </div>
            <input
              type="range"
              min="140"
              max="215"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full accent-[#c3f400] bg-zinc-850 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-600 font-mono">
              <span>140 cm</span>
              <span>215 cm</span>
            </div>
          </div>

          {/* Activity Rate Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-mono text-zinc-400 uppercase font-medium">
              🏃 Daily General Activity Factor
            </label>
            <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
              {(['sedentary', 'lightly_active', 'moderately_active', 'intense'] as const).map((lvl) => {
                const labels = {
                  sedentary: 'Sedentary',
                  lightly_active: 'Light Active',
                  moderately_active: 'Moderately Active',
                  intense: 'Intense Performance'
                };
                return (
                  <button
                    key={lvl}
                    onClick={() => setActivity(lvl)}
                    className={`rounded-lg py-2.5 font-bold border transition-all ${
                      activity === lvl
                        ? 'border-[#c3f400] bg-[#c3f400]/5 text-white shadow-[0_0_12px_rgba(195,244,0,0.06)]'
                        : 'border-white/5 bg-neutral-950/40 text-zinc-400 hover:border-white/10'
                    }`}
                  >
                    {labels[lvl]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weekly Training Intensity */}
          <div className="space-y-2">
            <label className="block text-xs font-mono text-zinc-400 uppercase font-medium">
              ⚡ Targeted Session load volume
            </label>
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
              {(['low', 'medium', 'high'] as const).map((inst) => {
                const labels = {
                  low: 'Maintenance',
                  medium: 'Optimal Intensity',
                  high: 'Extreme Blast'
                };
                return (
                  <button
                    key={inst}
                    onClick={() => setIntensity(inst)}
                    className={`rounded-lg py-2.5 font-bold border transition-all ${
                      intensity === inst
                        ? 'border-[#c3f400] bg-[#c3f400]/5 text-white'
                        : 'border-white/5 bg-neutral-950/40 text-zinc-400 hover:border-white/10'
                    }`}
                  >
                    {labels[inst]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Output calculations and direct interactive timers */}
        <div className="lg:col-span-7 space-y-6">
          <h4 className="font-archivo text-xs font-bold uppercase tracking-widest text-[#c3f400] mb-4">
            02. ATHLETIC METRIC OUTCOMES
          </h4>

          {/* Real-time macro-nutrient target outputs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Calories tile */}
            <div className="rounded-xl border border-white/15 bg-neutral-950/50 p-4 text-center">
              <span className="text-[10px] font-mono text-zinc-400 uppercase">Daily Calorie Target</span>
              <div className="font-archivo text-2xl font-black text-[#c3f400] italic mt-1.5">{targetCalories}</div>
              <span className="text-[10px] text-zinc-500 font-mono">kcal / day</span>
            </div>

            {/* Protein tile */}
            <div className="rounded-xl border border-white/5 bg-neutral-950/50 p-4 text-center">
              <span className="text-[10px] font-mono text-zinc-400 uppercase">Protein Load</span>
              <div className="font-archivo text-2xl font-black text-white italic mt-1.5">{proteinGrams}g</div>
              <span className="text-[10px] text-zinc-500 font-mono">{Math.round(proteinGrams * 4)} kcal ({Math.round(((proteinGrams * 4) / targetCalories) * 100)}%)</span>
            </div>

            {/* Fats tile */}
            <div className="rounded-xl border border-white/5 bg-neutral-950/50 p-4 text-center">
              <span className="text-[10px] font-mono text-zinc-400 uppercase">Fat Safety Limit</span>
              <div className="font-archivo text-2xl font-black text-[#ff525f] italic mt-1.5">{fatGrams}g</div>
              <span className="text-[10px] text-zinc-500 font-mono">{Math.round(fatGrams * 9)} kcal ({Math.round(((fatGrams * 9) / targetCalories) * 100)}%)</span>
            </div>

            {/* Carbs tile */}
            <div className="rounded-xl border border-white/5 bg-neutral-950/50 p-4 text-center">
              <span className="text-[10px] font-mono text-zinc-400 uppercase">Carb Targets</span>
              <div className="font-archivo text-2xl font-black text-cyan-300 italic mt-1.5">{carbGrams}g</div>
              <span className="text-[10px] text-zinc-500 font-mono">{Math.round(carbGrams * 4)} kcal ({Math.round(((carbGrams * 4) / targetCalories) * 100)}%)</span>
            </div>
          </div>

          {/* Dynamic Interactive Widgets depending on selected evolution goal */}
          <div className="rounded-xl border border-white/10 bg-neutral-950/60 p-5 mt-6 space-y-6">
            
            {/* 1. BUILD MUSCLE -> Rest Timer Widget */}
            {category === 'muscle' && (
              <div className="space-y-4" id="rest-timer-box">
                <div className="flex justify-between items-center bg-neutral-900 px-3 py-2 rounded-lg border border-white/5">
                  <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                    <Dumbbell className="h-4 w-4 text-[#c3f400]" /> HYPERTROPHY REST CONTROLLER
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">Rest interval: 60s target</span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-4 bg-black/40 rounded-lg">
                  {/* Digital Clock readout */}
                  <div className="flex items-center gap-3">
                    <div className="relative flex items-center justify-center h-20 w-20 rounded-full border-2 border-white/10 bg-neutral-950/90 overflow-hidden">
                      {/* Linear progress wheel bg overlay */}
                      <div 
                        className="absolute bottom-0 left-0 right-0 bg-[#c3f400]/10 transition-all duration-1000"
                        style={{ height: `${(restTime / restMax) * 105}%` }}
                      />
                      <span className="relative font-mono text-3xl font-bold text-white z-10">
                        {restTime}s
                      </span>
                    </div>
                    <div>
                      <h5 className="font-bold text-white text-sm">Muscle Reoxygenation Phase</h5>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed max-w-xs">
                        Keep hydration active. Initiating brief resting cycles preserves power for raw hypertrophy loads.
                      </p>
                    </div>
                  </div>

                  {/* REST TIMER Controls */}
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => setIsRestRunning(!isRestRunning)}
                      className={`rounded-lg p-3 border font-mono text-xs font-bold transition-all flex items-center gap-1.5 uppercase ${
                        isRestRunning 
                          ? 'border-[#ff525f] bg-[#ff525f]/5 text-white hover:bg-[#ff525f]/15'
                          : 'border-[#c3f400] bg-[#c3f400] text-black hover:bg-[#c3f400]/80'
                      }`}
                    >
                      {isRestRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {isRestRunning ? 'Pause rest' : 'Start Rest'}
                    </button>
                    <button
                      onClick={() => {
                        setIsRestRunning(false);
                        setRestTime(60);
                      }}
                      className="rounded-lg border border-white/10 bg-white/5 p-3 text-white hover:bg-white/10 transition-all font-mono"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. LOSE WEIGHT -> HIIT Tabata Timer */}
            {category === 'weight' && (
              <div className="space-y-4" id="hiit-timer-box">
                <div className="flex justify-between items-center bg-neutral-900 px-3 py-2 rounded-lg border border-white/5">
                  <span className="text-xs font-mono font-bold text-[#ff525f] flex items-center gap-1.5">
                    <Flame className="h-4 w-4" /> METABOLIC HIIT TRACKER
                  </span>
                  <span className="rounded-full bg-neutral-950 px-2 py-0.5 text-[10px] text-zinc-440 font-mono">
                    TABATA CYCLE: #{hiitCycle}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-4 bg-black/40 rounded-lg">
                  {/* HIIT Countdown */}
                  <div className="flex items-center gap-4">
                    <div className="relative flex flex-col justify-center items-center h-20 w-24 rounded-xl border border-white/10 bg-neutral-950/90 overflow-hidden">
                      <div 
                        className={`absolute bottom-0 left-0 right-0 opacity-15 transition-all duration-1000 ${
                          hiitPhase === 'WORK' ? 'bg-[#ff525f]' : 'bg-emerald-400'
                        }`}
                        style={{ height: `${(hiitTime / (hiitPhase === 'WORK' ? hiitWorkDuration : hiitRestDuration)) * 105}%` }}
                      />
                      <span className={`relative font-mono text-3xl font-extrabold z-10 ${
                        hiitPhase === 'WORK' ? 'text-[#ff525f]' : 'text-emerald-400'
                      }`}>
                        {hiitTime}s
                      </span>
                      <span className="relative text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider z-10">
                        {hiitPhase} PHASE
                      </span>
                    </div>

                    <div>
                      <h5 className="font-bold text-white text-sm">
                        {hiitPhase === 'WORK' ? '💥 EXPLOSION SPRINT' : '🌿 DECOMPRESSION'}
                      </h5>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed max-w-xs">
                        {hiitPhase === 'WORK' 
                          ? 'Unleash extreme force! Maintain safety alignments. Push through fat oxidation thresholds.'
                          : 'Slow breathing cycle. Lower active nervous strain prior to next explosive interval.'}
                      </p>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => setIsHiitRunning(!isHiitRunning)}
                      className={`rounded-lg p-3 border font-mono text-xs font-bold transition-all flex items-center gap-1.5 uppercase ${
                        isHiitRunning 
                          ? 'border-[#ff525f] bg-[#ff525f]/5 text-white'
                          : 'border-[#c3f400] bg-[#c3f400] text-black hover:bg-[#c3f400]/80'
                      }`}
                    >
                      {isHiitRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {isHiitRunning ? 'Pause' : 'Start HIIT'}
                    </button>
                    <button
                      onClick={() => {
                        setIsHiitRunning(false);
                        setHiitPhase('WORK');
                        setHiitTime(30);
                        setHiitCycle(1);
                      }}
                      className="rounded-lg border border-white/10 bg-white/5 p-3 text-white hover:bg-white/10 transition-all font-mono"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 3. PEAK ENDURANCE -> Aerobic Pace & HR Estimator */}
            {category === 'endurance' && (
              <div className="space-y-4" id="endurance-strain-box">
                <div className="flex justify-between items-center bg-neutral-900 px-3 py-2 rounded-lg border border-white/5">
                  <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                    <Activity className="h-4 w-4 animate-pulse-slow" /> VO2 MAX AEROBIC RATE ESTIMATOR
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">Continuous stamina pace</span>
                </div>

                <div className="space-y-4 p-4 bg-black/40 rounded-lg">
                  {/* Slider and direct output of metrics */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-440 font-mono uppercase">Sustained Target Pace</span>
                      <div className="flex items-baseline gap-2">
                        <span className="font-archivo text-3xl font-black text-white italic">
                          {formatPace(aerobicPace)}
                        </span>
                        <span className="text-xs text-zinc-500 font-mono">/ km</span>
                      </div>
                    </div>

                    <div className="space-y-1 text-left sm:text-right">
                      <span className="text-[10px] text-zinc-440 font-mono uppercase">Calculated speed</span>
                      <div className="font-archivo text-xl font-bold text-white italic">
                        {kmhSpeed} <span className="text-xs text-zinc-500 font-mono">km/h</span>
                      </div>
                    </div>

                    <div className="space-y-1 text-left sm:text-right shrink-0">
                      <span className="text-[10px] text-zinc-440 font-mono uppercase">Heart Rate Impact</span>
                      <div className={`font-mono text-xs font-bold uppercase tracking-wider ${currentStrain.color}`}>
                        {currentStrain.name}
                      </div>
                    </div>
                  </div>

                  <input
                    type="range"
                    min="3.0"
                    max="8.5"
                    step="0.05"
                    value={aerobicPace}
                    onChange={(e) => setAerobicPace(Number(e.target.value))}
                    className="w-full accent-cyan-300 bg-zinc-850 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />

                  {/* Explainer note */}
                  <div className="flex items-start gap-2 text-[11px] text-zinc-500 leading-relaxed border-t border-white/5 pt-3">
                    <ShieldCheck className="h-4 w-4 text-[#c3f400] shrink-0 mt-0.5" />
                    <span>
                      Ideal pacer threshold matching your active body volume to avoid lactate accumulation. Track your cardiac strain during long-distance endurance sets.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* SHARED HYDRATION TRACKING (Crucial for all, updates based on weight sliders too!) */}
            <div className="border-t border-white/5 pt-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h5 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <GlassWater className="h-4 w-4 text-cyan-300" /> Dynamic Hydration Tracker
                  </h5>
                  <p className="text-[11px] text-on-surface-variant">
                    Computed goal: <span className="text-white font-bold">{activeHydrationGoal} L</span> based on calorie load of {targetCalories} kcal.
                  </p>
                </div>

                {/* Progress numbers */}
                <div className="font-mono text-xs text-right shrink-0">
                  <span className="text-white font-bold">{waterLogged.toFixed(2)}L</span>
                  <span className="text-zinc-500"> / {activeHydrationGoal}L</span>
                </div>
              </div>

              {/* Progress bar visual */}
              <div className="relative h-2 w-full rounded-full bg-zinc-900 border border-white/5 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-[#c3f400] transition-all duration-300"
                  style={{ width: `${Math.min(100, (waterLogged / activeHydrationGoal) * 100)}%` }}
                />
              </div>

              {/* Water logging triggers */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] text-zinc-500 font-mono">Scale log metric in 250ml cups</span>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => setWaterLogged((prev) => Math.max(0, prev - 0.25))}
                    disabled={waterLogged <= 0}
                    className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 p-2 text-zinc-400 hover:text-white transition-all disabled:opacity-30"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      setWaterLogged((prev) => prev + 0.25);
                      // Custom flash logic
                    }}
                    className="rounded-lg bg-cyan-300 text-black px-4 py-2 font-mono text-xs font-extrabold flex items-center gap-1 shadow-[0_0_15px_rgba(34,211,238,0.15)] active:scale-95 transition-all"
                  >
                    <Plus className="h-4 w-4" /> DRINK CUP
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Safety calibration note */}
      <div className="rounded-xl bg-neutral-950/40 p-4 border border-indigo-500/10 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
          Our biometrics and metabolic outputs utilize localized mathematical standards. Exercise at your active biological capabilities. Scale training volume or hydrate if dizziness, shortness of breath, or muscular cramping occurs. Consult your sports physician before implementing high-load caloric cycles.
        </p>
      </div>

    </div>
  );
}
