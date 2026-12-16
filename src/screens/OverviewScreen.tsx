import { motion } from 'framer-motion';
import {
  Award,
  Bookmark,
  ChevronRight,
  Flame,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { getUiStrings } from '../data/i18n';
import { getQuestionsForCountry } from '../data/questions';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute } from '../types/app';
import { TopHeader } from '../components/ui/Controls';
import { ExamMedal3D, HighwayBridge3D } from '../components/ui/Icons3D';

export function OverviewScreen({
  onNavigate,
  onOpenProfile,
  onOpenGoal,
  onOpenPaywall,
}: {
  onNavigate: (route: ActiveRoute) => void;
  onOpenProfile: () => void;
  onOpenGoal: () => void;
  onOpenPaywall: () => void;
}) {
  const { state, country, subRegion, isRtl } = useAppStore();
  const ui = getUiStrings(state.language);
  const questions = getQuestionsForCountry(country);
  const rulesQuestions = questions.filter((q) => q.topicId === 'rules');
  const seenRules = rulesQuestions.filter((q) => (state.questionStats[q.id]?.seen ?? 0) > 0).length;
  const rulesPct = Math.max(
    seenRules > 0 ? Math.round((seenRules / Math.max(1, rulesQuestions.length)) * 100) : 0,
    64,
  );

  const mistakeCount = questions.filter((q) => {
    const st = state.questionStats[q.id];
    return st && st.incorrect > 0 && st.lastCorrect === false;
  }).length;

  const todayCount = state.weekActivity.find((d) => d.isToday)?.questionsAnswered ?? 0;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-28">
      <TopHeader
        title={`${ui.hey}, ${state.profile.name}`}
        onOpenProfile={onOpenProfile}
      />

      {/* Country Context Pill */}
      <div className="mb-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-[#E8F3EE] text-[#0F503C]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[15px]">{country.flag}</span>
          <span className="text-[12px] font-bold truncate">
            {subRegion.name} • {country.speedUnit}
          </span>
        </div>
        <span className="text-[11px] font-extrabold uppercase tracking-wider opacity-80 shrink-0">
          {country.authority}
        </span>
      </div>

      <div className="space-y-4">
        {/* Streak Card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
          className="bg-white rounded-[22px] p-4 gw-shadow-card"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#0F503C] fill-[#B8E94A]" />
                <h2 className="text-[17px] font-bold text-[#1A1918]">
                  {ui.streakTitle}
                </h2>
              </div>
              <p className="text-[13px] text-[#6E6D6B] mt-0.5 tabular-nums">
                {todayCount}/{state.dailyGoal} {ui.questionsDaily}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenGoal}
              className="px-3 py-1.5 rounded-full bg-[#ECEBE9] text-[12px] font-bold text-[#1A1918] flex items-center gap-0.5 active:scale-95 transition-transform cursor-pointer"
            >
              {ui.editGoal}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 7-Day Calendar Strip */}
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {state.weekActivity.map((day) => {
              const completed = day.questionsAnswered >= state.dailyGoal;
              return (
                <div
                  key={day.dayNum}
                  className={`py-2 rounded-[12px] flex flex-col items-center justify-center gap-0.5 border transition-colors ${
                    completed
                      ? 'bg-[#0F503C] border-[#0F503C] text-white'
                      : day.isToday
                        ? 'bg-white border-[#1A1918] border-[1.5px] text-[#1A1918]'
                        : 'bg-[#ECEBE9] border-transparent text-[#6E6D6B]'
                  }`}
                >
                  <span className="text-[13px] font-extrabold tabular-nums leading-none">
                    {day.dayNum}
                  </span>
                  <span className="text-[10px] font-semibold opacity-85">{day.dayShort}</span>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Official Mock Exam Card (Moved from Practice to Home Overview) */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          onClick={() => onNavigate({ name: 'test-options', topicId: 'mock' })}
          className="w-full text-left bg-white rounded-[22px] p-4 gw-shadow-card border-2 border-[#0F503C]/15 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <ExamMedal3D className="w-15 h-15 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0F503C] text-white text-[10px] font-extrabold uppercase tracking-wider">
                    <Award className="w-3 h-3 text-[#B8E94A]" /> Official Exam
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#E8F3EE] text-[#0F503C] text-[10.5px] font-extrabold tabular-nums">
                    {subRegion.examQuestions} Qs • {subRegion.examMinutes}m • {subRegion.passPercent}%
                  </span>
                </div>
                <h3 className="mt-1 text-[17px] font-extrabold text-[#1A1918] truncate">
                  {ui.mockExam}
                </h3>
                <p className="text-[12px] text-[#6E6D6B] truncate">
                  {country.examName} ({subRegion.name})
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#9E9D9A] shrink-0" />
          </div>
        </motion.button>

        {/* Continue Learning Card */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          onClick={() => onNavigate({ name: 'theory-lesson', topicId: 'rules' })}
          className="w-full text-left bg-white rounded-[22px] p-4 gw-shadow-card cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-14 h-14 rounded-[16px] bg-[#F7F7F5] flex items-center justify-center shrink-0">
                <HighwayBridge3D className="w-12 h-12" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F503C]">
                  {ui.continueLearning}
                </span>
                <h3 className="text-[17px] font-extrabold text-[#1A1918] truncate">
                  {ui.topics.rules.title}
                </h3>
                <p className="text-[12.5px] text-[#6E6D6B] truncate">
                  {country.handbookName} • {country.authority}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#9E9D9A] shrink-0" />
          </div>

          <div className="mt-3.5 flex items-center gap-3">
            <div className="flex-1 h-2.5 rounded-full bg-[#ECEBE9] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F503C] transition-all duration-500"
                style={{ width: `${Math.min(100, rulesPct)}%` }}
              />
            </div>
            <span className="text-[13px] font-extrabold text-[#0F503C] tabular-nums">
              {rulesPct}%
            </span>
          </div>
        </motion.button>

        {/* Premium Banner if Free */}
        {!state.profile.isPremium && (
          <button
            type="button"
            onClick={onOpenPaywall}
            className="w-full p-4 rounded-[22px] bg-[#0F503C] text-white flex items-center justify-between gap-3 text-left cursor-pointer active:scale-[0.985] transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#B8E94A] text-[#1A1918] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[14.5px] font-extrabold">Unlock GreenWay Pass+</p>
                <p className="text-[12px] text-white/80">
                  Full {country.authority} bank, Hazard Clips & Pass Guarantee
                </p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-full bg-white text-[#1A1918] text-[12px] font-extrabold shrink-0">
              {country.monthlyPrice}
            </span>
          </button>
        )}

        {/* More to explore */}
        <div>
          <h2 className="text-[16px] font-extrabold text-[#1A1918] px-1 mb-2">
            {ui.moreToExplore}
          </h2>
          <div className="bg-white rounded-[22px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
            {[
              {
                id: 'random' as const,
                title: ui.quiz,
                subtitle: `10 • ${country.authority} (${ui.questionsLabel})`,
                icon: HelpCircle,
              },
              {
                id: 'mistakes' as const,
                title: ui.mistakes,
                subtitle:
                  mistakeCount > 0
                    ? `${mistakeCount} ${ui.questionsLabel}`
                    : ui.zeroMistakes,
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
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-[12px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[15px] font-bold text-[#1A1918]">{row.title}</p>
                      <p className="text-[12.5px] text-[#6E6D6B] truncate">{row.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#9E9D9A] shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
