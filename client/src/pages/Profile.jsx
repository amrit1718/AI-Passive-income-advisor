import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Edit3, Zap, Trophy, RotateCcw, LogOut } from 'lucide-react';
import GlowButton from '../components/ui/GlowButton';
import ProgressBar from '../components/ui/ProgressBar';
import useStore from '../store/useStore';

const RISK_LABELS    = { low: '🛡️ Conservative', medium: '⚖️ Balanced', high: '🚀 Aggressive' };
const HORIZON_LABELS = { '3months':'3 Months','6months':'6 Months','1year':'1 Year','3years':'3 Years','5plus':'5+ Years' };
const XP_PER_LEVEL   = 200;

export default function Profile() {
  const navigate = useNavigate();
  const { userProfile, xp, level, badges, recommendations, resetAll, logout, showToast } = useStore();
  const sym      = userProfile.currency === 'INR' ? '₹' : '$';
  const xpInLevel = xp % XP_PER_LEVEL;

  const handleReset = () => {
    if (window.confirm('Reset all data and start fresh?')) { resetAll(); navigate('/onboarding'); }
  };

  return (
    <div className="page-wrapper space-y-5 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">Your Profile</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-1">Manage your financial profile and track progress</p>
      </motion.div>

      {/* XP Card */}
      <motion.div className="card p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg text-white"
              style={{ background: '#16A34A' }}>{level}</div>
            <div>
              <div className="font-semibold text-[var(--text-primary)]">Level {level} Investor</div>
              <div className="text-xs text-[var(--text-secondary)]">{xp} XP total</div>
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono text-sm font-bold" style={{ color: '#16A34A' }}>{xpInLevel} / {XP_PER_LEVEL}</div>
            <div className="text-[10px] text-[var(--text-secondary)]">to Level {level + 1}</div>
          </div>
        </div>
        <ProgressBar value={xpInLevel} max={XP_PER_LEVEL} showValue={false} height={7} />

        {badges.length > 0 && (
          <div className="mt-4 pt-4 border-t border-[var(--border)]">
            <div className="text-xs font-semibold text-[var(--text-primary)] mb-2 flex items-center gap-1.5">
              <Trophy size={12} style={{ color: '#16A34A' }} /> Badges
            </div>
            <div className="flex flex-wrap gap-2">
              {badges.map(b => (
                <span key={b} className="text-xs px-3 py-1 rounded-full font-medium"
                  style={{ background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' }}>{b}</span>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Financial Profile */}
      <motion.div className="card p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-[var(--text-primary)]">Financial Profile</h3>
          <GlowButton variant="outline" size="sm" onClick={() => navigate('/onboarding')}
            className="flex items-center gap-1.5">
            <Edit3 size={12} /> Edit
          </GlowButton>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: 'Currency',           value: userProfile.currency },
            { label: 'Monthly Income',     value: `${sym}${userProfile.monthlyIncome.toLocaleString()}` },
            { label: 'Current Savings',    value: `${sym}${userProfile.currentSavings.toLocaleString()}` },
            { label: 'Monthly Investment', value: `${sym}${userProfile.monthlyInvestable.toLocaleString()}` },
            { label: 'Risk Tolerance',     value: RISK_LABELS[userProfile.riskLevel] || userProfile.riskLevel },
            { label: 'Time Horizon',       value: HORIZON_LABELS[userProfile.timeHorizon] || userProfile.timeHorizon },
            { label: 'Goals',              value: userProfile.goals.length > 0 ? userProfile.goals.join(', ') : 'Not set' },
            { label: 'Strategies',         value: `${recommendations.length} generated` },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-start p-3 rounded-xl"
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
              <span className="text-xs text-[var(--text-secondary)]">{label}</span>
              <span className="text-xs font-semibold text-[var(--text-primary)] text-right max-w-[55%] capitalize">{value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div className="card p-6 space-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
        <h3 className="font-semibold text-[var(--text-primary)] mb-1">Actions</h3>
        <GlowButton onClick={() => showToast('✅ Profile saved!')} className="w-full flex items-center justify-center gap-2">
          <Zap size={14} /> Save Profile
        </GlowButton>
        <GlowButton variant="outline" onClick={() => navigate('/onboarding')}
          className="w-full flex items-center justify-center gap-2">
          <Edit3 size={14} /> Update Financial Profile
        </GlowButton>
        <button onClick={handleReset}
          className="w-full py-2.5 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 mb-2"
          style={{ borderColor: '#FECACA', color: '#DC2626' }}
          onMouseEnter={e => e.currentTarget.style.background='#FEF2F2'}
          onMouseLeave={e => e.currentTarget.style.background='transparent'}>
          <RotateCcw size={14} /> Reset All Data
        </button>

        <button onClick={() => { logout(); navigate('/login'); }}
          className="w-full py-2.5 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2"
          style={{ borderColor: 'var(--border)', color: 'var(--text-primary)', background: 'var(--bg-secondary)' }}
          onMouseEnter={e => e.currentTarget.style.filter='brightness(0.95)'}
          onMouseLeave={e => e.currentTarget.style.filter='none'}>
          <LogOut size={14} /> Sign Out
        </button>
      </motion.div>
    </div>
  );
}
