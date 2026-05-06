import { Sun, Moon, Download, Menu, RefreshCw } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import useStore from '../../store/useStore';
import GlowButton from '../ui/GlowButton';
import { exportPDF } from '../../lib/pdfExport';

const PAGE_TITLES = {
  '/dashboard':       'Dashboard',
  '/recommendations': 'Strategies',
  '/profile':         'Profile',
  '/onboarding':      'Get Started',
};

export default function TopBar() {
  const { theme, toggleTheme, toggleSidebar, onboardingComplete, showToast } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const title = PAGE_TITLES[location.pathname] || 'AI Advisor';

  const handleExport = async () => {
    showToast('Generating PDF…');
    await exportPDF('pdf-export-root', 'passive-income-plan.pdf');
  };

  return (
    <header className="topbar">
      <div className="flex items-center gap-3">
        <button className="md:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)]" onClick={toggleSidebar}>
          <Menu size={20} />
        </button>
        <h1 className="font-semibold text-[var(--text-primary)] text-base">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        {onboardingComplete && location.pathname === '/dashboard' && (
          <GlowButton variant="outline" size="sm" onClick={handleExport} className="hidden sm:flex items-center gap-1.5">
            <Download size={13} /> Export PDF
          </GlowButton>
        )}
        {onboardingComplete && (
          <GlowButton variant="ghost" size="sm" onClick={() => navigate('/onboarding')} className="hidden sm:flex items-center gap-1.5">
            <RefreshCw size={13} /> Re-run
          </GlowButton>
        )}
        <button onClick={toggleTheme}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border)] hover:bg-[var(--bg-secondary)] transition-all">
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </header>
  );
}
