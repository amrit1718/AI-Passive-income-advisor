import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import useStore from '../../store/useStore';
import ProgressBar from '../ui/ProgressBar';

const ACTION_STEPS = [
  { id: 's1', label: 'Complete financial profile',        xp: 15, cat: 'Setup' },
  { id: 's2', label: 'Review all 7 strategies',           xp: 15, cat: 'Learn' },
  { id: 's3', label: 'Open a demat / brokerage account',  xp: 15, cat: 'Action' },
  { id: 's4', label: 'Set up your first SIP',             xp: 15, cat: 'Action' },
  { id: 's5', label: 'Read about REITs on NSE',           xp: 15, cat: 'Learn' },
  { id: 's6', label: 'Calculate your FI number',          xp: 15, cat: 'Plan' },
  { id: 's7', label: 'Set a monthly investment goal',      xp: 15, cat: 'Plan' },
  { id: 's8', label: 'Export your wealth plan PDF',        xp: 15, cat: 'Milestone' },
];

const CAT_COLORS = { Setup: '#6366F1', Learn: '#2563EB', Action: '#16A34A', Plan: '#D97706', Milestone: '#DC2626' };

export default function ProgressTracker() {
  const { completedSteps, toggleStep, xp, badges } = useStore();
  const doneCount = completedSteps.size;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-[var(--text-primary)]">Action Tracker</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">{doneCount}/{ACTION_STEPS.length} completed · {xp} XP earned</p>
        </div>
        {doneCount === ACTION_STEPS.length && <span className="text-xl">🏆</span>}
      </div>

      <ProgressBar value={doneCount} max={ACTION_STEPS.length} label="Overall Progress" className="mb-5" />

      <div className="space-y-2">
        {ACTION_STEPS.map((s, i) => {
          const done  = completedSteps.has(s.id);
          const color = CAT_COLORS[s.cat];
          return (
            <motion.div key={s.id}
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => toggleStep(s.id)}
              className="flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition-all"
              style={{ borderColor: done ? `${color}30` : 'var(--border)', background: done ? `${color}08` : 'transparent' }}>
              <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                style={{ borderColor: done ? color : 'var(--border)', background: done ? color : 'transparent' }}>
                {done && <Check size={10} color="#fff" strokeWidth={3} />}
              </div>
              <span className={`text-sm flex-1 ${done ? 'line-through text-[var(--text-secondary)]' : 'text-[var(--text-primary)]'}`}>
                {s.label}
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: `${color}15`, color }}>{s.cat}</span>
                <span className="text-[10px] font-mono text-[var(--text-secondary)]">+{s.xp} XP</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {badges.length > 0 && (
        <div className="mt-5 pt-5 border-t border-[var(--border)]">
          <div className="text-xs font-semibold text-[var(--text-primary)] mb-3">🏅 Earned Badges</div>
          <div className="flex flex-wrap gap-2">
            {badges.map(b => (
              <motion.span key={b} initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="text-xs px-3 py-1.5 rounded-full font-medium"
                style={{ background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' }}>
                {b}
              </motion.span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
