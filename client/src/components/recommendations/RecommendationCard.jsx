import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Building2, Package, Link, Play, Coins, Users, BarChart3,
         ChevronDown, ChevronUp, ExternalLink, Clock, Target, Zap } from 'lucide-react';
import Badge from '../ui/Badge';
import { categoryConfig } from '../../data/strategies';
import useStore from '../../store/useStore';

const CATEGORY_ICONS = {
  stocks: TrendingUp, realestate: Building2, digital: Package,
  affiliate: Link, content: Play, crypto: Coins, lending: Users, bonds: BarChart3,
};

function MatchRing({ score }) {
  const r = 20, circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 80 ? '#16A34A' : score >= 60 ? '#D97706' : '#DC2626';
  return (
    <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
      <svg width="48" height="48" viewBox="0 0 48 48" className="-rotate-90">
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--border)" strokeWidth="3.5" />
        <motion.circle cx="24" cy="24" r={r} fill="none" stroke={color} strokeWidth="3.5"
          strokeLinecap="round" strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }} />
      </svg>
      <span className="absolute text-[11px] font-bold font-mono" style={{ color }}>{score}</span>
    </div>
  );
}

function EffortDots({ level }) {
  const filled = { passive: 1, 'semi-passive': 2, active: 3 }[level] || 1;
  return (
    <div className="flex gap-1 items-center">
      {[1,2,3].map(i => (
        <div key={i} className="w-2 h-2 rounded-full" style={{ background: i <= filled ? '#16A34A' : 'var(--border)' }} />
      ))}
      <span className="text-[10px] text-[var(--text-secondary)] ml-1 capitalize">{level}</span>
    </div>
  );
}

export default function RecommendationCard({ rec, index }) {
  const [expanded, setExpanded] = useState(false);
  const { markRecommendationViewed, userProfile } = useStore();
  const sym = userProfile.currency === 'INR' ? '₹' : '$';
  const cat = categoryConfig[rec.category] || categoryConfig.stocks;
  const Icon = CATEGORY_ICONS[rec.category] || TrendingUp;

  const handleExpand = () => {
    setExpanded(e => !e);
    if (!expanded) markRecommendationViewed(rec.id);
  };

  return (
    <motion.div className="rec-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}>
      {/* Top category bar */}
      <div className="h-1 w-full" style={{ background: cat.color }} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: cat.bg }}>
              <Icon size={16} style={{ color: cat.color }} />
            </div>
            <div>
              <div className="font-semibold text-sm text-[var(--text-primary)] leading-tight">{rec.title}</div>
              <Badge variant={rec.riskLevel} className="mt-1" />
            </div>
          </div>
          <MatchRing score={rec.matchScore} />
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">{rec.description}</p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div className="p-3 rounded-xl" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            <div className="text-[10px] text-[var(--text-secondary)] mb-1 flex items-center gap-1"><Target size={10}/> Monthly Return</div>
            <div className="font-mono font-bold text-sm" style={{ color: '#16A34A' }}>
              {sym}{rec.monthlyReturn?.min?.toLocaleString()} – {sym}{rec.monthlyReturn?.max?.toLocaleString()}
            </div>
          </div>
          <div className="p-3 rounded-xl" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            <div className="text-[10px] text-[var(--text-secondary)] mb-1 flex items-center gap-1"><TrendingUp size={10}/> Annual ROI</div>
            <div className="font-mono font-bold text-sm text-[var(--text-primary)]">
              {rec.annualROI?.min}% – {rec.annualROI?.max}%
            </div>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1 text-[11px] text-[var(--text-secondary)]">
            <Clock size={11}/> {rec.timeToFirstReturn}
          </div>
          <EffortDots level={rec.effortLevel} />
        </div>

        {/* Expand button */}
        <button onClick={handleExpand}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--green)] hover:border-[var(--green-border)] hover:bg-[var(--green-tint)]">
          {expanded ? <><ChevronUp size={13}/> Show Less</> : <><ChevronDown size={13}/> Learn More</>}
        </button>

        {/* Expanded */}
        <AnimatePresence>
          {expanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
              <div className="pt-4 border-t border-[var(--border)] mt-4 space-y-4">
                <div>
                  <div className="text-[11px] text-[var(--text-secondary)] mb-1">Startup Cost</div>
                  <div className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {sym}{rec.startupCost?.min?.toLocaleString()} – {sym}{rec.startupCost?.max?.toLocaleString()}
                  </div>
                </div>
                {rec.steps?.length > 0 && (
                  <div>
                    <div className="text-[11px] font-semibold text-[var(--text-primary)] mb-2 flex items-center gap-1.5">
                      <Zap size={11} style={{ color: '#16A34A' }}/> Action Steps
                    </div>
                    <ol className="space-y-2">
                      {rec.steps.map((s, i) => (
                        <li key={i} className="flex gap-2 text-xs text-[var(--text-secondary)]">
                          <span className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-[9px] font-bold"
                            style={{ background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' }}>{i+1}</span>
                          {s}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
                {rec.resources?.length > 0 && (
                  <div>
                    <div className="text-[11px] font-semibold text-[var(--text-primary)] mb-2">Resources</div>
                    <div className="flex flex-wrap gap-2">
                      {rec.resources.map(r => (
                        <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] px-3 py-1 rounded-full border border-[var(--border)] text-[var(--green)] hover:border-[#16A34A] hover:bg-[var(--green-tint)] transition-all">
                          {r.name} <ExternalLink size={9}/>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
