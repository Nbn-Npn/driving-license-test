import { motion } from 'framer-motion';
import { BookOpen, Compass, LayoutGrid, TrendingUp } from 'lucide-react';
import type { AppTab } from '../../types/app';

interface FloatingTabBarProps {
  activeTab: AppTab;
  onSelect: (tab: AppTab) => void;
  isRtl?: boolean;
}

const TABS: { id: AppTab; label: string; labelHe: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', labelHe: 'ראשי', icon: LayoutGrid },
  { id: 'theory', label: 'Theory', labelHe: 'תאוריה', icon: BookOpen },
  { id: 'practice', label: 'Practice', labelHe: 'תרגול', icon: Compass },
  { id: 'progress', label: 'My Progress', labelHe: 'התקדמות', icon: TrendingUp },
];

export function FloatingTabBar({ activeTab, onSelect, isRtl = false }: FloatingTabBarProps) {
  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 flex justify-center px-4"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 16px)' }}
    >
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto w-full max-w-[396px] rounded-full bg-white/88 backdrop-blur-xl border border-black/[0.06] gw-shadow-float p-1.5 flex items-center justify-between gap-1"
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
                {isRtl ? tab.labelHe : tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
