import { motion } from 'framer-motion';

const RISK_LEVELS = [
  { id: 'low',    emoji: '🛡️', label: 'Low Risk',    tagline: 'Steady & Safe',       volatility: '2–5% / yr',  example: 'Index Funds, Bonds',   color: '#16A34A', tint: '#F0FDF4', border: '#BBF7D0' },
  { id: 'medium', emoji: '⚖️', label: 'Medium Risk', tagline: 'Balanced Growth',     volatility: '8–15% / yr', example: 'REITs, Dividend Stocks', color: '#D97706', tint: '#FFFBEB', border: '#FDE68A' },
  { id: 'high',   emoji: '🚀', label: 'High Risk',   tagline: 'Aggressive Returns',  volatility: '15–30% / yr',example: 'Crypto, Growth Stocks', color: '#DC2626', tint: '#FEF2F2', border: '#FECACA' },
];

export default function RiskToggle({ value, onChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {RISK_LEVELS.map(risk => {
        const sel = value === risk.id;
        return (
          <motion.div key={risk.id}
            className={`risk-card ${sel ? 'selected' : ''}`}
            style={sel ? { borderColor: risk.color, background: risk.tint } : {}}
            onClick={() => onChange(risk.id)}
            whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
            <div className="text-2xl mb-2">{risk.emoji}</div>
            <div className="font-semibold text-sm mb-1" style={{ color: sel ? risk.color : 'var(--text-primary)' }}>
              {risk.label}
            </div>
            <div className="text-xs text-[var(--text-secondary)] mb-3">{risk.tagline}</div>
            <div className="text-xs space-y-1 border-t border-[var(--border)] pt-3">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Volatility</span>
                <span className="font-mono font-semibold text-[var(--text-primary)]">{risk.volatility}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--text-secondary)]">Example</span>
                <span className="text-right text-[var(--text-primary)]">{risk.example}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
