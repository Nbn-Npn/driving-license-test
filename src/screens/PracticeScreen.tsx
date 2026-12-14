import { Bookmark, ChevronRight, Lock, RotateCcw, Shuffle, Zap } from 'lucide-react';
import { HAZARD_CLIPS } from '../data/hazardClips';
import { getQuestionsForCountry } from '../data/questions';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute } from '../types/app';
import { TopHeader } from '../components/ui/Controls';
import { BookStack3D, ExamMedal3D, VideoClapper3D } from '../components/ui/Icons3D';

export function PracticeScreen({
  onNavigate,
  onOpenCountry,
  onOpenProfile,
  onOpenPaywall,
}: {
  onNavigate: (route: ActiveRoute) => void;
  onOpenCountry: () => void;
  onOpenProfile: () => void;
  onOpenPaywall: () => void;
}) {
  const { state, country, subRegion, isRtl } = useAppStore();
  const questions = getQuestionsForCountry(country);
  const seenCount = questions.filter((q) => (state.questionStats[q.id]?.seen ?? 0) > 0).length;
  const theoryPct = Math.round((seenCount / Math.max(1, questions.length)) * 100);

  const completedClips = Object.keys(state.hazardScores).length;
  const hazardPct = Math.round((completedClips / HAZARD_CLIPS.length) * 100);

  const mistakeCount = questions.filter((q) => {
    const st = state.questionStats[q.id];
    return st && st.incorrect > 0 && st.lastCorrect === false;
  }).length;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-28">
      <TopHeader
        title={isRtl ? 'תרגול' : 'Practice'}
        onOpenCountry={onOpenCountry}
        onOpenProfile={onOpenProfile}
      />

      <div className="space-y-4">
        {/* 2-Column Mode Cards: Theory & Hazard Clips */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'theory-topics' })}
            className="bg-white rounded-[22px] p-4 gw-shadow-card text-left flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
          >
            <BookStack3D className="w-15 h-15 mb-2" />
            <div>
              <h2 className="text-[17px] font-extrabold text-[#1A1918]">
                {isRtl ? 'שאלות תאוריה' : 'Theory'}
              </h2>
              <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                Questions {seenCount}/{questions.length}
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
                {isRtl ? 'זיהוי סכנות' : 'Hazard Clips'}
              </h2>
              <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                Clips {completedClips}/{HAZARD_CLIPS.length}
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

        {/* Full-Width Mock Exam Banner Card */}
        <button
          type="button"
          onClick={() => onNavigate({ name: 'test-options', topicId: 'mock' })}
          className="w-full bg-white rounded-[22px] p-4 gw-shadow-card flex items-center justify-between gap-3 text-left active:scale-[0.985] transition-transform cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <ExamMedal3D className="w-15 h-15 shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-[17px] font-extrabold text-[#1A1918]">
                  {isRtl ? 'מבחן דמה רשמי' : 'Mock Exam'}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-[#E8F3EE] text-[#0F503C] text-[10.5px] font-extrabold">
                  {country.flag} {subRegion.passPercent}% pass
                </span>
              </div>
              <p className="text-[12.5px] text-[#6E6D6B] mt-0.5">
                Timed {country.examName} simulation ({subRegion.examMinutes} min)
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#9E9D9A] shrink-0" />
        </button>

        {/* More to explore */}
        <div>
          <h3 className="text-[16px] font-extrabold text-[#1A1918] px-1 mb-2">
            {isRtl ? 'מצבי תרגול נוספים' : 'More to explore'}
          </h3>
          <div className="bg-white rounded-[22px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            {[
              {
                id: 'random' as const,
                title: 'Random Questions',
                subtitle: 'Smart mix prioritized by unseen items',
                icon: Shuffle,
              },
              {
                id: 'mistakes' as const,
                title: 'Mistakes',
                subtitle: `${mistakeCount} missed ${mistakeCount === 1 ? 'question' : 'questions'} ready for drill`,
                icon: RotateCcw,
              },
              {
                id: 'bookmarks' as const,
                title: 'Bookmarks',
                subtitle: `${state.bookmarks.length} saved tricky questions`,
                icon: Bookmark,
              },
              {
                id: 'marathon' as const,
                title: 'Marathon',
                subtitle: `Full ${questions.length}-question endurance run`,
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
