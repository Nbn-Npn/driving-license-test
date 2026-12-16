import { App as CapApp } from '@capacitor/app';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GoalSheet } from './components/modals/GoalSheet';
import { PaywallSheet } from './components/modals/PaywallSheet';
import { ProfileSheet } from './components/modals/ProfileSheet';
import { BottomSheet } from './components/ui/BottomSheet';
import { ToastHost } from './components/ui/Controls';
import { FloatingTabBar } from './components/ui/FloatingTabBar';
import { GreenWayLogo } from './components/ui/Icons3D';
import { getUiStrings } from './data/i18n';
import { HazardListScreen, HazardPlayerScreen } from './screens/HazardPlayerScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { OverviewScreen } from './screens/OverviewScreen';
import { PracticeScreen } from './screens/PracticeScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { QuizScreen } from './screens/QuizScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { TestOptionsScreen } from './screens/TestOptionsScreen';
import { TheoryLessonScreen } from './screens/TheoryLessonScreen';
import { RoadSignsScreen, TheoryScreen, TheoryTopicsScreen } from './screens/TheoryScreen';
import { AppProvider, useAppStore } from './store/useAppStore';
import type { ActiveRoute, AppTab } from './types/app';

const TAB_ORDER: AppTab[] = ['overview', 'theory', 'practice', 'progress'];

