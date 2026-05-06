import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const STEPS = ['Income', 'Risk', 'Timeline', 'Goals', 'Review'];

export default function StepIndicator({ currentStep }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {STEPS.map((label, i) => {
        const done   = i < currentStep;
        const active = i === currentStep;
        return (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <motion.div className={`step-dot ${active ? 'active' : done ? 'completed' : ''}`}
                animate={active ? { scale: [1, 1.08, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}>
                {done ? <Check size={13} strokeWidth={3} /> : <span>{i + 1}</span>}
              </motion.div>
              <span className={`text-[10px] font-medium hidden sm:block ${active ? 'text-[var(--green)]' : 'text-[var(--text-secondary)]'}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="w-8 sm:w-12 h-[2px] mx-1 mb-4 rounded overflow-hidden bg-[var(--border)]">
                <motion.div className="h-full" style={{ background: '#16A34A' }}
                  initial={{ width: 0 }} animate={{ width: done ? '100%' : '0%' }}
                  transition={{ duration: 0.4 }} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
