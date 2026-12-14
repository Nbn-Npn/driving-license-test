import { motion } from 'framer-motion';
import { BookOpen, Compass, LayoutGrid, TrendingUp } from 'lucide-react';
import { getUiStrings } from '../../data/i18n';
import { useAppStore } from '../../store/useAppStore';
import type { AppTab } from '../../types/app';

interface FloatingTabBarProps {
  activeTab: AppTab;
  onSelect: (tab: AppTab) => void;
  isRtl?: boolean;
}

export function FloatingTabBar({ activeTab, onSelect }: FloatingTabBarProps) {
  const { state } = useAppStore();
  const ui = getUiStrings(state.language);

  const TABS: { id: AppTab; label: string; icon: typeof LayoutGrid }[] = [
    { id: 'overview', label: ui.tabs.overview, icon: LayoutGrid },
    { id: 'theory', label: ui.tabs.theory, icon: BookOpen },
    { id: 'practice', label: ui.tabs.practice, icon: Compass },
    { id: 'progress', label: ui.tabs.progress, icon: TrendingUp },
  ];

  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 flex justify-center px-4"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 14px)' }}
    >
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto w-full max-w-[396px] rounded-full bg-white/95 backdrop-blur-xl border border-black/[0.08] gw-shadow-float p-1.5 flex items-center justify-between gap-1"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelect(tab.id)}
              className="relative flex-1 py-2 px-1 rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer"
            >
              {isActive && (
                <motion.span
                  layoutId="greenway-ios-tab-pill"
                  transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[#ECEBE9]"
                />
              )}
              <Icon
                className={`relative z-10 w-[19px] h-[19px] transition-colors ${
                  isActive ? 'text-[#0F503C]' : 'text-[#6E6D6B]'
                }`}
                strokeWidth={isActive ? 2.3 : 1.9}
              />
              <span
                className={`relative z-10 text-[10.5px] font-semibold tracking-tight leading-none ${
                  isActive ? 'text-[#1A1918]' : 'text-[#6E6D6B]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
