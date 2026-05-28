import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Award, Shield, Zap, Sparkles, User, Mail, ChevronRight } from 'lucide-react';
import { EvolutionCategory } from '../types';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedGoal: EvolutionCategory;
}

export default function JoinModal({ isOpen, onClose, preSelectedGoal }: JoinModalProps) {
  const [tier, setTier] = useState<'free' | 'elite' | 'mastery'>('elite');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goalPreference, setGoalPreference] = useState<EvolutionCategory>('muscle');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [membershipId, setMembershipId] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  useEffect(() => {
    if (preSelectedGoal && preSelectedGoal !== 'none') {
      setGoalPreference(preSelectedGoal);
    }
  }, [preSelectedGoal, isOpen]);

  const validate = () => {
    const newErrors: { name?: string; email?: string } = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please provide a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate custom Membership Code
    const randomHex = Math.floor(Math.random() * 16777215).toString(16).toUpperCase();
    const formattedId = `GF-2026-${randomHex.substring(0, 6)}`;
    setMembershipId(formattedId);
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            id="join-overlay"
          />

          {/* Modal content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-surface-container p-6 shadow-2xl md:p-8 z-10 font-sans my-8"
            id="join-modal-container"
          >
            {/* Design accents */}
            <div className="absolute -top-12 -left-12 h-44 w-44 rounded-full bg-[#c3f400]/5 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-[#ff525f]/5 blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 rounded-full border border-white/10 bg-neutral-900/40 p-2 text-on-surface-variant hover:text-white transition-colors"
              id="close-join-modal"
            >
              <X className="h-5 w-5" />
            </button>

            {!isSubmitted ? (
              <div id="join-form-view">
                {/* Headline Banner */}
                <div className="mb-6">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#c3f400] uppercase mb-1">
                    <Sparkles className="h-4 w-4" /> BIOLOGICAL RECONSTRUCTION
                  </div>
                  <h3 className="font-archivo text-3xl font-extrabold tracking-tighter text-white uppercase italic">
                    JOIN THE GOFIT PLATFORM
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-1.5">
                    Align your biometric stats and physical targets into our continuous calibration algorithms.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Membership Tier Selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Free */}
                    <div
                      onClick={() => setTier('free')}
                      className={`relative flex flex-col justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        tier === 'free'
                          ? 'border-zinc-300 bg-white/[0.04]'
                          : 'border-white/5 bg-neutral-950/40 hover:border-white/10'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase block">Level 01</span>
                        <h4 className="font-bold text-white text-base mt-0.5">BASE CORE</h4>
                      </div>
                      <div className="mt-4">
                        <span className="font-archivo font-extrabold text-white text-lg">$0</span>
                        <span className="text-zinc-500 text-xs font-mono">/mo</span>
                      </div>
                    </div>

                    {/* Elite */}
                    <div
                      onClick={() => setTier('elite')}
                      className={`relative flex flex-col justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        tier === 'elite'
                          ? 'border-[#c3f400] bg-white/[0.04] shadow-[0_0_15px_rgba(195,244,0,0.1)]'
                          : 'border-white/5 bg-neutral-950/40 hover:border-white/10'
                      }`}
                    >
                      <div className="absolute top-2 right-2 bg-[#c3f400] text-black rounded-full px-1.5 py-0.5 text-[8px] font-mono font-extrabold">BEST</div>
                      <div>
                        <span className="text-[10px] font-mono text-[#c3f400] font-bold uppercase block">Level 02</span>
                        <h4 className="font-bold text-white text-base mt-0.5">ELITE ATHLETE</h4>
                      </div>
                      <div className="mt-4">
                        <span className="font-archivo font-extrabold text-white text-lg">$29</span>
                        <span className="text-zinc-500 text-xs font-mono">/mo</span>
                      </div>
                    </div>

                    {/* Mastery */}
                    <div
                      onClick={() => setTier('mastery')}
                      className={`relative flex flex-col justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        tier === 'mastery'
                          ? 'border-[#ff525f] bg-white/[0.04] shadow-[0_0_15px_rgba(255,82,95,0.1)]'
                          : 'border-white/5 bg-neutral-950/40 hover:border-white/10'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-mono text-[#ff525f] font-bold uppercase block">Level 03</span>
                        <h4 className="font-bold text-white text-base mt-0.5">EVOLUTION</h4>
                      </div>
                      <div className="mt-4">
                        <span className="font-archivo font-extrabold text-white text-lg">$59</span>
                        <span className="text-zinc-500 text-xs font-mono">/mo</span>
                      </div>
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase mb-1 flex items-center gap-1.5 font-medium">
                        <User className="h-3.5 w-3.5" /> Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="John Doe"
                        className="w-full rounded-lg border border-white/10 bg-neutral-950/80 px-4 py-3 text-sm text-white focus:border-[#c3f400] focus:ring-1 focus:ring-[#c3f400] outline-none transition-all placeholder:text-zinc-650"
                      />
                      {errors.name && (
                        <p className="text-xs text-[#ff525f] font-mono mt-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase mb-1 flex items-center gap-1.5 font-medium">
                        <Mail className="h-3.5 w-3.5" /> Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="john@gofit.com"
                        className="w-full rounded-lg border border-white/10 bg-neutral-950/80 px-4 py-3 text-sm text-white focus:border-[#c3f400] focus:ring-1 focus:ring-[#c3f400] outline-none transition-all placeholder:text-zinc-650"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#ff525f] font-mono mt-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Goal Preference selector */}
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase mb-1 flex items-center gap-1.5 font-medium">
                        <Zap className="h-3.5 w-3.5" /> Evolution Direction Link
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['muscle', 'weight', 'endurance'] as EvolutionCategory[]).map((goal) => {
                          const labels: Record<string, string> = {
                            muscle: 'Build Muscle',
                            weight: 'Lose Weight',
                            endurance: 'Peak Endurance'
                          };
                          return (
                            <button
                              key={goal}
                              type="button"
                              onClick={() => setGoalPreference(goal)}
                              className={`rounded-lg py-2 text-xs font-mono font-bold border transition-all ${
                                goalPreference === goal
                                  ? 'border-[#c3f400] bg-[#c3f400]/5 text-white'
                                  : 'border-white/5 bg-neutral-900/40 text-zinc-400 hover:border-white/10'
                              }`}
                            >
                              {labels[goal]}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Pricing features outline */}
                  <div className="rounded-xl border border-white/5 bg-neutral-950/40 p-4 space-y-2">
                    <h5 className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Included privileges</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-on-surface-variant">
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#c3f400] shrink-0" /> Full caloric macro calculators
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#c3f400] shrink-0" /> Curated hyper-training calendar
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#c3f400] shrink-0" /> Active meal scaling controls
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#c3f400] shrink-0" /> Premium athletic support access
                      </div>
                    </div>
                  </div>

                  {/* Submission CTA */}
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-primary-fixed text-on-primary-fixed py-4 font-bold text-sm tracking-wide hover:bg-primary-fixed-dim hover:shadow-[0_0_20px_rgba(195,244,0,0.2)] active:scale-[0.99] transition-all flex items-center justify-center gap-2 uppercase font-mono"
                    id="submit-checkout"
                  >
                    CALIBRATE INTERACTIVE MEMBERSHIP <ChevronRight className="h-4.5 w-4.5" />
                  </button>
                </form>
              </div>
            ) : (
              /* Success Calibration Card View */
              <div id="join-success-view" className="text-center py-6 font-sans">
                {/* Calibration Ring Animation */}
                <div className="inline-flex items-center justify-center rounded-full bg-[#c3f400]/10 p-4 border border-[#c3f400]/20 mb-6">
                  <Award className="h-12 w-12 text-[#c3f400]" />
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-mono font-bold text-emerald-400 uppercase mb-2">
                  <Shield className="h-4 w-4" /> SECURE BIOMETRIC CLEARANCE PASSED
                </div>
                <h3 className="font-archivo text-3xl font-extrabold tracking-tighter text-white uppercase italic">
                  ACCOUNT CALIBRATED
                </h3>
                <p className="text-sm text-on-surface-variant mt-2 max-w-sm mx-auto">
                  Welcome to the front-lines of athletic automation, <span className="text-white font-medium">{name}</span>. Your personalized physical matrix has compiled successfully.
                </p>

                {/* Calibration Receipt Card */}
                <div className="mt-8 rounded-xl border border-white/10 bg-neutral-950/60 p-6 max-w-md mx-auto text-left space-y-4 shadow-xl">
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <span className="text-xs text-zinc-500 font-mono font-bold uppercase">Membership Credentials</span>
                    <span className="text-xs text-[#c3f400] font-mono font-bold">{tier.toUpperCase()} LEVEL ID</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs text-on-surface-variant font-mono">Calibrated For:</span>
                      <span className="text-xs text-white font-bold">{name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-on-surface-variant font-mono">Secured Email:</span>
                      <span className="text-xs text-white font-mono">{email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-on-surface-variant font-mono">Primary Vector:</span>
                      <span className="text-xs text-white font-medium uppercase font-mono tracking-wider">
                        {goalPreference === 'muscle'
                          ? 'Strength Matrix'
                          : goalPreference === 'weight'
                          ? 'Metabolic Melt'
                          : 'VO2 Max Stamina'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-on-surface-variant font-mono">Membership Code:</span>
                      <span className="text-xs text-[#c3f400] font-mono font-extrabold">{membershipId}</span>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-4 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-500 font-mono font-bold block uppercase">Check-in bar code</span>
                      <p className="text-xs text-zinc-450 leading-tight">Digital access certificate is active. Save this receipt.</p>
                    </div>
                    {/* Simulated vector QR Code box */}
                    <div className="h-16 w-16 bg-white p-1 rounded-sm flex flex-col gap-0.5 justify-between shrink-0">
                      <div className="h-full w-full bg-black/90 p-1 flex flex-wrap gap-0.5 items-center justify-center">
                        <div className="grow shrink-0 h-4 w-4 bg-white border border-black" />
                        <div className="grow shrink-0 h-4 w-4 bg-white" />
                        <div className="grow shrink-0 h-4 w-4 bg-white" />
                        <div className="grow shrink-0 h-4 w-4 bg-white border border-black" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Close Success */}
                <button
                  onClick={handleClose}
                  className="mt-8 px-8 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold text-sm tracking-wide transition-all uppercase font-mono"
                  id="btn-success-close"
                >
                  Enter Performance Hub
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
