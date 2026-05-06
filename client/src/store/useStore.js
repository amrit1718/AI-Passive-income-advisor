import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      // ─── Theme ───
      theme: 'light',
      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        set({ theme: next });
      },

      // ─── Onboarding ───
      currentStep: 0,
      setStep: (step) => set({ currentStep: step }),
      onboardingComplete: false,

      // ─── Auth ───
      user: null,
      isAuthenticated: false,
      login: (userData) => {
        set({ 
          user: userData, 
          isAuthenticated: true,
          onboardingComplete: userData.onboardingComplete || false
        });
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
        get().resetAll();
      },

      userProfile: {
        monthlyIncome: 50000,
        currentSavings: 100000,
        monthlyInvestable: 10000,
        currency: 'INR',
        riskLevel: 'medium',
        timeHorizon: '1year',
        goals: [],
      },

      setUserProfile: (profile) =>
        set((state) => ({ userProfile: { ...state.userProfile, ...profile } })),

      completeOnboarding: () => set({ onboardingComplete: true, currentStep: 5 }),

      // ─── Recommendations ───
      recommendations: [],
      setRecommendations: (recs) => set({ recommendations: recs }),
      recommendationsLoading: false,
      setRecommendationsLoading: (v) => set({ recommendationsLoading: v }),

      viewedRecommendations: new Set(),
      markRecommendationViewed: (id) => {
        const state = get();
        if (!state.viewedRecommendations.has(id)) {
          const newSet = new Set(state.viewedRecommendations);
          newSet.add(id);
          set({ viewedRecommendations: newSet });
          get().addXP(10);
        }
      },

      // ─── Chat ───
      chatHistory: [],
      addChatMessage: (msg) =>
        set((state) => ({ chatHistory: [...state.chatHistory, msg] })),
      updateLastMessage: (content) =>
        set((state) => {
          const history = [...state.chatHistory];
          if (history.length > 0) {
            history[history.length - 1] = { ...history[history.length - 1], content };
          }
          return { chatHistory: history };
        }),
      clearChat: () => set({ chatHistory: [] }),

      // ─── XP & Gamification ───
      xp: 0,
      level: 1,
      badges: [],
      completedSteps: new Set(),

      addXP: (amount) => {
        set((state) => {
          const newXP = state.xp + amount;
          const newLevel = Math.floor(newXP / 200) + 1;
          const badges = [...state.badges];

          if (newXP >= 100 && !badges.includes('First Steps 🌱')) {
            badges.push('First Steps 🌱');
          }
          if (newXP >= 200 && !badges.includes('Financial Explorer 🗺️')) {
            badges.push('Financial Explorer 🗺️');
          }
          if (newXP >= 400 && !badges.includes('Risk Analyst 🧠')) {
            badges.push('Risk Analyst 🧠');
          }
          if (newXP >= 600 && !badges.includes('Wealth Builder 💎')) {
            badges.push('Wealth Builder 💎');
          }

          return { xp: newXP, level: newLevel, badges };
        });
      },

      toggleStep: (stepId) => {
        set((state) => {
          const steps = new Set(state.completedSteps);
          if (steps.has(stepId)) {
            steps.delete(stepId);
          } else {
            steps.add(stepId);
            state.addXP(15);
          }
          return { completedSteps: steps };
        });
      },

      // ─── Sidebar ───
      sidebarOpen: false,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (v) => set({ sidebarOpen: v }),

      // ─── Toast ───
      toast: null,
      showToast: (msg) => {
        set({ toast: msg });
        setTimeout(() => set({ toast: null }), 3000);
      },

      // ─── Reset ───
      resetAll: () =>
        set({
          theme: 'light',
          currentStep: 0,
          onboardingComplete: false,
          userProfile: {
            monthlyIncome: 50000,
            currentSavings: 100000,
            monthlyInvestable: 10000,
            currency: 'INR',
            riskLevel: 'medium',
            timeHorizon: '1year',
            goals: [],
          },
          recommendations: [],
          chatHistory: [],
          xp: 0,
          level: 1,
          badges: [],
          completedSteps: new Set(),
          viewedRecommendations: new Set(),
          user: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'ai-passive-income-store',
      version: 2,
      migrate: (persisted) => ({
        ...persisted,
        theme: 'light', // Force light theme on migration
      }),
      partialize: (state) => ({
        theme: state.theme,
        userProfile: state.userProfile,
        onboardingComplete: state.onboardingComplete,
        recommendations: state.recommendations,
        chatHistory: state.chatHistory,
        xp: state.xp,
        level: state.level,
        badges: state.badges,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useStore;
