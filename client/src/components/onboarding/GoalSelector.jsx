import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const GOALS = [
  { id: 'wealth',     emoji: '💎', label: 'Wealth Building',  desc: 'Grow net worth long-term' },
  { id: 'income',     emoji: '💰', label: 'Side Income',      desc: 'Supplement monthly salary' },
  { id: 'retirement', emoji: '🌅', label: 'Early Retirement', desc: 'Financial freedom by 40–50' },
  { id: 'freedom',    emoji: '🦅', label: 'Fin. Freedom',     desc: 'Never work for money again' },
  { id: 'emergency',  emoji: '🛡️', label: 'Emergency Fund',   desc: 'Build a safety net first' },
  { id: 'education',  emoji: '🎓', label: 'Education Fund',   desc: 'Save for learning & growth' },
];

export default function GoalSelector({ value = [], onChange }) {
  const toggle = id => onChange(value.includes(id) ? value.filter(g => g !== id) : [...value, id]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {GOALS.map((goal, i) => {
        const sel = value.includes(goal.id);
        return (
          <motion.div key={goal.id}
            className={`goal-chip ${sel ? 'selected' : ''}`}
            onClick={() => toggle(goal.id)}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
            <div className="text-xl mb-1.5">{goal.emoji}</div>
            <div className={`text-sm font-semibold mb-0.5 ${sel ? 'text-[var(--green)]' : 'text-[var(--text-primary)]'}`}>
              {goal.label}
            </div>
            <div className="text-[11px] text-[var(--text-secondary)]">{goal.desc}</div>
            {sel && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center"
                style={{ background: '#16A34A' }}>
                <Check size={9} color="#fff" strokeWidth={3} />
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
