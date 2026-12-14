import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CountrySwitcherSheet } from './components/modals/CountrySwitcherSheet';
import { GoalSheet } from './components/modals/GoalSheet';
import { PaywallSheet } from './components/modals/PaywallSheet';
import { ProfileSheet } from './components/modals/ProfileSheet';
import { ToastHost } from './components/ui/Controls';
import { FloatingTabBar } from './components/ui/FloatingTabBar';
import { GreenWayLogo } from './components/ui/Icons3D';
import { COUNTRY_LIST } from './data/countries';
import { HazardListScreen, HazardPlayerScreen } from './screens/HazardPlayerScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { OverviewScreen } from './screens/OverviewScreen';
import { PracticeScreen } from './screens/PracticeScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { QuizScreen } from './screens/QuizScreen';
import { TestOptionsScreen } from './screens/TestOptionsScreen';
import { RoadSignsScreen, TheoryScreen, TheoryTopicsScreen } from './screens/TheoryScreen';
import { AppProvider, useAppStore } from './store/useAppStore';
import type { ActiveRoute, AppTab } from './types/app';

function GreenWayShell() {
  const { state, country, isRtl, setCountry, updateProfile } = useAppStore();
  const [route, setRoute] = useState<ActiveRoute>({ name: 'tab', tab: 'overview' });
  const [showOnboardingOverride, setShowOnboardingOverride] = useState(false);

  const [countrySheetOpen, setCountrySheetOpen] = useState(false);
  const [profileSheetOpen, setProfileSheetOpen] = useState(false);
  const [paywallSheetOpen, setPaywallSheetOpen] = useState(false);
  const [goalSheetOpen, setGoalSheetOpen] = useState(false);

  const showOnboarding = !state.profile.onboardingDone || showOnboardingOverride;
  const currentTab: AppTab = route.name === 'tab' ? route.tab : 'practice';
  const showTabBar = !showOnboarding && route.name === 'tab';

  useEffect(() => {
    document.title = `Driving License Test - ${country.name}`;
  }, [country.name]);

  const goTab = (tab: AppTab) => setRoute({ name: 'tab', tab });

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
        <div className="flex items-center gap-1">
          {COUNTRY_LIST.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCountry(c.code)}
              title={c.name}
              className={`px-2 py-1 rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
                country.code === c.code
                  ? 'bg-[#1A1918] text-white'
                  : 'bg-white/75 text-[#6E6D6B] hover:bg-white'
              }`}
            >
              {c.flag} {c.code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Viewport Frame */}
      <main className="relative w-full max-w-[430px] min-h-screen sm:min-h-[600px] sm:h-[min(844px,calc(100vh-88px))] bg-[#F7F7F5] sm:rounded-[40px] sm:border-[6px] sm:border-[#1A1918] sm:shadow-2xl overflow-hidden flex flex-col">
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
            <AnimatePresence mode="wait">
              <motion.div
                key={route.name === 'tab' ? `tab-${route.tab}` : route.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
                className="min-h-full"
              >
                {route.name === 'tab' && route.tab === 'overview' && (
                  <OverviewScreen
                    onNavigate={setRoute}
                    onOpenCountry={() => setCountrySheetOpen(true)}
                    onOpenProfile={() => setProfileSheetOpen(true)}
                    onOpenGoal={() => setGoalSheetOpen(true)}
                    onOpenPaywall={() => setPaywallSheetOpen(true)}
                  />
                )}

                {route.name === 'tab' && route.tab === 'theory' && (
                  <TheoryScreen
                    onNavigate={setRoute}
                    onOpenCountry={() => setCountrySheetOpen(true)}
                    onOpenProfile={() => setProfileSheetOpen(true)}
                  />
                )}

                {route.name === 'tab' && route.tab === 'practice' && (
                  <PracticeScreen
                    onNavigate={setRoute}
                    onOpenCountry={() => setCountrySheetOpen(true)}
                    onOpenProfile={() => setProfileSheetOpen(true)}
                    onOpenPaywall={() => setPaywallSheetOpen(true)}
                  />
                )}

                {route.name === 'tab' && route.tab === 'progress' && (
                  <ProgressScreen
                    onOpenCountry={() => setCountrySheetOpen(true)}
                    onOpenProfile={() => setProfileSheetOpen(true)}
                  />
                )}

                {route.name === 'theory-topics' && (
                  <TheoryTopicsScreen onBack={() => goTab('theory')} onNavigate={setRoute} />
                )}

                {route.name === 'road-signs' && (
                  <RoadSignsScreen
                    onBack={() => goTab('theory')}
                    onStartSignsQuiz={() =>
                      setRoute({ name: 'test-options', topicId: 'signs' })
                    }
                  />
                )}

                {route.name === 'test-options' && (
                  <TestOptionsScreen
                    topicId={route.topicId}
                    onBack={() => goTab('practice')}
                    onNavigate={setRoute}
                  />
                )}

                {route.name === 'quiz' && (
                  <QuizScreen
                    initialSession={route.session}
                    onExit={() => goTab('practice')}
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
        <CountrySwitcherSheet
          open={countrySheetOpen}
          onClose={() => setCountrySheetOpen(false)}
        />
        <ProfileSheet
          open={profileSheetOpen}
          onClose={() => setProfileSheetOpen(false)}
          onOpenPaywall={() => setPaywallSheetOpen(true)}
          onOpenCountry={() => setCountrySheetOpen(true)}
          onRestartOnboarding={() => setShowOnboardingOverride(true)}
        />
        <PaywallSheet
          open={paywallSheetOpen}
          onClose={() => setPaywallSheetOpen(false)}
        />
        <GoalSheet open={goalSheetOpen} onClose={() => setGoalSheetOpen(false)} />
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
