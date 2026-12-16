import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  Brain,
  CheckCircle2,
  ChevronLeft,
  Eye,
  Lightbulb,
  RotateCcw,
  RotateCw,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getUiStrings } from '../data/i18n';
import { REGIONAL_STATUTORY_PACKS } from '../data/regionalTheoryPacks';
import {
  getInterleavedReviewDeck,
  getTopicLesson,
  type LessonCard,
} from '../data/theoryLessons';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute, TopicId } from '../types/app';
import { ScenarioDiagram, SignGraphic } from '../components/ui/SignGraphic';

interface StudyDeckItem {
  cardKey: string;
  topicId: TopicId;
  topicLabel: string;
  isStatutory?: boolean;
  card?: LessonCard;
}

export function TheoryLessonScreen({
  topicId = 'signs',
  smartReview = false,
  onBack,
  onNavigate,
}: {
  topicId?: TopicId;
  smartReview?: boolean;
  onBack: () => void;
  onNavigate: (route: ActiveRoute) => void;
}) {
  const { state, country, isRtl, markLessonComplete, rateFlashcard, showToast } = useAppStore();
  const ui = getUiStrings(state.language);
  const statutory = REGIONAL_STATUTORY_PACKS[country.code];
  const lesson = getTopicLesson(topicId, country, state.language);

  // Build mutable study deck so "Again" can re-queue cards at the end of the session
  const [deck, setDeck] = useState<StudyDeckItem[]>(() => {
    if (smartReview) {
      return getInterleavedReviewDeck(country, state.language, state.flashcardSrs, 15).map(
        (item) => ({
          cardKey: item.cardKey,
          topicId: item.topicId,
          topicLabel: item.topicTitle,
          card: item.card,
        }),
      );
    }

    const items: StudyDeckItem[] = [];
    if (statutory) {
      items.push({
        cardKey: `${topicId}:0`,
        topicId,
        topicLabel: lesson.title,
        isStatutory: true,
      });
    }
    const offset = statutory ? 1 : 0;
    lesson.cards.forEach((c, idx) => {
      items.push({
        cardKey: `${topicId}:${idx + offset}`,
        topicId,
        topicLabel: lesson.title,
        card: c,
      });
    });
    return items;
  });

  // Rebuild deck if language/country changes at start
  useEffect(() => {
    if (smartReview) {
      setDeck(
        getInterleavedReviewDeck(country, state.language, state.flashcardSrs, 15).map((item) => ({
          cardKey: item.cardKey,
          topicId: item.topicId,
          topicLabel: item.topicTitle,
          card: item.card,
        })),
      );
      setCardIndex(0);
      setFlipped(false);
      setQuickCheckChoice(null);
    }
  }, [smartReview, country.code, state.language]);

  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [savedCards, setSavedCards] = useState<string[]>([]);
  const [quickCheckChoice, setQuickCheckChoice] = useState<number | null>(null);
  const [requeuedKeys, setRequeuedKeys] = useState<string[]>([]);

  const totalCards = Math.max(1, deck.length);
  const currentItem = deck[Math.min(cardIndex, totalCards - 1)];
  const isStatutoryCard = Boolean(currentItem?.isStatutory);
  const activeLessonCard = currentItem?.card;
  const isLast = cardIndex >= deck.length - 1;
  const isCardSaved = currentItem ? savedCards.includes(currentItem.cardKey) : false;

  const srsState = currentItem ? state.flashcardSrs[currentItem.cardKey] : undefined;
  const leitnerBox = srsState?.box ?? 1;

  const goToCard = (nextIdx: number) => {
    setFlipped(false);
    setQuickCheckChoice(null);
    setCardIndex(Math.max(0, Math.min(deck.length - 1, nextIdx)));
  };

  const toggleSaveCard = () => {
    if (!currentItem) return;
    setSavedCards((prev) =>
      prev.includes(currentItem.cardKey)
        ? prev.filter((k) => k !== currentItem.cardKey)
        : [...prev, currentItem.cardKey],
    );
    showToast(isCardSaved ? 'Removed from saved flashcards' : ui.saved, 'default');
  };

  const handleRate = (rating: 'again' | 'hard' | 'easy') => {
    if (!currentItem) return;
    rateFlashcard(currentItem.cardKey, rating);

    if (rating === 'again') {
      // Re-queue to end of current session for true Leitner active recall
      setRequeuedKeys((prev) => [...prev, currentItem.cardKey]);
      setDeck((prev) => [...prev, currentItem]);
      showToast('Re-queued in this session for active recall', 'default');
      setFlipped(false);
      setQuickCheckChoice(null);
      setCardIndex((idx) => idx + 1);
      return;
    }

    if (isLast) {
      if (!smartReview) {
        markLessonComplete(topicId);
        showToast(ui.lessonCompleted, 'success');
      } else {
        showToast('Smart Review complete! Spaced intervals updated.', 'success');
      }
      onBack();
    } else {
      goToCard(cardIndex + 1);
    }
  };

  const headerTitle = smartReview
    ? 'Smart Review (SRS)'
    : `${country.flag} ${lesson.title}`;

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

          <div className="text-center min-w-0">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F503C] block truncate">
              {headerTitle}
            </span>
            <p className="text-[12px] font-bold text-[#6E6D6B] tabular-nums">
              {ui.cardOf} {cardIndex + 1} / {deck.length}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onNavigate({
                name: 'test-options',
                topicId: smartReview ? 'random' : topicId,
              })
            }
            className="px-3 py-1.5 rounded-full bg-[#ECEBE9] text-[12px] font-bold text-[#1A1918] active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            {ui.practiceThisTopic.split(' ')[0]}
          </button>
        </div>

        {/* Road & Traffic Signs Integrated Switcher (Study Cards | Sign Atlas & Guess Game) */}
        {!smartReview && topicId === 'signs' && (
          <div className="bg-[#ECEBE9] p-1 rounded-full grid grid-cols-2 gap-1 mb-3">
            <button
              type="button"
              className="py-1.5 rounded-full bg-white text-[#1A1918] text-[12px] font-extrabold gw-shadow-card"
            >
              Study Cards
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'road-signs' })}
              className="py-1.5 rounded-full text-[#6E6D6B] text-[12px] font-extrabold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0F503C]" /> Sign Atlas & Game
            </button>
          </div>
        )}

        {/* Smooth Progress Bar */}
        <div className="mb-4">
          <div className="h-2 rounded-full bg-[#ECEBE9] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0F503C] transition-all duration-300"
              style={{ width: `${Math.round(((cardIndex + 1) / Math.max(1, deck.length)) * 100)}%` }}
            />
          </div>
        </div>

        {/* Interactive Active Recall + Dual Coding Flashcard */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.button
            key={`${cardIndex}-${currentItem?.cardKey}-${flipped ? 'back' : 'front'}`}
            type="button"
            onClick={() => setFlipped((f) => !f)}
            initial={{ opacity: 0, rotateY: flipped ? -14 : 14, scale: 0.98 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.2, 0.9, 0.3, 1] }}
            className={`w-full text-left rounded-[26px] p-5 gw-shadow-card min-h-[340px] flex flex-col justify-between cursor-pointer active:scale-[0.99] transition-colors ${
              flipped ? 'bg-[#0F503C] text-white' : 'bg-white text-[#1A1918]'
            }`}
          >
            {!flipped ? (
              /* FLASHCARD FRONT (Active Recall + Dual Coding Visual) */
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F3EE] text-[#0F503C] text-[10.5px] font-extrabold uppercase tracking-wider">
                      {isStatutoryCard ? (
                        <ShieldAlert className="w-3.5 h-3.5" />
                      ) : smartReview ? (
                        <Brain className="w-3.5 h-3.5" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                      {smartReview ? currentItem?.topicLabel : 'Active Recall'}
                    </span>
                    <span className="px-2 py-1 rounded-full bg-[#ECEBE9] text-[#1A1918] text-[10.5px] font-extrabold tabular-nums">
                      Box {leitnerBox}/5
                    </span>
                    {requeuedKeys.includes(currentItem?.cardKey ?? '') && (
                      <span className="px-2 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[10.5px] font-extrabold">
                        Retry
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#6E6D6B]">
                    <RotateCw className="w-3.5 h-3.5" /> Tap to flip
                  </span>
                </div>

                <h2 className="text-[21px] font-extrabold leading-snug">
                  {isStatutoryCard ? `${country.flag} ${country.name} Rules` : activeLessonCard?.heading}
                </h2>

                {isStatutoryCard && statutory ? (
                  <p className="text-[14.5px] text-[#6E6D6B] leading-relaxed">
                    {lesson.summary}
                  </p>
                ) : activeLessonCard?.scenarioId ? (
                  <div className="rounded-[18px] overflow-hidden">
                    <ScenarioDiagram scenarioId={activeLessonCard.scenarioId} country={country} />
                  </div>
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

                {!isStatutoryCard && (
                  <div className="p-3 rounded-[14px] bg-[#F7F7F5] text-[#6E6D6B] text-[13px] font-medium leading-snug">
                    {activeLessonCard?.recallPrompt ??
                      `Recall the official ${country.authority} rule and memory trick for this topic before flipping.`}
                  </div>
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
                    <div className="space-y-3">
                      <p className="text-[15px] leading-relaxed text-white/95">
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
              <span>{flipped ? 'Rate recall below' : 'Try recalling first'}</span>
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

      {/* Bottom Action Bar: Pre-flip (Prev / Save / Reveal) vs Post-flip (Leitner SRS Ratings) */}
      {!flipped ? (
        <div className="mt-5 pt-2 flex items-center justify-between gap-2.5">
          <button
            type="button"
            disabled={cardIndex === 0}
            onClick={() => goToCard(cardIndex - 1)}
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
            onClick={() => setFlipped(true)}
            className="flex-1 h-12 rounded-full bg-[#1A1918] text-white text-[14.5px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            Reveal Answer
          </button>
        </div>
      ) : (
        <div className="mt-5 pt-2 space-y-2">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-wider text-[#6E6D6B]">
            How well did you recall this rule? (Leitner SRS)
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleRate('again')}
              className="h-12 rounded-full bg-[#FDECEC] text-[#DC2626] text-[12.5px] font-extrabold flex items-center justify-center gap-1 active:scale-95 transition-transform cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Again
            </button>
            <button
              type="button"
              onClick={() => handleRate('hard')}
              className="h-12 rounded-full bg-[#FEF3C7] text-[#B45309] text-[12.5px] font-extrabold flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            >
              Hard (1d)
            </button>
            <button
              type="button"
              onClick={() => handleRate('easy')}
              className="h-12 rounded-full bg-[#0F503C] text-white text-[12.5px] font-extrabold flex items-center justify-center gap-1 active:scale-95 transition-transform cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B8E94A]" />
              Easy ({[1, 3, 7, 14, 14][Math.min(4, leitnerBox)]}d)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
