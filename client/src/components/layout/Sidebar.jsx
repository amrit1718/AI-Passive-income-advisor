import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Lightbulb, User, TrendingUp, X, Zap, LogOut } from 'lucide-react';
import useStore from '../../store/useStore';
import ProgressBar from '../ui/ProgressBar';

const NAV = [
  { to: '/dashboard',       icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/recommendations', icon: Lightbulb,        label: 'Strategies' },
  { to: '/profile',         icon: User,             label: 'Profile' },
];

const XP_PER_LEVEL = 200;

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, xp, level, badges, logout } = useStore();
  const navigate = useNavigate();
  const xpInLevel = xp % XP_PER_LEVEL;
  const xpPct = (xpInLevel / XP_PER_LEVEL) * 100;

  return (
    <>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div className="fixed inset-0 bg-black/30 z-30 md:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)} />
        )}
      </AnimatePresence>

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="px-5 py-5 border-b border-[var(--border)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#16A34A' }}>
                <TrendingUp size={15} color="#fff" />
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)] text-sm">Wealth AI</div>
                <div className="text-[10px] text-[var(--text-secondary)]">Income Advisor</div>
              </div>
            </div>
            <button className="md:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              onClick={() => setSidebarOpen(false)}>
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}>
              <Icon size={16} className="nav-icon flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* XP */}
        <div className="px-4 pb-5 border-t border-[var(--border)] pt-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Zap size={12} style={{ color: '#16A34A' }} />
              <span className="text-xs font-semibold text-[var(--text-primary)]">Level {level}</span>
            </div>
            <span className="font-mono text-[11px] font-semibold" style={{ color: '#16A34A' }}>{xp} XP</span>
          </div>
          <ProgressBar value={xpInLevel} max={XP_PER_LEVEL} showValue={false} height={5} />
          <div className="text-[10px] text-[var(--text-secondary)] mt-1.5">{XP_PER_LEVEL - xpInLevel} XP to Level {level + 1}</div>
          {badges.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {badges.slice(0, 3).map(b => (
                <span key={b} className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                  style={{ background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' }}>{b}</span>
              ))}
            </div>
          )}
        </div>

        {/* Logout */}
        <div className="px-3 pb-4">
          <button onClick={() => { logout(); navigate('/login'); setSidebarOpen(false); }}
            className="nav-item w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
