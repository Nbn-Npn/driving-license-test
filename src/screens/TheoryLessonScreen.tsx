import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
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
  const statutory = REGIONAL_STATUTORY_PACKS[country.code];
  const isCompleted = state.completedLessons.includes(topicId);

  // Combine statutory card (if available) + lesson cards into a card-by-card deck
  const totalCards = lesson.cards.length + (statutory ? 1 : 0);
  const [cardIndex, setCardIndex] = useState(0);
  const [savedCards, setSavedCards] = useState<number[]>([]);

  const isStatutoryCard = Boolean(statutory) && cardIndex === 0;
  const activeLessonCard = statutory
    ? lesson.cards[cardIndex - 1]
    : lesson.cards[cardIndex];
  const isLast = cardIndex >= totalCards - 1;
  const isCardSaved = savedCards.includes(cardIndex);

  const toggleSaveCard = () => {
    setSavedCards((prev) =>
      prev.includes(cardIndex) ? prev.filter((i) => i !== cardIndex) : [...prev, cardIndex],
    );
    showToast(isCardSaved ? 'Removed from saved cards' : ui.saved, 'default');
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-full flex flex-col justify-between px-4 pb-6">
      <div>
        {/* Top Bar */}
        <div className="pt-3 pb-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F503C]">
              {country.flag} {lesson.title}
            </span>
            <p className="text-[12px] font-bold text-[#6E6D6B] tabular-nums">
              {ui.cardOf} {cardIndex + 1} / {totalCards}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'test-options', topicId })}
            className="px-3 py-1.5 rounded-full bg-[#ECEBE9] text-[12px] font-bold text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            Test
          </button>
        </div>

        {/* Step Progress Strip */}
        <div className="flex gap-1.5 mb-4">
          {Array.from({ length: totalCards }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCardIndex(i)}
              className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                i <= cardIndex ? 'bg-[#0F503C]' : 'bg-[#D6D5D2]'
              }`}
            />
          ))}
        </div>

        {/* Active Study Card */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={cardIndex}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.16, ease: [0.2, 0.9, 0.3, 1] }}
            className="bg-white rounded-[26px] p-5 gw-shadow-card space-y-4 min-h-[340px] flex flex-col justify-between"
          >
            {isStatutoryCard && statutory ? (
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F3EE] text-[#0F503C] text-[11px] font-extrabold uppercase tracking-wider">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {country.flag} {country.name} Rules
                </div>
                <h2 className="text-[21px] font-extrabold text-[#1A1918] leading-snug">
                  {lesson.title}
                </h2>
                <p className="text-[13.5px] text-[#6E6D6B] leading-relaxed">{lesson.summary}</p>
                <div className="space-y-2 pt-1">
                  <div className="p-3 rounded-[14px] bg-[#F7F7F5] text-[13px] text-[#1A1918]">
                    <strong>Speeds:</strong> {statutory.speedSummary}
                  </div>
                  <div className="p-3 rounded-[14px] bg-[#F7F7F5] text-[13px] text-[#1A1918]">
                    <strong>Alcohol (BAC):</strong> {statutory.bacLimit}
                  </div>
                  <div className="p-3 rounded-[14px] bg-[#F7F7F5] text-[13px] text-[#1A1918]">
                    <strong>Points / Caps:</strong> {statutory.demeritSystem}
                  </div>
                </div>
                {statutory.recentReform && (
                  <div className="px-3.5 py-2.5 rounded-[14px] bg-[#E8F3EE] text-[#0F503C] text-[12.5px] font-bold leading-snug">
                    2025–2027 Update: {statutory.recentReform}
                  </div>
                )}
              </div>
            ) : (
              activeLessonCard && (
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F3EE] text-[#0F503C] text-[11px] font-extrabold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" /> Study Card
                  </div>

                  <h2 className="text-[21px] font-extrabold text-[#1A1918] leading-snug">
                    {activeLessonCard.heading}
                  </h2>

                  {activeLessonCard.signId && (
                    <div className="flex justify-center py-3 rounded-[18px] bg-[#F7F7F5]">
                      <SignGraphic
                        signId={activeLessonCard.signId}
                        standard={country.signStandard}
                        speedUnit={country.speedUnit}
                        drivingSide={country.drivingSide}
                        className="w-24 h-24"
                      />
                    </div>
                  )}

                  <p className="text-[15px] text-[#1A1918] leading-relaxed">
                    {activeLessonCard.body}
                  </p>

                  {activeLessonCard.keyFact && (
                    <div className="px-3.5 py-2.5 rounded-[14px] bg-[#E8F3EE] text-[#0F503C] text-[13px] font-extrabold">
                      {activeLessonCard.keyFact}
                    </div>
                  )}
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Prev / Save / Next-Complete Bar */}
      <div className="mt-5 pt-2 flex items-center justify-between gap-2.5">
        <button
          type="button"
          disabled={cardIndex === 0}
          onClick={() => setCardIndex((i) => Math.max(0, i - 1))}
          className="h-12 px-4 rounded-full bg-[#ECEBE9] text-[#1A1918] text-[14px] font-bold flex items-center gap-1 disabled:opacity-40 active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          {ui.prev}
        </button>

        <button
          type="button"
          onClick={toggleSaveCard}
          className={`h-12 px-4 rounded-full gw-shadow-card flex items-center gap-1.5 text-[14px] font-bold active:scale-95 transition-transform cursor-pointer ${
            isCardSaved ? 'bg-[#0F503C] text-white' : 'bg-white text-[#1A1918]'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={isCardSaved ? 'currentColor' : 'none'} />
          {isCardSaved ? ui.saved : ui.save}
        </button>

        <button
          type="button"
          onClick={() => {
            if (isLast) {
              markLessonComplete(topicId);
              showToast(ui.lessonCompleted, 'success');
              onBack();
            } else {
              setCardIndex((i) => i + 1);
            }
          }}
          className="flex-1 h-12 rounded-full bg-[#1A1918] text-white text-[14.5px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
        >
          {isLast ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? ui.lessonCompleted : ui.markLessonComplete}
            </>
          ) : (
            <>
              {ui.next}
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
