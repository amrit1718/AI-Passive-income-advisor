import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lightbulb, RefreshCw } from 'lucide-react';
import RecommendationGrid from '../components/recommendations/RecommendationGrid';
import GlowButton from '../components/ui/GlowButton';
import useStore from '../store/useStore';
import { useRecommendations } from '../hooks/useAI';

export default function Recommendations() {
  const navigate = useNavigate();
  const { recommendations, onboardingComplete, userProfile } = useStore();
  const { generate, loading } = useRecommendations();
  const sym = userProfile.currency === 'INR' ? '₹' : '$';

  return (
    <div className="page-wrapper space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Lightbulb size={14} style={{ color: '#16A34A' }} />
            <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">AI-Generated</span>
          </div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Your Passive Income Strategies</h2>
          {recommendations.length > 0 && (
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              {recommendations.length} strategies · {sym}{userProfile.monthlyInvestable.toLocaleString()}/month · {userProfile.riskLevel} risk
            </p>
          )}
        </div>
        {onboardingComplete && (
          <GlowButton variant="outline" onClick={() => generate(userProfile)} disabled={loading}
            className="flex items-center gap-2 self-start sm:self-auto">
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Generating…' : 'Regenerate'}
          </GlowButton>
        )}
      </motion.div>

      <RecommendationGrid recommendations={recommendations} loading={loading} />
    </div>
  );
}
