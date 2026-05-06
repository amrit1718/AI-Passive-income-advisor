import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import PageTransition from './components/layout/PageTransition';
import ChatWidget from './components/chatbot/ChatWidget';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Recommendations from './pages/Recommendations';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import useStore from './store/useStore';

function Toast() {
  const { toast } = useStore();
  return (
    <div className={`toast ${toast ? 'show' : ''}`}>
      {toast}
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const { onboardingComplete, isAuthenticated, theme } = useStore();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  const isOnboarding = location.pathname === '/onboarding';
  const hideSidebarAndTopBar = isAuthPage || isOnboarding;

  return (
    <div className="flex min-h-screen">
      {!hideSidebarAndTopBar && <Sidebar />}

      <div className={`flex-1 flex flex-col min-h-screen ${!hideSidebarAndTopBar ? 'main-content' : ''}`}>
        {!hideSidebarAndTopBar && <TopBar />}

        <main className={`flex-1 ${hideSidebarAndTopBar ? '' : ''}`}>
          <AnimatePresence mode="wait">
            <PageTransition keyProp={location.pathname}>
              <Routes location={location}>
                <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to={onboardingComplete ? '/dashboard' : '/onboarding'} replace />} />
                <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to={onboardingComplete ? '/dashboard' : '/onboarding'} replace />} />
                
                <Route path="/onboarding" element={isAuthenticated ? <Onboarding /> : <Navigate to="/login" replace />} />
                <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />} />
                <Route path="/recommendations" element={isAuthenticated ? <Recommendations /> : <Navigate to="/login" replace />} />
                <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" replace />} />
                
                <Route path="*" element={<Navigate to={isAuthenticated ? (onboardingComplete ? '/dashboard' : '/onboarding') : '/login'} replace />} />
              </Routes>
            </PageTransition>
          </AnimatePresence>
        </main>
      </div>

      {!hideSidebarAndTopBar && <ChatWidget />}
      <Toast />
    </div>
  );
}

export default function App() {
  const { theme } = useStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
