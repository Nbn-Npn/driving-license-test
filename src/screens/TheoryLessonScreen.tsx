import { ArrowLeft, BookOpen, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import { getUiStrings } from '../data/i18n';
import { REGIONAL_STATUTORY_PACKS } from '../data/regionalTheoryPacks';
import { getTopicLesson } from '../data/theoryLessons';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute, TopicId } from '../types/app';
import { SignGraphic } from '../components/ui/SignGraphic';

export function TheoryLessonScreen({
  topicId,
  onBack,
  onNavigate,
}: {
  topicId: TopicId;
  onBack: () => void;
  onNavigate: (route: ActiveRoute) => void;
}) {
  const { state, country, isRtl, markLessonComplete, showToast } = useAppStore();
  const lesson = getTopicLesson(topicId, country, state.language);
  const ui = getUiStrings(state.language);
  const isCompleted = state.completedLessons.includes(topicId);
  const statutory = REGIONAL_STATUTORY_PACKS[country.code];

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-10">
      {/* Top Bar */}
      <div className="pt-3 pb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F503C]">
            {country.flag} {country.handbookName}
          </span>
          <p className="text-[12px] font-semibold text-[#6E6D6B]">
            {lesson.readTimeMin} min study guide
          </p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#E8F3EE] text-[#0F503C] flex items-center justify-center">
          <BookOpen className="w-4 h-4" />
        </div>
      </div>

      {/* Lesson Hero */}
      <div className="bg-[#0F503C] text-white rounded-[24px] p-5 mb-4">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[#B8E94A] text-[11px] font-extrabold uppercase tracking-wider">
          <Sparkles className="w-3 h-3" /> Theory Lesson
        </span>
        <h1 className="mt-2 text-[23px] font-extrabold leading-tight">{lesson.title}</h1>
        <p className="mt-1.5 text-[13px] text-white/85 leading-relaxed">{lesson.summary}</p>
      </div>

      {/* Study Cards */}
      <div className="space-y-3.5">
        {statutory && (
          <section className="bg-white rounded-[22px] p-4 gw-shadow-card border border-[#0F503C]/15 space-y-2">
            <div className="flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#0F503C]">
              <ShieldAlert className="w-4 h-4" />
              {country.flag} {country.name} Statutory Snapshot
            </div>
            <p className="text-[12.5px] text-[#1A1918] leading-snug">
              <strong>Speeds:</strong> {statutory.speedSummary}
            </p>
            <p className="text-[12.5px] text-[#1A1918] leading-snug">
              <strong>Alcohol (BAC):</strong> {statutory.bacLimit}
            </p>
            <p className="text-[12.5px] text-[#6E6D6B] leading-snug">
              <strong>Points / Caps:</strong> {statutory.demeritSystem}
            </p>
            {statutory.recentReform && (
              <div className="px-3 py-2 rounded-[12px] bg-[#E8F3EE] text-[#0F503C] text-[12px] font-bold leading-snug">
                2025–2027 Update: {statutory.recentReform}
              </div>
            )}
          </section>
        )}

        {lesson.cards.map((card, idx) => (
          <section key={idx} className="bg-white rounded-[22px] p-4 gw-shadow-card space-y-2.5">
            <h2 className="text-[16px] font-extrabold text-[#1A1918]">{card.heading}</h2>

            {card.signId && (
              <div className="flex items-center gap-3.5 p-3 rounded-[16px] bg-[#F7F7F5]">
                <SignGraphic
                  signId={card.signId}
                  standard={country.signStandard}
                  speedUnit={country.speedUnit}
                  drivingSide={country.drivingSide}
                  className="w-16 h-16 shrink-0"
                />
                <p className="text-[13px] text-[#1A1918] leading-relaxed">{card.body}</p>
              </div>
            )}

            {!card.signId && (
              <p className="text-[13.5px] text-[#6E6D6B] leading-relaxed">{card.body}</p>
            )}

            {card.keyFact && (
              <div className="px-3 py-2 rounded-[12px] bg-[#E8F3EE] text-[#0F503C] text-[12px] font-extrabold">
                {card.keyFact}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Actions: Mark Studied + Optional Practice */}
      <div className="mt-6 space-y-2.5">
        <button
          type="button"
          onClick={() => {
            markLessonComplete(topicId);
            showToast(ui.lessonCompleted, 'success');
          }}
          className={`w-full py-4 rounded-full text-[15px] font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer ${
            isCompleted
              ? 'bg-[#E8F3EE] text-[#0F503C]'
              : 'bg-[#0F503C] text-white'
          }`}
        >
          <CheckCircle2 className="w-5 h-5" />
          {isCompleted ? ui.lessonCompleted : ui.markLessonComplete}
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'test-options', topicId })}
          className="w-full py-3.5 rounded-full bg-[#1A1918] text-white text-[14.5px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
        >
          {ui.practiceThisTopic} →
        </button>
      </div>
    </div>
  );
}
