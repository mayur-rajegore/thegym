/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bolt, Dumbbell, Flame, Activity, Utensils, Egg, Leaf, 
  ArrowRight, ChevronRight, Check, Sparkles, Scale, Heart, Info, Clock, Play
} from 'lucide-react';

import { EvolutionCategory, MealPlan } from './types';
import { EVOLUTION_GOALS, MEAL_PLANS } from './data';
import CalibrationHub from './components/CalibrationHub';
import MealPlanModal from './components/MealPlanModal';
import JoinModal from './components/JoinModal';

export default function App() {
  const [selectedGoal, setSelectedGoal] = useState<EvolutionCategory>('none');
  const [showCalibrator, setShowCalibrator] = useState<boolean>(false);
  const [activeMealPlanId, setActiveMealPlanId] = useState<string>('anabolic');
  const [selectedMealPlan, setSelectedMealPlan] = useState<MealPlan | null>(null);
  
  // Modals
  const [isJoinOpen, setIsJoinOpen] = useState<boolean>(false);
  
  const calibratorRef = useRef<HTMLDivElement>(null);
  const mealsRef = useRef<HTMLDivElement>(null);

  const handleGoalSelect = (goal: EvolutionCategory) => {
    setSelectedGoal(goal);
    setShowCalibrator(false); // Reset calibrator visibility to prompt CTA first
  };

  const handleDeployCalibrator = () => {
    setShowCalibrator(true);
    // Smooth scroll transition down to high performance hub
    setTimeout(() => {
      calibratorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const currentGoalData = selectedGoal !== 'none' ? EVOLUTION_GOALS[selectedGoal] : null;

  // Meal icons map
  const renderMealIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'utensils':
        return <Utensils className={className} />;
      case 'egg':
        return <Egg className={className} />;
      case 'leaf':
      case 'eco':
      default:
        return <Leaf className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-sans selection:bg-primary-fixed selection:text-on-primary-fixed overflow-x-hidden pb-12">
      
      {/* 1. Header / Top Navigation */}
      <header className="fixed top-0 w-full z-40 bg-zinc-950/80 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-6 md:px-16 h-20">
        <div 
          onClick={() => {
            setSelectedGoal('none');
            setShowCalibrator(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 cursor-pointer group"
          id="brand-logo-trigger"
        >
          <div className="flex items-center justify-center rounded-full bg-neutral-900/40 p-2 border border-white/10 group-hover:bg-[#c3f400]/10 group-hover:border-[#c3f400]/25 transition-all duration-300">
            <Bolt className="h-5 w-5 text-primary-fixed group-hover:scale-110 transition-transform" />
          </div>
          <h1 className="font-archivo text-2xl font-black italic tracking-tighter text-primary-fixed">
            GoFit
          </h1>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-10">
          <button 
            onClick={() => {
              setSelectedGoal('none');
              setShowCalibrator(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`font-mono text-xs tracking-wider transition-colors duration-200 outline-none ${
              selectedGoal === 'none' 
                ? 'text-[#c3f400] font-bold border-b border-[#c3f400] pb-1' 
                : 'text-on-surface-variant hover:text-[#c3f400]'
            }`}
          >
            HOME / DASHBOARD
          </button>
          
          <button 
            onClick={() => {
              if (selectedGoal === 'none') {
                setSelectedGoal('muscle');
              }
              setTimeout(() => {
                window.scrollTo({ top: 400, behavior: 'smooth' });
              }, 100);
            }}
            className={`font-mono text-xs tracking-wider transition-colors duration-200 outline-none ${
              selectedGoal !== 'none' 
                ? 'text-[#c3f400] font-bold border-b border-[#c3f400] pb-1' 
                : 'text-on-surface-variant hover:text-[#c3f400]'
            }`}
          >
            ACTIVE EVOLUTION
          </button>

          <button 
            onClick={() => {
              mealsRef.current?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-mono text-xs tracking-wider text-on-surface-variant hover:text-[#c3f400] transition-colors outline-none"
          >
            NUTRITION CYCLES
          </button>
        </nav>

        {/* Join Now CTA */}
        <button 
          onClick={() => setIsJoinOpen(true)}
          className="bg-primary-fixed text-on-primary-fixed px-6 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider font-bold hover:scale-95 active:scale-90 transition-transform duration-150 shadow-[0_0_15px_rgba(195,244,0,0.15)]"
          id="btn-join-top"
        >
          Join Now
        </button>
      </header>

      {/* Main Container */}
      <main className="pt-32 max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 space-y-16">
        
        {/* 2. Hero Presentation */}
        <section className="text-center md:text-left space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c3f400]/5 border border-[#c3f400]/20 text-[10px] font-mono text-[#c3f400] tracking-widest uppercase">
            <Sparkles className="h-3.5 w-3.5 animate-spin-slow" /> BIO-ALGORITHMIC ATHLETICS
          </div>
          <h2 className="font-archivo text-4xl sm:text-5xl md:text-6xl font-black uppercase italic tracking-tighter leading-none text-white">
            SELECT YOUR EVOLUTION
          </h2>
          <p className="text-on-surface-variant text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            Define your biological path. Our specialized training dynamics and target macro calibrations adjust instantly to command your athletic raw power.
          </p>
        </section>

        {/* 3. Goal Selection Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* BUILD MUSCLE (Strength) */}
          <div 
            onClick={() => handleGoalSelect('muscle')}
            className={`evolution-card relative group h-[480px] rounded-xl overflow-hidden cursor-pointer border transition-all duration-300 ${
              selectedGoal === 'muscle' 
                ? 'border-[#c3f400] scale-[1.01] shadow-[0_0_24px_rgba(195,244,0,0.2)]' 
                : 'border-white/10 opacity-70 hover:opacity-100 hover:border-white/20'
            }`}
            id="card-muscle-goal"
          >
            {/* Grayscale hover background image */}
            <img 
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-550 group-hover:scale-105 ${
                selectedGoal === 'muscle' ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'
              }`} 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAghQGR2mfUpiwhOI7amQOpl2AJPx2TyO01oBOrNPApAClPy0xxqWH5-fVmaChFkC2uTj33P7cDa3EgIvWPbZAbY9N8Spcvk4eFkyuG_2w_u1Y0W8SvuUxP3eqyrcjzqTC9jwe6KibPPM_bXyTkYTkfUArJhWJ5O3PWUWz-v7d7h5RRKp1h0XUj8ashtsSTHgUPLY9kQoBoQWT3sEoPgxiQH4JcO3UwBIBNe9aBA8LrtTa7cq42RiP8zCVRzn0rP8GzDNfWFpR36A" 
              alt="Build Muscle Bodybuilder curls"
            />
            <div className="absolute inset-0 scrim-bottom z-10" />
            
            <div className="absolute bottom-0 left-0 p-6 w-full z-20">
              <span className="font-mono text-xs font-bold text-primary-fixed mb-1 block tracking-widest">STRENGTH</span>
              <h3 className="font-archivo text-3xl font-extrabold text-white uppercase italic tracking-tight">Build Muscle</h3>
              <p className="text-on-surface-variant font-sans text-xs mt-2 line-clamp-2 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-normal">
                Hypertrophy-focused training systems designed for raw power, skeletal load strength, and density.
              </p>
            </div>
            
            {/* Indicator icon */}
            <div className="absolute top-4 right-4 bg-black/60 rounded-full p-2 border border-white/5 opacity-0 group-hover:opacity-100 transition-all">
              <Dumbbell className="text-primary-fixed h-5 w-5" />
            </div>
          </div>

          {/* LOSE WEIGHT (Burn) */}
          <div 
            onClick={() => handleGoalSelect('weight')}
            className={`evolution-card relative group h-[480px] rounded-xl overflow-hidden cursor-pointer border transition-all duration-300 ${
              selectedGoal === 'weight' 
                ? 'border-[#ff525f] scale-[1.01] shadow-[0_0_24px_rgba(255,82,95,0.2)]' 
                : 'border-white/10 opacity-70 hover:opacity-100 hover:border-white/20'
            }`}
            id="card-weight-goal"
          >
            <img 
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-550 group-hover:scale-105 ${
                selectedGoal === 'weight' ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'
              }`} 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiFvvNcCIZzoMrJJ3VgjIC0x8yIXj0IdVZoDFi93CxFsmNlQnfzoFVbiuaIf22bN8LUAyOVCZSp3VbYDqR8BCwMzayuKw6XZFsVhd4qK8IKttW1R3BgdypfK47GJn5_T-JjxZWPUotwD52deI3FyDOMuefLGsNt5uPY24WnDv0mZFDn7-NgywZzPhRPGB5b6LspNZULOe_QsOLh0kE1gQ-YV-udCVEjMJMFDgRRbmsXIcOZV-Ky0Ya8yJsbOwapi4WAZvIXR_agA" 
              alt="Lose Weight Athlete run"
            />
            <div className="absolute inset-0 scrim-bottom z-10" />
            
            <div className="absolute bottom-0 left-0 p-6 w-full z-20">
              <span className="font-mono text-xs font-bold text-secondary-container mb-1 block tracking-widest">BURN</span>
              <h3 className="font-archivo text-3xl font-extrabold text-white uppercase italic tracking-tight">Lose Weight</h3>
              <p className="text-on-surface-variant font-sans text-xs mt-2 line-clamp-2 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-normal">
                Metabolic conditioning and accelerated fat-oxidation protocols for a lean, athletic physique.
              </p>
            </div>

            <div className="absolute top-4 right-4 bg-black/60 rounded-full p-2 border border-white/5 opacity-0 group-hover:opacity-100 transition-all">
              <Flame className="text-secondary-container h-5 w-5" />
            </div>
          </div>

          {/* PEAK ENDURANCE (Perform) */}
          <div 
            onClick={() => handleGoalSelect('endurance')}
            className={`evolution-card relative group h-[480px] rounded-xl overflow-hidden cursor-pointer border transition-all duration-300 ${
              selectedGoal === 'endurance' 
                ? 'border-[#d2e5f5] scale-[1.01] shadow-[0_0_24px_rgba(210,229,245,0.25)]' 
                : 'border-white/10 opacity-70 hover:opacity-100 hover:border-white/20'
            }`}
            id="card-endurance-goal"
          >
            <img 
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-550 group-hover:scale-105 ${
                selectedGoal === 'endurance' ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'
              }`} 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcbnyLW1QxPdAaRhUcbDa0gqYP1jIavXZpyXqHcpd3SzBXr6cSt6bYiLpB_smF5itnc1Y_oMlHi_2Rb9ti3zBARMI6K81r8MLxjnUK9FMdAi80e9BxZTf-zTt5pkmfVlqRU21jN6-9PY7BgyBsSS5dfOGYNXT4C8e6tp6-UK8-qf2XrdQxX8s2-tS-Ze4FgMiMaSy_2Dn_ZZGdN79QlnOo4T2FmTnffd86vT3qrgOOAGQd4AwI-PzJjaAsSiPE1otNEY9oQy9OFg" 
              alt="Peak Endurance weight kbell"
            />
            <div className="absolute inset-0 scrim-bottom z-10" />
            
            <div className="absolute bottom-0 left-0 p-6 w-full z-20">
              <span className="font-mono text-xs font-bold text-tertiary-fixed mb-1 block tracking-widest">PERFORM</span>
              <h3 className="font-archivo text-3xl font-extrabold text-white uppercase italic tracking-tight">Peak Endurance</h3>
              <p className="text-on-surface-variant font-sans text-xs mt-2 line-clamp-2 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-normal">
                VO2 Max optimization, metabolic headroom, and functional stamina for ultimate performance.
              </p>
            </div>

            <div className="absolute top-4 right-4 bg-black/60 rounded-full p-2 border border-white/5 opacity-0 group-hover:opacity-100 transition-all">
              <Activity className="text-tertiary-fixed h-5 w-5" />
            </div>
          </div>

        </section>

        {/* 4. Glassmorphic Selection Slider CTA Panel */}
        <AnimatePresence>
          {selectedGoal !== 'none' && !showCalibrator && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: 15 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              className="overflow-hidden"
              id="selection-panel"
            >
              <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1 space-y-1">
                  <h4 className="font-archivo text-xl font-bold text-white uppercase tracking-tight">
                    {currentGoalData?.title} Path Selected
                  </h4>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-xl">
                    {currentGoalData?.description} Let's unlock your tailored biometric target macro levels and high-volume training splits.
                  </p>
                </div>
                
                <button
                  onClick={handleDeployCalibrator}
                  className="w-full md:w-auto bg-[#c3f400] text-black px-8 py-3.5 rounded-xl font-mono text-xs font-extrabold tracking-wider hover:bg-white hover:scale-[1.01] active:translate-y-0.5 transition-all text-center uppercase inline-flex items-center justify-center gap-2"
                  id="btn-deploy-hub"
                >
                  CALIBRATE TARGET MATRIX <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 5. Biological Calibration Engine */}
        {showCalibrator && selectedGoal !== 'none' && (
          <div ref={calibratorRef} className="scroll-mt-24 space-y-8">
            <CalibrationHub category={selectedGoal} />

            {/* Curated training split exercise table inside hub view */}
            <div className="rounded-2xl border border-white/10 bg-neutral-950/40 p-5 sm:p-6 space-y-6">
              <h4 className="font-archivo text-xs font-bold uppercase tracking-widest text-[#c3f400] mb-2 flex items-center gap-1.5 justify-between">
                <span>03. TARGET EXERCISE PROTOCOLS</span>
                <span className="text-[10px] text-zinc-550 font-mono italic font-normal normal-case">Cycle: Progressive overload calibration</span>
              </h4>

              <div className="space-y-3">
                {currentGoalData?.exercises.map((ex, index) => (
                  <div key={index} className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-neutral-950/90 rounded-xl p-4 border border-white/5 transition-colors gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-neutral-900 border border-white/5 px-2 py-0.5 text-[10px] text-zinc-500 font-mono font-bold">
                          Set {index + 1}
                        </span>
                        <h5 className="font-bold text-white text-sm uppercase font-mono">{ex.name}</h5>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed max-w-xl">
                        {ex.description}
                      </p>
                    </div>

                    <div className="flex gap-4 sm:text-right shrink-0">
                      <div>
                        <span className="text-[9px] text-zinc-650 font-mono block uppercase">Volume</span>
                        <span className="text-white font-mono text-xs font-bold">{ex.sets} × {ex.reps}</span>
                      </div>
                      {ex.tempo && (
                        <div>
                          <span className="text-[9px] text-zinc-650 font-mono block uppercase">Tempo</span>
                          <span className="text-[#c3f400] font-mono text-xs font-extrabold">{ex.tempo}</span>
                        </div>
                      )}
                      {ex.load && (
                        <div>
                          <span className="text-[9px] text-zinc-650 font-mono block uppercase">Intensity</span>
                          <span className="text-amber-400 font-mono text-xs font-bold">{ex.load}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 6. Featured Nutrition Meal Plans Section */}
        <section ref={mealsRef} className="space-y-8 pt-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <h4 className="font-archivo text-xs font-bold uppercase tracking-widest text-[#c3f400] mb-2 flex items-center gap-1.5">
                <Utensils className="h-4 w-4" /> RECONSTRUCTIVE NUTRITION
              </h4>
              <h2 className="font-archivo text-3xl font-black uppercase italic tracking-tighter text-white">
                FEATURED MEAL PLANS
              </h2>
              <p className="text-on-surface-variant text-sm mt-1">
                Fuel your physiological evolution with premium precision-targeted performance nutrition.
              </p>
            </div>

            {/* active state notification */}
            {activeMealPlanId && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-400">
                <Check className="h-4 w-4 shrink-0" />
                <span>
                  Active Cycle: <strong className="text-white uppercase font-sans font-medium">{MEAL_PLANS.find(p => p.id === activeMealPlanId)?.title}</strong>
                </span>
              </div>
            )}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEAL_PLANS.map((plan) => {
              const isActivePlan = activeMealPlanId === plan.id;
              return (
                <div 
                  key={plan.id}
                  onClick={() => setSelectedMealPlan(plan)}
                  className={`glass-card p-3 rounded-2xl cursor-pointer group hover:bg-white/[0.04] py-4 transition-all duration-300 relative border ${
                    isActivePlan 
                      ? 'border-emerald-550/40 shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
                      : 'border-white/5 hover:border-white/15'
                  }`}
                  id={`meal-card-${plan.id}`}
                >
                  {/* Image cover with tag */}
                  <div className="relative h-48 rounded-xl overflow-hidden mb-4 border border-white/5">
                    <img 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      src={plan.image} 
                      alt={plan.title}
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`rounded-full px-3 py-0.5 text-[9px] font-mono font-bold tracking-widest uppercase ${plan.tagColor}`}>
                        {plan.tag}
                      </span>
                    </div>

                    {isActivePlan && (
                      <div className="absolute bottom-3 right-3 bg-emerald-500 text-black rounded-lg px-2 py-0.5 py-1 flex items-center justify-center font-mono text-[9px] font-extrabold tracking-wider uppercase">
                        ACTIVE DIET
                      </div>
                    )}
                  </div>

                  {/* Body textuals */}
                  <div className="px-1.5 space-y-1">
                    <h3 className="font-archivo text-xl font-bold tracking-tight text-white uppercase mt-1 group-hover:text-[#c3f400] transition-colors">
                      {plan.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant font-mono">
                      {plan.calories} kcal | {plan.protein}g Protein | {plan.fats}g Fat
                    </p>
                  </div>

                  {/* Actions log tracker row */}
                  <div className="mt-4 border-t border-white/5 pt-3 px-1.5 flex justify-between items-center text-xs">
                    <span className="text-white font-bold font-sans">{plan.cycle}</span>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-550 group-hover:text-white transition-colors uppercase">
                      Inspect plan
                      {renderMealIcon(plan.iconName, "h-4 w-4 text-primary-fixed")}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* 7. Footer details */}
      <footer className="max-w-7xl mx-auto border-t border-white/15 py-12 px-5 sm:px-8 lg:px-16 mt-24 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
          <div className="flex items-center gap-1.5">
            <Bolt className="h-5 w-5 text-[#c3f400]" />
            <span className="font-archivo text-xl font-black italic text-[#c3f400]">GoFit</span>
          </div>
          <p className="text-xs text-on-surface-variant font-medium mt-1">
            © 2026 GoFit Performance AI. All Rights Reserved. Custom compile matrix.
          </p>
        </div>

        {/* Plain humble terms links */}
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-mono">
          <a href="#" className="text-on-surface-variant hover:text-white underline transition-all">Privacy Policy</a>
          <a href="#" className="text-on-surface-variant hover:text-white underline transition-all">Terms of Conduct</a>
          <a href="#" className="text-on-surface-variant hover:text-white underline transition-all">Algorithmic Support</a>
          <a href="#" className="text-on-surface-variant hover:text-white underline transition-all">Contact Matrix</a>
        </div>
      </footer>

      {/* Gourmet Nutrition Meal Details Modal Overlay */}
      <MealPlanModal
        plan={selectedMealPlan}
        isOpen={selectedMealPlan !== null}
        onClose={() => setSelectedMealPlan(null)}
        onActivate={(planId) => setActiveMealPlanId(planId)}
        isActive={selectedMealPlan ? activeMealPlanId === selectedMealPlan.id : false}
      />

      {/* Join Checkout Modal Overlay */}
      <JoinModal
        isOpen={isJoinOpen}
        onClose={() => setIsJoinOpen(false)}
        preSelectedGoal={selectedGoal}
      />

    </div>
  );
}
