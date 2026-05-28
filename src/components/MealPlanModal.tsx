import { motion, AnimatePresence } from 'motion/react';
import { X, Utensils, Egg, Leaf, Check, Flame, ChevronRight } from 'lucide-react';
import { MealPlan } from '../types';

interface MealPlanModalProps {
  plan: MealPlan | null;
  isOpen: boolean;
  onClose: () => void;
  onActivate: (planId: string) => void;
  isActive: boolean;
}

export default function MealPlanModal({
  plan,
  isOpen,
  onClose,
  onActivate,
  isActive
}: MealPlanModalProps) {
  if (!plan) return null;

  // Render correct category icon
  const renderIcon = (name: string, className: string) => {
    switch (name) {
      case 'utensils':
        return <Utensils className={className} />;
      case 'egg':
        return <Egg className={className} />;
      case 'eco':
      case 'leaf':
      default:
        return <Leaf className={className} />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl"
            id="modal-overlay"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-surface-container p-6 shadow-2xl md:p-8 z-10 font-sans"
            id="meal-modal-container"
          >
            {/* Header image background blur decor */}
            <div className="absolute inset-x-0 top-0 h-44 opacity-25 overflow-hidden">
              <img src={plan.image} alt="" className="w-full h-full object-cover blur-md" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#201f1f]" />
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full border border-white/10 bg-neutral-900/40 p-2 text-on-surface-variant hover:text-white transition-colors duration-200"
              id="close-meal-modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Title & Tag */}
            <div className="relative mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-neutral-900/60 p-3 border border-white/10">
                  {renderIcon(plan.iconName, "h-6 w-6 text-primary-fixed")}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full ${plan.tagColor} px-3 py-0.5 text-[10px] font-mono tracking-wider font-bold`}>
                      {plan.tag}
                    </span>
                    <span className="text-xs text-on-surface-variant font-mono">{plan.cycle}</span>
                  </div>
                  <h3 className="font-archivo text-2xl font-extrabold tracking-tight text-white uppercase mt-1">
                    {plan.title}
                  </h3>
                </div>
              </div>

              {/* Macro breakdown */}
              <div className="grid grid-cols-4 gap-2 bg-neutral-900/40 border border-white/5 rounded-xl p-3 text-center">
                <div>
                  <div className="text-xs text-on-surface-variant font-mono">CAL</div>
                  <div className="font-archivo font-bold text-white text-sm">{plan.calories}</div>
                </div>
                <div>
                  <div className="text-xs text-on-surface-variant font-mono">PRO</div>
                  <div className="font-archivo font-bold text-primary-fixed text-sm">{plan.protein}g</div>
                </div>
                <div>
                  <div className="text-xs text-on-surface-variant font-mono">FAT</div>
                  <div className="font-archivo font-bold text-secondary-container text-sm">{plan.fats}g</div>
                </div>
                <div>
                  <div className="text-xs text-on-surface-variant font-mono">CARB</div>
                  <div className="font-archivo font-bold text-tertiary-fixed text-sm">{plan.carbs}g</div>
                </div>
              </div>
            </div>

            {/* Content body */}
            <div className="relative mt-6 max-h-[420px] overflow-y-auto pr-2 scrollbar-thin">
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                {plan.description}
              </p>

              <h4 className="font-archivo text-xs font-bold uppercase tracking-widest text-[#c3f400] mb-4 flex items-center gap-1.5">
                <Flame className="h-4 w-4" /> PERFORMANCE MEAL SPECIFICATION
              </h4>

              {/* Meal Lists */}
              <div className="space-y-4">
                {plan.meals.map((meal, index) => (
                  <div
                    key={index}
                    className="group flex flex-col gap-2 rounded-xl bg-neutral-900/50 p-4 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold uppercase text-[#c3f400]">
                        {meal.timing}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">Meal {index + 1}</span>
                    </div>
                    <div className="font-medium text-white text-sm">{meal.name}</div>
                    <div className="text-xs text-on-surface-variant border-t border-white/5 pt-1 mt-1 leading-relaxed">
                      {meal.macros}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions Footer */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 border-t border-white/10 pt-6">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-lg border border-white/10 text-on-surface hover:bg-white/5 transition-colors font-medium text-sm text-center"
                id="btn-close-and-back"
              >
                Close Plan
              </button>

              <button
                onClick={() => {
                  onActivate(plan.id);
                  onClose();
                }}
                className={`w-full sm:flex-1 py-3 rounded-lg font-bold text-sm tracking-wide transition-all uppercase flex items-center justify-center gap-2 ${
                  isActive
                    ? 'bg-neutral-800 text-zinc-400 border border-zinc-700/50 cursor-default'
                    : 'bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim hover:scale-[1.01] active:scale-95 shadow-[0_0_15px_rgba(195,244,0,0.15)]'
                }`}
                disabled={isActive}
                id="btn-activate-perf-diet"
              >
                {isActive ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" /> ACTIVE PERFORMANCE DIET
                  </>
                ) : (
                  <>
                    LOG & ACTIVATE DIET PLAN <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
