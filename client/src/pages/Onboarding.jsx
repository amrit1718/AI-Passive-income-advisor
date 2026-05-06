import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Sparkles, IndianRupee, DollarSign, TrendingUp } from 'lucide-react';
import StepIndicator from '../components/onboarding/StepIndicator';
import IncomeSlider from '../components/onboarding/IncomeSlider';
import RiskToggle from '../components/onboarding/RiskToggle';
import GoalSelector from '../components/onboarding/GoalSelector';
import GlowButton from '../components/ui/GlowButton';
import { SkeletonCard } from '../components/ui/Skeleton';
import useStore from '../store/useStore';
import { useRecommendations } from '../hooks/useAI';

const HORIZONS = [
  { id: '3months', label: '3 Months' }, { id: '6months', label: '6 Months' },
  { id: '1year',   label: '1 Year' },   { id: '3years',  label: '3 Years' },
  { id: '5plus',   label: '5+ Years' },
];

const slideVariants = {
  enter: dir => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:  dir => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
};

export default function Onboarding() {
  const navigate = useNavigate();
  const { userProfile, setUserProfile, completeOnboarding } = useStore();
  const { generate, loading } = useRecommendations();
  const [step, setStep] = useState(0);
  const [dir,  setDir]  = useState(1);

  const go = next => { setDir(next > step ? 1 : -1); setStep(next); };

  const handleGenerate = async () => {
    completeOnboarding();
    await generate(userProfile);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      {/* Top nav */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]"
        style={{ background: 'var(--bg-card)' }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#16A34A' }}>
            <TrendingUp size={14} color="#fff" />
          </div>
          <span className="font-semibold text-sm text-[var(--text-primary)]">Wealth AI</span>
        </div>
        <span className="text-xs text-[var(--text-secondary)]">Step {step + 1} of 5</span>
      </header>

      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-xl">

          {/* Hero text (only on step 0) */}
          {step === 0 && (
            <motion.div className="text-center mb-8"
              initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-semibold"
                style={{ background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' }}>
                <Sparkles size={11} /> AI-Powered · Free to use
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-3 leading-tight">
                Build smarter income<br />streams, not harder work.
              </h1>
              <p className="text-[var(--text-secondary)] text-sm max-w-md mx-auto">
                AI-powered strategies tailored to your goals. Analyze, optimize, and grow your wealth with clarity.
              </p>
            </motion.div>
          )}

          {/* Wizard card */}
          <div className="card p-7 overflow-hidden">
            <StepIndicator currentStep={step} />

            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div key={step} custom={dir} variants={slideVariants}
                  initial="enter" animate="center" exit="exit"
                  transition={{ duration: 0.25, ease: 'easeInOut' }}>

                  {/* Step 0 — Income */}
                  {step === 0 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">Your Financial Snapshot</h2>
                        <p className="text-sm text-[var(--text-secondary)]">Help us understand your starting point</p>
                      </div>
                      <div className="flex gap-2">
                        {['INR','USD'].map(c => (
                          <button key={c} onClick={() => setUserProfile({ currency: c })}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold border transition-all ${
                              userProfile.currency === c
                                ? 'border-[#16A34A] bg-[#F0FDF4] text-[#16A34A]'
                                : 'border-[var(--border)] text-[var(--text-secondary)]'
                            }`}>
                            {c === 'INR' ? <IndianRupee size={13} /> : <DollarSign size={13} />} {c}
                          </button>
                        ))}
                      </div>
                      <IncomeSlider label="Monthly Income" value={userProfile.monthlyIncome}
                        onChange={v => setUserProfile({ monthlyIncome: v })}
                        min={userProfile.currency === 'INR' ? 10000 : 500}
                        max={userProfile.currency === 'INR' ? 500000 : 10000}
                        step={userProfile.currency === 'INR' ? 5000 : 100} currency={userProfile.currency}
                        hint="Your total monthly take-home income" />
                      <IncomeSlider label="Current Savings" value={userProfile.currentSavings}
                        onChange={v => setUserProfile({ currentSavings: v })}
                        min={0} max={userProfile.currency === 'INR' ? 5000000 : 100000}
                        step={userProfile.currency === 'INR' ? 10000 : 500} currency={userProfile.currency}
                        hint="Total savings and liquid assets you currently have" />
                      <IncomeSlider label="Monthly Investable Amount" value={userProfile.monthlyInvestable}
                        onChange={v => setUserProfile({ monthlyInvestable: v })}
                        min={userProfile.currency === 'INR' ? 1000 : 50}
                        max={userProfile.currency === 'INR' ? 200000 : 5000}
                        step={userProfile.currency === 'INR' ? 1000 : 50} currency={userProfile.currency}
                        hint="How much can you set aside each month?" />
                    </div>
                  )}

                  {/* Step 1 — Risk */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">Risk Appetite</h2>
                        <p className="text-sm text-[var(--text-secondary)]">How comfortable are you with market swings?</p>
                      </div>
                      <RiskToggle value={userProfile.riskLevel} onChange={v => setUserProfile({ riskLevel: v })} />
                    </div>
                  )}

                  {/* Step 2 — Timeline */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">Investment Horizon</h2>
                        <p className="text-sm text-[var(--text-secondary)]">When do you expect meaningful returns?</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {HORIZONS.map(h => {
                          const sel = userProfile.timeHorizon === h.id;
                          return (
                            <motion.button key={h.id} onClick={() => setUserProfile({ timeHorizon: h.id })}
                              className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${
                                sel ? 'border-[#16A34A] bg-[#F0FDF4] text-[#16A34A]' : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-gray-300'
                              }`} whileTap={{ scale: 0.96 }}>
                              {h.label}
                            </motion.button>
                          );
                        })}
                      </div>
                      {/* Timeline visual */}
                      <div className="mt-4">
                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                          <motion.div className="h-full rounded-full" style={{ background: '#16A34A' }}
                            animate={{ width: `${{ '3months':10,'6months':25,'1year':45,'3years':70,'5plus':100 }[userProfile.timeHorizon] || 45}%` }}
                            transition={{ duration: 0.5 }} />
                        </div>
                        <div className="flex justify-between text-[10px] text-[var(--text-secondary)] mt-1.5">
                          <span>Short-term</span><span>Long-term</span>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl text-sm text-[var(--text-secondary)]" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                        {{ '3months':'⚡ Short horizon — focus on liquid, low-risk instruments.',
                           '6months':'📈 Mid-short horizon — consider debt funds and short-term FDs.',
                           '1year':'⚖️ Balanced — a mix of equity and debt works well here.',
                           '3years':'🚀 Medium-long — equity-heavy SIPs can deliver strong returns.',
                           '5plus':'💎 Long horizon — compound interest works its magic here.' }[userProfile.timeHorizon]}
                      </div>
                    </div>
                  )}

                  {/* Step 3 — Goals */}
                  {step === 3 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">Your Financial Goals</h2>
                        <p className="text-sm text-[var(--text-secondary)]">Select all that apply — we'll tailor your plan</p>
                      </div>
                      <GoalSelector value={userProfile.goals} onChange={v => setUserProfile({ goals: v })} />
                      {userProfile.goals.length === 0 && (
                        <p className="text-xs text-[var(--text-secondary)] text-center">Select at least one goal to continue</p>
                      )}
                    </div>
                  )}

                  {/* Step 4 — Review */}
                  {step === 4 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">Review Your Profile</h2>
                        <p className="text-sm text-[var(--text-secondary)]">Confirm your inputs before generating your plan</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: 'Monthly Income',      value: `${userProfile.currency==='INR'?'₹':'$'}${userProfile.monthlyIncome.toLocaleString()}` },
                          { label: 'Current Savings',     value: `${userProfile.currency==='INR'?'₹':'$'}${userProfile.currentSavings.toLocaleString()}` },
                          { label: 'Monthly Investment',  value: `${userProfile.currency==='INR'?'₹':'$'}${userProfile.monthlyInvestable.toLocaleString()}` },
                          { label: 'Risk Profile',        value: userProfile.riskLevel.charAt(0).toUpperCase()+userProfile.riskLevel.slice(1) },
                          { label: 'Time Horizon',        value: HORIZONS.find(h=>h.id===userProfile.timeHorizon)?.label || '' },
                          { label: 'Goals',               value: `${userProfile.goals.length} selected` },
                        ].map(({ label, value }) => (
                          <div key={label} className="p-3 rounded-xl border border-[var(--border)]"
                            style={{ background: 'var(--bg-secondary)' }}>
                            <div className="text-[11px] text-[var(--text-secondary)] mb-1">{label}</div>
                            <div className="text-sm font-semibold font-mono text-[var(--text-primary)]">{value}</div>
                          </div>
                        ))}
                      </div>
                      {loading ? (
                        <div className="space-y-3 mt-2">
                          <p className="text-sm text-[var(--text-secondary)] text-center">
                            🧠 Generating your personalized strategy…
                          </p>
                          <SkeletonCard /><SkeletonCard />
                        </div>
                      ) : (
                        <GlowButton onClick={handleGenerate} className="w-full py-3 mt-2 flex items-center justify-center gap-2" size="lg">
                          <Sparkles size={17} /> Generate My Wealth Plan <ArrowRight size={17} />
                        </GlowButton>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Nav buttons */}
            {!loading && (
              <div className="flex justify-between mt-7 pt-5 border-t border-[var(--border)]">
                <GlowButton variant="ghost" onClick={() => go(step - 1)} disabled={step === 0}
                  className="flex items-center gap-1.5">
                  <ArrowLeft size={15} /> Back
                </GlowButton>
                {step < 4 && (
                  <GlowButton onClick={() => { if (step===3 && userProfile.goals.length===0) return; go(step+1); }}
                    disabled={step===3 && userProfile.goals.length===0}
                    className="flex items-center gap-1.5">
                    Continue <ArrowRight size={15} />
                  </GlowButton>
                )}
              </div>
            )}
          </div>

          {/* Tagline */}
          {step === 0 && (
            <p className="text-center text-xs text-[var(--text-secondary)] mt-5">
              Your financial co-pilot, powered by AI. · No signup required.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