function GreenWayShell() {
  const { state, country, isRtl, updateProfile } = useAppStore();
  const [route, setRoute] = useState<ActiveRoute>({ name: 'tab', tab: 'overview' });
  const [showOnboardingOverride, setShowOnboardingOverride] = useState(false);
  const [swipeDir, setSwipeDir] = useState<number>(0);

  const [profileSheetOpen, setProfileSheetOpen] = useState(false);
  const [paywallSheetOpen, setPaywallSheetOpen] = useState(false);
  const [goalSheetOpen, setGoalSheetOpen] = useState(false);
  const [quitSheetOpen, setQuitSheetOpen] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const showOnboarding = !state.profile.onboardingDone || showOnboardingOverride;
  const currentTab: AppTab = route.name === 'tab' ? route.tab : 'practice';
  const showTabBar = !showOnboarding && route.name === 'tab';
  const ui = getUiStrings(state.language);

  useEffect(() => {
    document.title = `Driving License Test - ${country.name}`;
  }, [country.name]);

  const goTab = useCallback(
    (tab: AppTab) => {
      if (route.name === 'tab') {
        const prevIdx = TAB_ORDER.indexOf(route.tab);
        const nextIdx = TAB_ORDER.indexOf(tab);
        setSwipeDir(nextIdx >= prevIdx ? 1 : -1);
      } else {
        setSwipeDir(0);
      }
      setRoute({ name: 'tab', tab });
    },
    [route],
  );

  // Android Hardware Back Button Handler
  useEffect(() => {
    let listenerHandle: { remove: () => Promise<void> } | null = null;

    const handleBack = () => {
      if (quitSheetOpen) {
        setQuitSheetOpen(false);
        return;
      }
      if (profileSheetOpen) {
        setProfileSheetOpen(false);
        return;
      }
      if (paywallSheetOpen) {
        setPaywallSheetOpen(false);
        return;
      }
      if (goalSheetOpen) {
        setGoalSheetOpen(false);
        return;
      }

      if (showOnboarding) {
        setQuitSheetOpen(true);
        return;
      }

      switch (route.name) {
        case 'theory-lesson':
        case 'theory-smart-review':
        case 'theory-topics':
        case 'road-signs':
          goTab('theory');
          return;
        case 'practice-topics':
        case 'results':
        case 'hazard-list':
          goTab('practice');
          return;
        case 'test-options':
          goTab(route.topicId === 'mock' ? 'overview' : 'practice');
          return;
        case 'quiz':
          goTab(route.session.mode === 'exam' ? 'overview' : 'practice');
          return;
        case 'hazard-player':
          setRoute({ name: 'hazard-list' });
          return;
        case 'tab':
          if (route.tab !== 'overview') {
            goTab('overview');
          } else {
            setQuitSheetOpen(true);
          }
          return;
      }
    };

    CapApp.addListener('backButton', handleBack)
      .then((handle) => {
        listenerHandle = handle;
      })
      .catch(() => {
        // Running in web browser without Capacitor native bridge
      });

    return () => {
      if (listenerHandle) {
        void listenerHandle.remove();
      }
    };
  }, [
    route,
    showOnboarding,
    quitSheetOpen,
    profileSheetOpen,
    paywallSheetOpen,
    goalSheetOpen,
    goTab,
  ]);

  // Horizontal Swipe Between Root Tabs
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!showTabBar || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!showTabBar || !touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) < 38 || Math.abs(dx) < Math.abs(dy) * 1.15) return;
    const idx = TAB_ORDER.indexOf(currentTab);
    const step = isRtl ? (dx > 0 ? 1 : -1) : dx < 0 ? 1 : -1;
    const nextIdx = idx + step;
    if (nextIdx >= 0 && nextIdx < TAB_ORDER.length) {
      goTab(TAB_ORDER[nextIdx]);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#EAEAE6] flex flex-col items-center justify-center sm:py-6 sm:px-4">
      {/* Compact non-intrusive Desktop Studio Header outside mobile canvas */}
      <div className="hidden sm:flex w-full max-w-[430px] items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <GreenWayLogo className="w-7 h-7 shrink-0" />
          <span className="text-[12.5px] font-extrabold text-[#1A1918] truncate">
            Driving License Test - {country.name}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-white/80 text-[12px] font-bold text-[#1A1918]">
          {country.flag} {country.authority}
        </div>
      </div>

      {/* Mobile Viewport Frame */}
      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full max-w-[430px] h-[100dvh] sm:min-h-[600px] sm:h-[min(844px,calc(100vh-88px))] bg-[#F7F7F5] sm:rounded-[40px] sm:border-[6px] sm:border-[#1A1918] sm:shadow-2xl overflow-hidden flex flex-col"
      >
        <ToastHost />

        {/* Scrollable Screen Container */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {showOnboarding ? (
            <OnboardingScreen
              onDone={() => {
                setShowOnboardingOverride(false);
                updateProfile({ onboardingDone: true });
                goTab('overview');
              }}
            />
          ) : (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={route.name === 'tab' ? `tab-${route.tab}` : route.name}
                initial={{ opacity: 0.7, x: route.name === 'tab' ? swipeDir * 24 : 0, y: route.name === 'tab' ? 0 : 6 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: route.name === 'tab' ? -swipeDir * 16 : 0, y: route.name === 'tab' ? 0 : -4 }}
                transition={{ duration: 0.14, ease: [0.2, 0.9, 0.3, 1] }}
                className="min-h-full"
              >
                {route.name === 'tab' && route.tab === 'overview' && (
                  <OverviewScreen
                    onNavigate={setRoute}
                    onOpenProfile={() => setProfileSheetOpen(true)}
                    onOpenGoal={() => setGoalSheetOpen(true)}
                    onOpenPaywall={() => setPaywallSheetOpen(true)}
                  />
                )}

                {route.name === 'tab' && route.tab === 'theory' && (
                  <TheoryScreen
                    onNavigate={setRoute}
                    onOpenProfile={() => setProfileSheetOpen(true)}
                  />
                )}

                {route.name === 'tab' && route.tab === 'practice' && (
                  <PracticeScreen
                    onNavigate={setRoute}
                    onOpenProfile={() => setProfileSheetOpen(true)}
                    onOpenPaywall={() => setPaywallSheetOpen(true)}
                  />
                )}

                {route.name === 'tab' && route.tab === 'progress' && (
                  <ProgressScreen
                    onOpenProfile={() => setProfileSheetOpen(true)}
                  />
                )}

                {route.name === 'theory-topics' && (
                  <TheoryTopicsScreen onBack={() => goTab('theory')} onNavigate={setRoute} mode="theory" />
                )}

                {route.name === 'practice-topics' && (
                  <TheoryTopicsScreen onBack={() => goTab('practice')} onNavigate={setRoute} mode="practice" />
                )}

                {route.name === 'theory-lesson' && (
                  <TheoryLessonScreen
                    topicId={route.topicId}
                    onBack={() => goTab('theory')}
                    onNavigate={setRoute}
                  />
                )}

                {route.name === 'theory-smart-review' && (
                  <TheoryLessonScreen
                    smartReview
                    onBack={() => goTab('theory')}
                    onNavigate={setRoute}
                  />
                )}

                {route.name === 'road-signs' && (
                  <RoadSignsScreen
                    onBack={() => goTab('theory')}
                    onStartSignsQuiz={() =>
                      setRoute({ name: 'test-options', topicId: 'signs' })
                    }
                    onSwitchToCards={() =>
                      setRoute({ name: 'theory-lesson', topicId: 'signs' })
                    }
                  />
                )}

                {route.name === 'test-options' && (
                  <TestOptionsScreen
                    topicId={route.topicId}
                    onBack={() => goTab(route.topicId === 'mock' ? 'overview' : 'practice')}
                    onNavigate={setRoute}
                  />
                )}

                {route.name === 'quiz' && (
                  <QuizScreen
                    initialSession={route.session}
                    onExit={() => goTab(route.session.mode === 'exam' ? 'overview' : 'practice')}
                    onComplete={(result) => setRoute({ name: 'results', result })}
                  />
                )}

                {route.name === 'results' && (
                  <ResultsScreen
                    result={route.result}
                    onBackHome={() => goTab('overview')}
                    onRestart={() =>
                      setRoute({ name: 'test-options', topicId: route.result.topicId })
                    }
                    onNextTest={() =>
                      setRoute({ name: 'test-options', topicId: 'random' })
                    }
                    onOpenHazard={() => setRoute({ name: 'hazard-list' })}
                  />
                )}

                {route.name === 'hazard-list' && (
                  <HazardListScreen
                    onBack={() => goTab('practice')}
                    onNavigate={setRoute}
                  />
                )}

                {route.name === 'hazard-player' && (
                  <HazardPlayerScreen
                    clipId={route.clipId}
                    onBack={() => setRoute({ name: 'hazard-list' })}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Floating iOS Capsule Bottom Tab Bar */}
        {showTabBar && (
          <FloatingTabBar activeTab={currentTab} onSelect={goTab} isRtl={isRtl} />
        )}

        {/* iOS Bottom Sheets */}
        <ProfileSheet
          open={profileSheetOpen}
          onClose={() => setProfileSheetOpen(false)}
          onOpenPaywall={() => setPaywallSheetOpen(true)}
          onRestartOnboarding={() => setShowOnboardingOverride(true)}
        />
        <PaywallSheet
          open={paywallSheetOpen}
          onClose={() => setPaywallSheetOpen(false)}
        />
        <GoalSheet open={goalSheetOpen} onClose={() => setGoalSheetOpen(false)} />

        {/* Quit App Confirmation Sheet (Android Back on Home) */}
        <BottomSheet
          open={quitSheetOpen}
          onClose={() => setQuitSheetOpen(false)}
          title={ui.quitTitle}
          subtitle={ui.quitSubtitle}
        >
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => setQuitSheetOpen(false)}
              className="w-full py-3.5 rounded-full bg-[#1A1918] text-white text-[15px] font-bold cursor-pointer"
            >
              {ui.stayInApp}
            </button>
            <button
              type="button"
              onClick={() => {
                setQuitSheetOpen(false);
                void CapApp.exitApp();
              }}
              className="w-full py-3.5 rounded-full bg-[#FDECEC] text-[#DC2626] text-[15px] font-bold cursor-pointer"
            >
              {ui.exitApp}
            </button>
          </div>
        </BottomSheet>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <GreenWayShell />
      </AppProvider>
    </MotionConfig>
  );
}
