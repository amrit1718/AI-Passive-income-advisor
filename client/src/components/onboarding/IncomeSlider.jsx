import { motion } from 'framer-motion';

function fmt(val, currency) {
  const s = currency === 'INR' ? '₹' : '$';
  if (val >= 100000 && currency === 'INR') return `${s}${(val/100000).toFixed(1)}L`;
  if (val >= 1000) return `${s}${(val/1000).toFixed(0)}K`;
  return `${s}${val.toLocaleString()}`;
}

export default function IncomeSlider({ label, value, onChange, min, max, step = 1000, currency = 'INR', hint }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-[var(--text-secondary)]">{label}</label>
        <motion.div key={value} initial={{ scale: 0.92, opacity: 0.7 }} animate={{ scale: 1, opacity: 1 }}
          className="font-mono text-lg font-bold" style={{ color: '#16A34A' }}>
          {fmt(value, currency)}
        </motion.div>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ background: `linear-gradient(to right, #16A34A ${pct}%, var(--border) ${pct}%)` }} />
      <div className="flex justify-between text-[11px] text-[var(--text-secondary)] font-mono">
        <span>{fmt(min, currency)}</span>
        <span>{fmt(max, currency)}</span>
      </div>
      {hint && <p className="text-xs text-[var(--text-secondary)]">{hint}</p>}
    </div>
  );
}
