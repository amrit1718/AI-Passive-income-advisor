import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';

export default function StatCard({ icon: Icon, label, value, prefix = '', suffix = '', color = '#16A34A', delay = 0, sub }) {
  const animated = useCountUp(typeof value === 'number' ? value : 0, 1600, delay * 150);
  const display = typeof value === 'number' ? animated : value;

  return (
    <motion.div className="stat-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.08 }}>
      <div className="flex items-start justify-between mb-4">
        <div className="icon-green" style={{ background: `${color}18`, color }}>
          <Icon size={17} />
        </div>
      </div>
      <div className="font-mono text-2xl font-bold mb-1 text-[var(--text-primary)]">
        {prefix}{typeof display === 'number' ? display.toLocaleString() : display}{suffix}
      </div>
      <div className="text-sm text-[var(--text-secondary)] font-medium">{label}</div>
      {sub && <div className="text-xs text-[var(--text-secondary)] mt-1 opacity-70">{sub}</div>}
    </motion.div>
  );
}
