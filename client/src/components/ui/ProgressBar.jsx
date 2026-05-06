import { motion } from 'framer-motion';

export default function ProgressBar({ value = 0, max = 100, label, showValue = true, color = 'green', height = 6, className = '' }) {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);
  const colors = {
    green: '#16A34A',
    blue:  '#2563EB',
    amber: '#D97706',
    red:   '#DC2626',
  };

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between mb-1.5">
          {label && <span className="text-xs text-[var(--text-secondary)] font-medium">{label}</span>}
          {showValue && <span className="text-xs font-mono font-semibold" style={{ color: colors[color] }}>{Math.round(pct)}%</span>}
        </div>
      )}
      <div className="progress-track" style={{ height: `${height}px` }}>
        <motion.div
          className="progress-fill"
          style={{ background: colors[color] || colors.green }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
