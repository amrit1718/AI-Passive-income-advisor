import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Target, Clock, Sparkles } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import IncomeProjectionChart from '../components/dashboard/IncomeProjectionChart';
import PortfolioDonut from '../components/dashboard/PortfolioDonut';
import ProgressTracker from '../components/dashboard/ProgressTracker';
import GlowButton from '../components/ui/GlowButton';
import useStore from '../store/useStore';

export default function Dashboard() {
  const navigate = useNavigate();
  const { recommendations, userProfile, onboardingComplete } = useStore();
  const sym = userProfile.currency === 'INR' ? '₹' : '$';

  if (!onboardingComplete || !recommendations.length) {
    return (
      <div className="page-wrapper flex items-center justify-center min-h-[70vh]">
        <div className="card p-12 text-center max-w-md">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ background: '#F0FDF4' }}>
            <TrendingUp size={28} style={{ color: '#16A34A' }} />
          </div>
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Your dashboard awaits</h2>
          <p className="text-sm text-[var(--text-secondary)] mb-7 leading-relaxed">
            Complete your financial profile to unlock your personalized wealth dashboard with AI-powered projections.
          </p>
          <GlowButton onClick={() => navigate('/onboarding')} size="lg" className="w-full flex items-center justify-center gap-2">
            <Sparkles size={16} /> Get Started
          </GlowButton>
        </div>
      </div>
    );
  }

  const totalMonthlyMax = Math.round(recommendations.reduce((a, r) => a + (r.monthlyReturn?.max || 0), 0));
  const totalMonthlyMin = Math.round(recommendations.reduce((a, r) => a + (r.monthlyReturn?.min || 0), 0));
  const bestROI  = Math.max(...recommendations.map(r => r.annualROI?.max || 0));
  const avgMatch = Math.round(recommendations.reduce((a, r) => a + r.matchScore, 0) / recommendations.length);
  const soonest  = recommendations.reduce((b, r) => b === 'N/A' ? (r.timeToFirstReturn || 'N/A') : b, 'N/A');

  return (
    <div id="pdf-export-root" className="page-wrapper space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Your Wealth Dashboard</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {sym}{userProfile.monthlyInvestable.toLocaleString()}/month · {userProfile.riskLevel} risk · {recommendations.length} strategies
          </p>
        </div>
        <GlowButton onClick={() => navigate('/recommendations')} className="flex items-center gap-2 self-start sm:self-auto">
          View Strategies <TrendingUp size={14} />
        </GlowButton>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="Projected Monthly Income" value={totalMonthlyMax}
          prefix={sym} color="#16A34A" delay={0} sub={`Min: ${sym}${totalMonthlyMin.toLocaleString()}`} />
        <StatCard icon={TrendingUp} label="Best Annual ROI"    value={bestROI}  suffix="%" color="#2563EB" delay={1} />
        <StatCard icon={Target}     label="Avg Match Score"    value={avgMatch} suffix="/100" color="#7C3AED" delay={2} />
        <StatCard icon={Clock}      label="Time to First Return" value={soonest} color="#D97706" delay={3} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card p-6">
          <IncomeProjectionChart recommendations={recommendations}
            monthlyInvestable={userProfile.monthlyInvestable} currency={userProfile.currency} />
        </div>
        <div className="card p-6">
          <PortfolioDonut recommendations={recommendations} />
        </div>
      </div>

      {/* Progress */}
      <div className="card p-6">
        <ProgressTracker />
      </div>
    </div>
  );
}
