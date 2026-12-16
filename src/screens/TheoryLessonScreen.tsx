import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  RotateCw,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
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
  const { state, country, isRtl, markLessonComplete, markFlashcardMastered, showToast } = useAppStore();
  const lesson = getTopicLesson(topicId, country, state.language);
  const ui = getUiStrings(state.language);
  const statutory = REGIONAL_STATUTORY_PACKS[country.code];
  const isCompleted = state.completedLessons.includes(topicId);

  const totalCards = lesson.cards.length + (statutory ? 1 : 0);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [savedCards, setSavedCards] = useState<number[]>([]);
  const [quickCheckChoice, setQuickCheckChoice] = useState<number | null>(null);

  const isStatutoryCard = Boolean(statutory) && cardIndex === 0;
  const activeLessonCard = statutory
    ? lesson.cards[cardIndex - 1]
    : lesson.cards[cardIndex];
  const isLast = cardIndex >= totalCards - 1;
  const isCardSaved = savedCards.includes(cardIndex);

  const goToCard = (nextIdx: number) => {
    markFlashcardMastered(`${topicId}:${cardIndex}`);
    setFlipped(false);
    setQuickCheckChoice(null);
    setCardIndex(nextIdx);
  };

  useEffect(() => {
    if (flipped) {
      markFlashcardMastered(`${topicId}:${cardIndex}`);
    }
  }, [flipped, topicId, cardIndex, markFlashcardMastered]);

  const toggleSaveCard = () => {
    setSavedCards((prev) =>
      prev.includes(cardIndex) ? prev.filter((i) => i !== cardIndex) : [...prev, cardIndex],
    );
    showToast(isCardSaved ? 'Removed from saved flashcards' : ui.saved, 'default');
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
            {ui.practiceThisTopic.split(' ')[0]}
          </button>
        </div>

        {/* Smooth Progress Bar */}
        <div className="mb-4">
          <div className="h-2 rounded-full bg-[#ECEBE9] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0F503C] transition-all duration-300"
              style={{ width: `${Math.round(((cardIndex + 1) / Math.max(1, totalCards)) * 100)}%` }}
            />
          </div>
        </div>

        {/* Interactive Flip Flashcard */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.button
            key={`${cardIndex}-${flipped ? 'back' : 'front'}`}
            type="button"
            onClick={() => setFlipped((f) => !f)}
            initial={{ opacity: 0, rotateY: flipped ? -14 : 14, scale: 0.98 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.2, 0.9, 0.3, 1] }}
            className={`w-full text-left rounded-[26px] p-5 gw-shadow-card min-h-[360px] flex flex-col justify-between cursor-pointer active:scale-[0.99] transition-colors ${
              flipped ? 'bg-[#0F503C] text-white' : 'bg-white text-[#1A1918]'
            }`}
          >
            {!flipped ? (
              /* FLASHCARD FRONT */
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F3EE] text-[#0F503C] text-[11px] font-extrabold uppercase tracking-wider">
                    {isStatutoryCard ? (
                      <ShieldAlert className="w-3.5 h-3.5" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}
                    Flashcard
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#6E6D6B]">
                    <RotateCw className="w-3.5 h-3.5" /> Tap to flip
                  </span>
                </div>

                <h2 className="text-[22px] font-extrabold leading-snug">
                  {isStatutoryCard ? `${country.flag} ${country.name} Rules` : activeLessonCard?.heading}
                </h2>

                {isStatutoryCard && statutory ? (
                  <p className="text-[14.5px] text-[#6E6D6B] leading-relaxed">
                    {lesson.summary}
                  </p>
                ) : (
                  activeLessonCard?.signId && (
                    <div className="flex justify-center py-4 rounded-[18px] bg-[#F7F7F5]">
                      <SignGraphic
                        signId={activeLessonCard.signId}
                        standard={country.signStandard}
                        speedUnit={country.speedUnit}
                        drivingSide={country.drivingSide}
                        className="w-28 h-28"
                      />
                    </div>
                  )
                )}

                {!isStatutoryCard && !activeLessonCard?.signId && (
                  <p className="text-[14.5px] text-[#6E6D6B] leading-relaxed">
                    Recall the official {country.authority} rule for this topic, then tap this card to reveal the full rule & key exam takeaway.
                  </p>
                )}
              </div>
            ) : (
              /* FLASHCARD BACK */
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#B8E94A] text-[11px] font-extrabold uppercase tracking-wider">
                    Official Rule
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-white/75">
                    <RotateCw className="w-3.5 h-3.5" /> Tap to flip back
                  </span>
                </div>

                {isStatutoryCard && statutory ? (
                  <div className="space-y-2.5 text-[13.5px] leading-relaxed">
                    <div className="p-3 rounded-[14px] bg-white/10">
                      <strong className="text-[#B8E94A]">Speeds:</strong> {statutory.speedSummary}
                    </div>
                    <div className="p-3 rounded-[14px] bg-white/10">
                      <strong className="text-[#B8E94A]">Alcohol (BAC):</strong> {statutory.bacLimit}
                    </div>
                    <div className="p-3 rounded-[14px] bg-white/10">
                      <strong className="text-[#B8E94A]">Points / Caps:</strong> {statutory.demeritSystem}
                    </div>
                    {statutory.recentReform && (
                      <div className="p-3 rounded-[14px] bg-[#B8E94A] text-[#1A1918] text-[12.5px] font-bold">
                        2025–2027 Update: {statutory.recentReform}
                      </div>
                    )}
                  </div>
                ) : (
                  activeLessonCard && (
                    <div className="space-y-3.5">
                      <p className="text-[15.5px] leading-relaxed text-white/95">
                        {activeLessonCard.body}
                      </p>
                      {activeLessonCard.keyFact && (
                        <div className="px-3.5 py-2.5 rounded-[14px] bg-[#B8E94A] text-[#1A1918] text-[13px] font-extrabold">
                          {activeLessonCard.keyFact}
                        </div>
                      )}
                      {activeLessonCard.memoryTrick && (
                        <div className="px-3.5 py-2.5 rounded-[14px] bg-white/12 border border-white/15 text-white text-[13px] leading-snug">
                          <div className="flex items-center gap-1.5 text-[#B8E94A] text-[11px] font-extrabold uppercase tracking-wider mb-1">
                            <Lightbulb className="w-3.5 h-3.5" /> Memory Trick
                          </div>
                          {activeLessonCard.memoryTrick}
                        </div>
                      )}
                    </div>
                  )
                )}
              </div>
            )}

            <div className="pt-3 flex items-center justify-between text-[11.5px] font-bold opacity-65">
              <span>{country.handbookName}</span>
              <span>{flipped ? 'Back' : 'Front'}</span>
            </div>
          </motion.button>
        </AnimatePresence>

        {/* Interactive 1-Tap Quick Check */}
        {!isStatutoryCard && activeLessonCard?.quickCheck && (
          <div className="mt-3.5 rounded-[22px] bg-white p-4 gw-shadow-card">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F503C] mb-1.5">
              <Zap className="w-3.5 h-3.5" /> Quick Memory Check
            </div>
            <p className="text-[13.5px] font-bold text-[#1A1918] mb-2.5">
              {activeLessonCard.quickCheck.q}
            </p>
            <div className="space-y-1.5">
              {activeLessonCard.quickCheck.options.map((opt, idx) => {
                const isSelected = quickCheckChoice === idx;
                const isCorrect = idx === activeLessonCard.quickCheck!.answerIndex;
                const revealed = quickCheckChoice !== null;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setQuickCheckChoice(idx)}
                    className={`w-full text-left px-3 py-2 rounded-[12px] text-[12.5px] font-bold transition-colors cursor-pointer ${
                      !revealed
                        ? 'bg-[#F7F7F5] text-[#1A1918] hover:bg-[#ECEBE9]'
                        : isCorrect
                          ? 'bg-[#DCF4E6] text-[#0F503C]'
                          : isSelected
                            ? 'bg-[#FDECEC] text-[#D9383A]'
                            : 'bg-[#F7F7F5] text-[#6E6D6B]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Prev / Save / Next-Complete Bar */}
      <div className="mt-5 pt-2 flex items-center justify-between gap-2.5">
        <button
          type="button"
          disabled={cardIndex === 0}
          onClick={() => goToCard(Math.max(0, cardIndex - 1))}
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
            markFlashcardMastered(`${topicId}:${cardIndex}`);
            if (isLast) {
              markLessonComplete(topicId);
              showToast(ui.lessonCompleted, 'success');
              onBack();
            } else {
              goToCard(cardIndex + 1);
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
