import { ArrowLeft, ChevronRight, HelpCircle, Info, Volume2 } from 'lucide-react';
import { isOfficialExamLanguage, TOPICS } from '../data/countries';
import { getQuestionsForCountry } from '../data/questions';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute, QuizSession, TopicId } from '../types/app';
import { IOSSwitch, ProgressRing } from '../components/ui/Controls';
import { ExamMedal3D, TopicIllustration } from '../components/ui/Icons3D';

export function TestOptionsScreen({
  topicId,
  onBack,
  onNavigate,
}: {
  topicId: TopicId | 'random' | 'mistakes' | 'bookmarks' | 'marathon' | 'mock';
  onBack: () => void;
  onNavigate: (route: ActiveRoute) => void;
}) {
  const { state, country, subRegion, isRtl, updateSettings, showToast } = useAppStore();
  const allForCountry = getQuestionsForCountry(country);

  const topicMeta = TOPICS.find((t) => t.id === topicId);

  const titleMap: Record<string, string> = {
    random: 'Random Questions',
    mistakes: 'Mistakes Review',
    bookmarks: 'Saved Bookmarks',
    marathon: 'Full Marathon',
    mock: `${country.authority} Mock Exam`,
  };

  const title = topicMeta
    ? isRtl
      ? topicMeta.titleHe
      : topicMeta.title
    : titleMap[topicId] ?? 'Practice Test';

  const basePool = allForCountry.filter((q) => {
    if (topicMeta) return q.topicId === topicMeta.id;
    if (topicId === 'mistakes') {
      const st = state.questionStats[q.id];
      return st && st.incorrect > 0 && st.lastCorrect === false;
    }
    if (topicId === 'bookmarks') return state.bookmarks.includes(q.id);
    return true;
  });

  const correctCount = basePool.reduce(
    (sum, q) => sum + ((state.questionStats[q.id]?.correct ?? 0) > 0 ? 1 : 0),
    0,
  );
  const incorrectCount = basePool.reduce(
    (sum, q) => sum + ((state.questionStats[q.id]?.incorrect ?? 0) > 0 ? 1 : 0),
    0,
  );
  const masteryPct =
    basePool.length > 0 ? Math.round((correctCount / basePool.length) * 100) : 0;

  const startTest = () => {
    let pool = [...basePool];
    if (state.settings.showOnlyMistaken && topicId !== 'mistakes') {
      const mistaken = pool.filter((q) => (state.questionStats[q.id]?.incorrect ?? 0) > 0);
      if (mistaken.length >= 3) {
        pool = mistaken;
      } else if (mistaken.length > 0) {
        showToast('Fewer than 3 mistakes — including topic questions too', 'default');
      }
    }

    if (pool.length === 0) {
      showToast('No items in this filter yet — loading mixed questions', 'default');
      pool = [...allForCountry];
    }

    // Ensure every practice/mock session has a meaningful multi-question set (at least 10)
    if (pool.length < 10 && allForCountry.length >= 10) {
      const existingIds = new Set(pool.map((q) => q.id));
      const extras = allForCountry
        .filter((q) => !existingIds.has(q.id))
        .sort(() => Math.random() - 0.5);
      pool = [...pool, ...extras.slice(0, 10 - pool.length)];
    }

    if (state.settings.shuffleQuestions || topicId === 'random' || topicId === 'mock') {
      pool.sort(() => Math.random() - 0.5);
    }

    if (topicId === 'random') pool = pool.slice(0, Math.min(10, pool.length));
    if (topicId === 'mock') pool = pool.slice(0, Math.min(subRegion.examQuestions, pool.length));

    const isMock = topicId === 'mock';
    const session: QuizSession = {
      id: `quiz-${Date.now()}`,
      title,
      mode: isMock ? 'exam' : 'practice',
      topicId,
      questionIds: pool.map((q) => q.id),
      answers: {},
      flaggedIds: [],
      currentIndex: 0,
      startedAt: Date.now(),
      durationSec: isMock ? Math.min(subRegion.examMinutes * 60, pool.length * 45) : pool.length * 60,
      instantFeedback: isMock ? false : state.settings.instantFeedback,
      passPercent: isMock ? subRegion.passPercent : 80,
      weightedScoring: isMock ? subRegion.weightedScoring : false,
      safetyErrorCap: isMock ? subRegion.safetyErrorCap : undefined,
      rightOfWayCap: isMock ? subRegion.rightOfWayCap : undefined,
      critical4PtFailCount: isMock ? subRegion.critical4PtFailCount : undefined,
      noBacktrack: isMock ? subRegion.noBacktrack : false,
    };

    onNavigate({ name: 'quiz', session });
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-full flex flex-col justify-between px-4 pb-6">
      <div>
        {/* Top Bar */}
        <div className="pt-2 pb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-[14px] font-bold text-[#6E6D6B]">Practice / Test Options</span>
          <ProgressRing percent={masteryPct} />
        </div>

        {/* Hero */}
        <div className="flex flex-col items-center text-center pt-1 pb-5">
          <div className="w-20 h-20 rounded-[24px] bg-white gw-shadow-card flex items-center justify-center mb-3">
            {topicMeta ? (
              <TopicIllustration kind={topicMeta.illustration} className="w-14 h-14" />
            ) : (
              <ExamMedal3D className="w-15 h-15" />
            )}
          </div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#1A1918] leading-tight">
            {title}
          </h1>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'road-signs' })}
            className="mt-1.5 inline-flex items-center gap-0.5 text-[13.5px] font-bold text-[#0F503C] cursor-pointer"
          >
            {country.handbookName} & Signs
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {topicId === 'mock' && !isOfficialExamLanguage(country, state.language) && (
          <div className="mb-4 p-3.5 rounded-[18px] bg-[#E8F3EE] text-[#0F503C] flex items-start gap-2.5">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="text-[12px] leading-snug">
              <strong>Official Mock Test Notice:</strong> Your study language is not on the official{' '}
              {country.authority} exam. Mock exams run in an officially supported language (
              <strong>{country.officialExamLanguages.join(', ')}</strong>).
            </p>
          </div>
        )}

        {/* YOUR ANSWERS STAT Card */}
        <div className="mb-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6D6B] px-2 mb-1.5">
            YOUR ANSWERS STAT
          </p>
          <div className="bg-white rounded-[20px] p-4 gw-shadow-card grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#6E6D6B]">
                <HelpCircle className="w-3.5 h-3.5" />
                Questions
              </div>
              <p className="mt-1 text-[22px] font-extrabold text-[#1A1918] tabular-nums">
                {basePool.length}
              </p>
            </div>
            <div>
              <span className="text-[12px] font-bold text-[#0F503C]">Correct</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#0F503C] tabular-nums">
                {correctCount}
              </p>
            </div>
            <div>
              <span className="text-[12px] font-bold text-[#DC2626]">Incorrect</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#DC2626] tabular-nums">
                {incorrectCount}
              </p>
            </div>
          </div>
        </div>

        {/* ADDITIONAL SETTINGS Card */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6D6B] px-2 mb-1.5">
            ADDITIONAL SETTINGS
          </p>
          <div className="bg-white rounded-[20px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[14.5px] font-semibold text-[#1A1918]">
                  Show only mistaken questions
                </p>
                <p className="text-[11.5px] text-[#6E6D6B]">Focus drill on past errors</p>
              </div>
              <IOSSwitch
                checked={state.settings.showOnlyMistaken}
                onChange={(v) => updateSettings({ showOnlyMistaken: v })}
                label="Show only mistaken questions"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[14.5px] font-semibold text-[#1A1918]">Shuffle questions</p>
                <p className="text-[11.5px] text-[#6E6D6B]">Randomize question sequence</p>
              </div>
              <IOSSwitch
                checked={state.settings.shuffleQuestions}
                onChange={(v) => updateSettings({ shuffleQuestions: v })}
                label="Shuffle questions"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[14.5px] font-semibold text-[#1A1918]">
                  Instant answer feedback
                </p>
                <p className="text-[11.5px] text-[#6E6D6B]">
                  {topicId === 'mock' ? 'Disabled in official Mock Exam mode' : 'Reveal rule immediately'}
                </p>
              </div>
              <IOSSwitch
                checked={topicId === 'mock' ? false : state.settings.instantFeedback}
                onChange={(v) => updateSettings({ instantFeedback: v })}
                label="Instant answer feedback"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-[#0F503C]" />
                <div>
                  <p className="text-[14.5px] font-semibold text-[#1A1918]">
                    Accessibility Voice Read-Aloud
                  </p>
                  <p className="text-[11.5px] text-[#6E6D6B]">Audio support for permit exams</p>
                </div>
              </div>
              <IOSSwitch
                checked={state.settings.voiceReadAloud}
                onChange={(v) => updateSettings({ voiceReadAloud: v })}
                label="Voice Read-Aloud"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom CTA */}
      <button
        type="button"
        onClick={startTest}
        className="mt-6 w-full py-4 rounded-full bg-[#1A1918] text-white text-[15.5px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
      >
        Start Test
      </button>
    </div>
  );
}
