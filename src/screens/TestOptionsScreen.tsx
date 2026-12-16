import { ArrowLeft, Award, ChevronRight, Clock, HelpCircle, Info, ShieldCheck, Volume2 } from 'lucide-react';
import { isOfficialExamLanguage, TOPICS } from '../data/countries';
import { getUiStrings } from '../data/i18n';
import { getQuestionsForCountry } from '../data/questions';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute, ExamSectionConfig, Question, QuizSession, TopicId } from '../types/app';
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
  const ui = getUiStrings(state.language);
  const allForCountry = getQuestionsForCountry(country);

  const topicMeta = TOPICS.find((t) => t.id === topicId);

  const titleMap: Record<string, string> = {
    random: ui.randomQuestions,
    mistakes: ui.mistakes,
    bookmarks: ui.bookmarks,
    marathon: ui.marathon,
    mock: `${country.authority} ${ui.mockExam}`,
  };

  const title = topicMeta
    ? ui.topics[topicMeta.id].title
    : titleMap[topicId] ?? ui.practiceTitle;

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
    const isMock = topicId === 'mock';
    let pool: Question[] = [...basePool];
    let examSections: ExamSectionConfig[] | undefined;
    let questionErrorPoints: Record<string, number> | undefined;

    if (isMock) {
      const shuffledAll = [...allForCountry].sort(() => Math.random() - 0.5);

      if (subRegion.sections && subRegion.sections.length > 0) {
        const picked: Question[] = [];
        const usedIds = new Set<string>();
        const builtSections: ExamSectionConfig[] = [];

        for (const sec of subRegion.sections) {
          const startIndex = picked.length;
          const matching = shuffledAll.filter(
            (q) => !usedIds.has(q.id) && (!sec.topicFilter || sec.topicFilter.includes(q.topicId)),
          );
          const fallback = shuffledAll.filter((q) => !usedIds.has(q.id));
          const combined = [...matching, ...fallback.filter((q) => !matching.includes(q))];
          const chosen = combined.slice(0, sec.count);
          for (const q of chosen) {
            usedIds.add(q.id);
            picked.push(q);
          }
          builtSections.push({
            id: sec.id,
            title: sec.title,
            startIndex,
            count: chosen.length,
            minCorrect: Math.min(sec.minCorrect, chosen.length),
          });
        }
        pool = picked;
        examSections = builtSections;
      } else {
        pool = shuffledAll.slice(0, Math.min(subRegion.examQuestions, shuffledAll.length));
        if (subRegion.hasCaseStudy && pool.length >= 5) {
          examSections = [
            {
              id: 'case-study',
              title: 'Official Case Study Scenario',
              startIndex: pool.length - 5,
              count: 5,
              minCorrect: 0,
              isCaseStudy: true,
              caseStudyText:
                'You are driving in steady rain along a dual carriageway approaching a multi-lane roundabout and a school crossing zone. Answer the next 5 questions for this scenario.',
            },
          ];
        }
      }

      if (subRegion.errorPointScoring) {
        questionErrorPoints = {};
        pool.forEach((q, idx) => {
          if (q.errorCategoryFlag === 'TRAFFIC_SAFETY' || q.topicId === 'signs' || q.topicId === 'intersections' || idx % 5 === 0) {
            questionErrorPoints![q.id] = 5;
          } else if (q.topicId === 'rules' || q.topicId === 'vulnerable') {
            questionErrorPoints![q.id] = 4;
          } else if (q.topicId === 'alertness') {
            questionErrorPoints![q.id] = 3;
          } else {
            questionErrorPoints![q.id] = 2;
          }
        });
      }
    } else {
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

      // Ensure every practice session has a meaningful multi-question set (at least 10)
      if (pool.length < 10 && allForCountry.length >= 10) {
        const existingIds = new Set(pool.map((q) => q.id));
        const extras = allForCountry
          .filter((q) => !existingIds.has(q.id))
          .sort(() => Math.random() - 0.5);
        pool = [...pool, ...extras.slice(0, 10 - pool.length)];
      }

      if (state.settings.shuffleQuestions || topicId === 'random') {
        pool.sort(() => Math.random() - 0.5);
      }

      if (topicId === 'random') pool = pool.slice(0, Math.min(10, pool.length));
    }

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
      durationSec: isMock ? subRegion.examMinutes * 60 : 0,
      instantFeedback: isMock ? false : state.settings.instantFeedback,
      passPercent: isMock ? subRegion.passPercent : 80,
      weightedScoring: isMock ? subRegion.weightedScoring : false,
      safetyErrorCap: isMock ? subRegion.safetyErrorCap : undefined,
      rightOfWayCap: isMock ? subRegion.rightOfWayCap : undefined,
      critical4PtFailCount: isMock ? subRegion.critical4PtFailCount : undefined,
      noBacktrack: isMock ? subRegion.noBacktrack : false,
      authorityLabel: isMock ? subRegion.authority : undefined,
      regionLabel: isMock ? subRegion.name : undefined,
      sections: isMock ? examSections : undefined,
      errorPointScoring: isMock ? subRegion.errorPointScoring : undefined,
      questionErrorPoints: isMock ? questionErrorPoints : undefined,
      perQuestionSec: isMock ? subRegion.perQuestionSec : undefined,
    };

    onNavigate({ name: 'quiz', session });
  };

  const isMockView = topicId === 'mock';
  const passCountNeeded = Math.ceil((subRegion.examQuestions * subRegion.passPercent) / 100);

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
          <span className="text-[14px] font-bold text-[#6E6D6B]">
            {isMockView ? 'Official Exam Briefing' : ui.testOptionsTitle}
          </span>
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

        {isMockView ? (
          <>
            {/* Official Regional Exam Specification Card */}
            <div className="mb-4 bg-white rounded-[22px] p-4 gw-shadow-card space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0F503C] text-white">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B8E94A]" /> {subRegion.authority}
                </span>
                <span className="text-[12px] font-bold text-[#6E6D6B]">{subRegion.name}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="p-2.5 rounded-[14px] bg-[#F7F7F5]">
                  <HelpCircle className="w-4 h-4 mx-auto text-[#0F503C] mb-1" />
                  <p className="text-[18px] font-extrabold text-[#1A1918] tabular-nums">
                    {subRegion.examQuestions}
                  </p>
                  <p className="text-[11px] font-semibold text-[#6E6D6B]">Questions</p>
                </div>
                <div className="p-2.5 rounded-[14px] bg-[#F7F7F5]">
                  <Clock className="w-4 h-4 mx-auto text-[#0F503C] mb-1" />
                  <p className="text-[18px] font-extrabold text-[#1A1918] tabular-nums">
                    {subRegion.examMinutes}m
                  </p>
                  <p className="text-[11px] font-semibold text-[#6E6D6B]">Time Limit</p>
                </div>
                <div className="p-2.5 rounded-[14px] bg-[#F7F7F5]">
                  <Award className="w-4 h-4 mx-auto text-[#0F503C] mb-1" />
                  <p className="text-[18px] font-extrabold text-[#0F503C] tabular-nums">
                    {subRegion.passPercent}%
                  </p>
                  <p className="text-[11px] font-semibold text-[#6E6D6B]">
                    Pass ({passCountNeeded}/{subRegion.examQuestions})
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-[14px] bg-[#E8F3EE] text-[#0F503C] text-[12px] font-semibold space-y-1">
                <p className="font-extrabold">Official Format & Scoring Rules:</p>
                <p>• {subRegion.note}</p>
                <p>• Timed simulation — no instant feedback or hints until submission</p>
                {!subRegion.noBacktrack && (
                  <p>• Includes Flag for Review & Question Review Matrix</p>
                )}
                {subRegion.hasCaseStudy && (
                  <p>• Includes 5-question Official Case Study scenario</p>
                )}
                {subRegion.errorPointScoring && (
                  <p>
                    • Max {subRegion.errorPointScoring.maxErrorPoints} Fehlerpunkte allowed
                    {subRegion.errorPointScoring.twoFivePtFail ? ' (two 5-pt errors = fail)' : ''}
                  </p>
                )}
                {subRegion.sections && (
                  <p>
                    • Independent section pass:{' '}
                    {subRegion.sections.map((s) => `${s.title} (${s.minCorrect}/${s.count})`).join(' + ')}
                  </p>
                )}
                {subRegion.noBacktrack && (
                  <p>• Strict forward-only exam (no backtracking to answered questions)</p>
                )}
                {subRegion.perQuestionSec && (
                  <p>• {subRegion.perQuestionSec}s per-question pacing timer active</p>
                )}
              </div>
            </div>

            {/* Voice accessibility toggle only for Mock Exam */}
            <div className="bg-white rounded-[20px] gw-shadow-card overflow-hidden">
              <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Volume2 className="w-4 h-4 text-[#0F503C]" />
                  <p className="text-[14.5px] font-semibold text-[#1A1918]">{ui.voiceReadAloud}</p>
                </div>
                <IOSSwitch
                  checked={state.settings.voiceReadAloud}
                  onChange={(v) => updateSettings({ voiceReadAloud: v })}
                  label={ui.voiceReadAloud}
                />
              </div>
            </div>
          </>
        ) : (
          <>
        {/* YOUR ANSWERS STAT Card */}
        <div className="mb-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6D6B] px-2 mb-1.5">
            {ui.yourAnswersStat}
          </p>
          <div className="bg-white rounded-[20px] p-4 gw-shadow-card grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#6E6D6B]">
                <HelpCircle className="w-3.5 h-3.5" />
                {ui.questionsLabel}
              </div>
              <p className="mt-1 text-[22px] font-extrabold text-[#1A1918] tabular-nums">
                {basePool.length}
              </p>
            </div>
            <div>
              <span className="text-[12px] font-bold text-[#0F503C]">{ui.correct}</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#0F503C] tabular-nums">
                {correctCount}
              </p>
            </div>
            <div>
              <span className="text-[12px] font-bold text-[#DC2626]">{ui.incorrect}</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#DC2626] tabular-nums">
                {incorrectCount}
              </p>
            </div>
          </div>
        </div>

        {/* ADDITIONAL SETTINGS Card */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6D6B] px-2 mb-1.5">
            {ui.additionalSettings}
          </p>
          <div className="bg-white rounded-[20px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[14.5px] font-semibold text-[#1A1918]">
                  {ui.showOnlyMistaken}
                </p>
              </div>
              <IOSSwitch
                checked={state.settings.showOnlyMistaken}
                onChange={(v) => updateSettings({ showOnlyMistaken: v })}
                label={ui.showOnlyMistaken}
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[14.5px] font-semibold text-[#1A1918]">{ui.shuffleQuestions}</p>
              </div>
              <IOSSwitch
                checked={state.settings.shuffleQuestions}
                onChange={(v) => updateSettings({ shuffleQuestions: v })}
                label={ui.shuffleQuestions}
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[14.5px] font-semibold text-[#1A1918]">
                  {ui.instantFeedback}
                </p>
              </div>
              <IOSSwitch
                checked={state.settings.instantFeedback}
                onChange={(v) => updateSettings({ instantFeedback: v })}
                label={ui.instantFeedback}
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-[#0F503C]" />
                <div>
                  <p className="text-[14.5px] font-semibold text-[#1A1918]">
                    {ui.voiceReadAloud}
                  </p>
                </div>
              </div>
              <IOSSwitch
                checked={state.settings.voiceReadAloud}
                onChange={(v) => updateSettings({ voiceReadAloud: v })}
                label={ui.voiceReadAloud}
              />
            </div>
          </div>
        </div>
          </>
        )}
      </div>

      {/* Sticky Bottom CTA */}
      <button
        type="button"
        onClick={startTest}
        className="mt-6 w-full py-4 rounded-full bg-[#1A1918] text-white text-[15.5px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
      >
        {isMockView ? `Start ${subRegion.authority} Mock Exam` : ui.startTest}
      </button>
    </div>
  );
}
