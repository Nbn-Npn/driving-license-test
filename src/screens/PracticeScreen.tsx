import { Bookmark, ChevronRight, Lock, RotateCcw, Shuffle, Zap } from 'lucide-react';
import { TOPICS } from '../data/countries';
import { HAZARD_CLIPS } from '../data/hazardClips';
import { getUiStrings } from '../data/i18n';
import { getQuestionsForCountry } from '../data/questions';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute } from '../types/app';
import { TopHeader } from '../components/ui/Controls';
import { BookStack3D, VideoClapper3D } from '../components/ui/Icons3D';

export function PracticeScreen({
  onNavigate,
  onOpenProfile,
  onOpenPaywall,
}: {
  onNavigate: (route: ActiveRoute) => void;
  onOpenProfile: () => void;
  onOpenPaywall: () => void;
}) {
  const { state, country, isRtl } = useAppStore();
  const ui = getUiStrings(state.language);
  const questions = getQuestionsForCountry(country);
  const seenCount = questions.filter((q) => (state.questionStats[q.id]?.seen ?? 0) > 0).length;
  const theoryPct = Math.round((seenCount / Math.max(1, questions.length)) * 100);

  const completedClips = Object.keys(state.hazardScores).length;
  const hazardPct = Math.round((completedClips / HAZARD_CLIPS.length) * 100);

  const mistakeCount = questions.filter((q) => {
    const st = state.questionStats[q.id];
    return st && st.incorrect > 0 && st.lastCorrect === false;
  }).length;

  const practicedTopicsCount = TOPICS.filter((t) =>
    questions.some((q) => q.topicId === t.id && (state.questionStats[q.id]?.seen ?? 0) > 0),
  ).length;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-28">
      <TopHeader
        title={ui.practiceTitle}
        onOpenProfile={onOpenProfile}
      />

      <div className="space-y-4">
        {/* 4-Column Practice Stat Banner (Modules / Studied / Questions / Seen) */}
        <div className="bg-white rounded-[20px] p-3.5 gw-shadow-card grid grid-cols-4 gap-2 text-center">
          <div>
            <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">{TOPICS.length}</p>
            <p className="text-[11px] font-medium text-[#6E6D6B]">{ui.modulesLabel}</p>
          </div>
          <div>
            <p className="text-[17px] font-extrabold text-[#0F503C] tabular-nums">
              {practicedTopicsCount}/{TOPICS.length}
            </p>
            <p className="text-[11px] font-medium text-[#6E6D6B]">{ui.studiedLabel}</p>
          </div>
          <div>
            <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">{questions.length}</p>
            <p className="text-[11px] font-medium text-[#6E6D6B]">{ui.questionsLabel}</p>
          </div>
          <div>
            <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">{seenCount}</p>
            <p className="text-[11px] font-medium text-[#6E6D6B]">{ui.seenLabel}</p>
          </div>
        </div>

        {/* 2-Column Mode Cards: Practice Questions & Hazard Clips */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'practice-topics' })}
            className="bg-white rounded-[22px] p-4 gw-shadow-card text-left flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
          >
            <BookStack3D className="w-15 h-15 mb-2" />
            <div>
              <h2 className="text-[17px] font-extrabold text-[#1A1918]">
                {ui.practiceTitle}
              </h2>
              <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                {ui.questionsLabel} {seenCount}/{questions.length}
              </p>
              <div className="mt-2.5 h-2 rounded-full bg-[#ECEBE9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F503C]"
                  style={{ width: `${Math.max(10, theoryPct)}%` }}
                />
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!state.profile.isPremium) {
                onOpenPaywall();
                return;
              }
              onNavigate({ name: 'hazard-list' });
            }}
            className="relative bg-white rounded-[22px] p-4 gw-shadow-card text-left flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
          >
            {!state.profile.isPremium && (
              <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#ECEBE9] flex items-center justify-center text-[#1A1918]">
                <Lock className="w-3.5 h-3.5" />
              </span>
            )}
            <VideoClapper3D className="w-15 h-15 mb-2" />
            <div>
              <h2 className="text-[17px] font-extrabold text-[#1A1918]">
                {ui.hazardClips}
              </h2>
              <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                {completedClips}/{HAZARD_CLIPS.length}
              </p>
              <div className="mt-2.5 h-2 rounded-full bg-[#ECEBE9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F503C]"
                  style={{ width: `${Math.max(10, hazardPct)}%` }}
                />
              </div>
            </div>
          </button>
        </div>

        {/* More to explore */}
        <div>
          <h3 className="text-[16px] font-extrabold text-[#1A1918] px-1 mb-2">
            {ui.moreToExplore}
          </h3>
          <div className="bg-white rounded-[22px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            {[
              {
                id: 'random' as const,
                title: ui.randomQuestions,
                subtitle: `${country.authority} • 10 ${ui.questionsLabel}`,
                icon: Shuffle,
              },
              {
                id: 'mistakes' as const,
                title: ui.mistakes,
                subtitle: `${mistakeCount} ${ui.questionsLabel}`,
                icon: RotateCcw,
              },
              {
                id: 'bookmarks' as const,
                title: ui.bookmarks,
                subtitle: `${state.bookmarks.length} ${ui.saved}`,
                icon: Bookmark,
              },
              {
                id: 'marathon' as const,
                title: ui.marathon,
                subtitle: `${questions.length} ${ui.questionsLabel}`,
                icon: Zap,
              },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => onNavigate({ name: 'test-options', topicId: row.id })}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F7F7F5] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-[12px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[15px] font-bold text-[#1A1918]">{row.title}</p>
                      <p className="text-[12.5px] text-[#6E6D6B]">{row.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#9E9D9A]" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
