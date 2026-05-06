import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import RecommendationCard from './RecommendationCard';
import { SkeletonCard } from '../ui/Skeleton';
import GlowButton from '../ui/GlowButton';
import { SortAsc } from 'lucide-react';

const CATEGORIES = ['All','stocks','realestate','digital','crypto','content','lending'];
const SORT_OPTIONS = [
  { id: 'match',  label: 'Match Score' },
  { id: 'roi',    label: 'Best ROI' },
  { id: 'risk',   label: 'Lowest Risk' },
  { id: 'effort', label: 'Most Passive' },
];

export default function RecommendationGrid({ recommendations, loading }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [sort,   setSort]   = useState('match');

  const filtered = recommendations
    .filter(r => filter === 'All' || r.category === filter)
    .sort((a, b) => {
      if (sort === 'match')  return b.matchScore - a.matchScore;
      if (sort === 'roi')    return (b.annualROI?.max || 0) - (a.annualROI?.max || 0);
      if (sort === 'risk')   return ['low','medium','high'].indexOf(a.riskLevel) - ['low','medium','high'].indexOf(b.riskLevel);
      if (sort === 'effort') return ['passive','semi-passive','active'].indexOf(a.effortLevel) - ['passive','semi-passive','active'].indexOf(b.effortLevel);
      return 0;
    });

  if (loading) return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );

  if (!recommendations.length) return (
    <div className="card p-16 text-center">
      <div className="text-5xl mb-4">🎯</div>
      <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">No strategies yet</h3>
      <p className="text-sm text-[var(--text-secondary)] mb-6">Complete your profile to get AI-powered recommendations</p>
      <GlowButton onClick={() => navigate('/onboarding')}>Get Started</GlowButton>
    </div>
  );

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <motion.button key={cat} onClick={() => setFilter(cat)} whileTap={{ scale: 0.95 }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all capitalize ${
                filter === cat
                  ? 'border-[#16A34A] bg-[#F0FDF4] text-[#16A34A]'
                  : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-gray-300'
              }`}>
              {cat}
            </motion.button>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:ml-auto">
          <SortAsc size={13} className="text-[var(--text-secondary)]" />
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="text-xs border border-[var(--border)] text-[var(--text-primary)] rounded-lg px-3 py-1.5 outline-none cursor-pointer"
            style={{ background: 'var(--bg-card)' }}>
            {SORT_OPTIONS.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((rec, i) => <RecommendationCard key={rec.id} rec={rec} index={i} />)}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-sm text-[var(--text-secondary)]">No strategies match this filter.</div>
      )}
    </div>
  );
}
