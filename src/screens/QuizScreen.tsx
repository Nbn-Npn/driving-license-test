import {
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Power,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getUiStrings } from '../data/i18n';
import { formatQuestion, QUESTIONS } from '../data/questions';
import { useAppStore } from '../store/useAppStore';
import type { QuizResult, QuizSession } from '../types/app';
import { BottomSheet } from '../components/ui/BottomSheet';
import { ScenarioDiagram, SignGraphic } from '../components/ui/SignGraphic';

export function QuizScreen({
  initialSession,
  onExit,
  onComplete,
}: {
  initialSession: QuizSession;
  onExit: () => void;
  onComplete: (result: QuizResult) => void;
}) {
  const {
    state,
    country,
    toggleBookmark,
    recordQuestionAnswer,
    recordQuizResult,
    showToast,
  } = useAppStore();

  const [session, setSession] = useState<QuizSession>(initialSession);
  const [secondsLeft, setSecondsLeft] = useState<number>(initialSession.durationSec);
  const [showLeaveSheet, setShowLeaveSheet] = useState(false);
  const [showExplainSheet, setShowExplainSheet] = useState(false);
  const [dualText, setDualText] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const ui = getUiStrings(state.language);

  const currentQuestionRaw = useMemo(
    () => QUESTIONS.find((q) => q.id === session.questionIds[session.currentIndex]) ?? QUESTIONS[0],
    [session.questionIds, session.currentIndex],
  );

  const question = useMemo(
    () => formatQuestion(currentQuestionRaw, country, state.language),
    [currentQuestionRaw, country, state.language],
  );
  const englishQuestion = useMemo(
    () => formatQuestion(currentQuestionRaw, country, 'en'),
    [currentQuestionRaw, country],
  );

  // Countdown Timer
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft > 0]);

  // Center active pill in question strip
  useEffect(() => {
    const el = stripRef.current?.children[session.currentIndex] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [session.currentIndex]);

  const speakCurrent = () => {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis unavailable in this browser', 'default');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      `${question.prompt}. ${question.options.map((o, i) => `Option ${String.fromCharCode(65 + i)}: ${o}`).join('. ')}`,
    );
    utter.lang = question.isRtl ? 'he-IL' : 'en-GB';
    window.speechSynthesis.speak(utter);
  };

  useEffect(() => {
    if (state.settings.voiceReadAloud) {
      speakCurrent();
    }
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [question.id, state.settings.voiceReadAloud]);

  const selectedAnswer = session.answers[question.id];
  const hasAnswered = selectedAnswer !== undefined;
  const isBookmarked = state.bookmarks.includes(question.id);

  const selectOption = (optIndex: number) => {
    if (session.instantFeedback && hasAnswered) return;
    const isCorrect = optIndex === question.correctIndex;
    if (!hasAnswered) {
      recordQuestionAnswer(question.id, isCorrect);
    }
    setSession((prev) => ({
      ...prev,
      answers: { ...prev.answers, [question.id]: optIndex },
    }));
  };

  const finishQuiz = () => {
    let correctCount = 0;
    let weightedEarned = 0;
    let weightedTotal = 0;
    let safetyErrors = 0;
    let rightOfWayErrors = 0;
    let critical4PtMisses = 0;

    for (const qId of session.questionIds) {
      const qObj = QUESTIONS.find((item) => item.id === qId);
      if (!qObj) continue;
      const pts = qObj.points ?? 1;
      weightedTotal += pts;
      const isCorrect = session.answers[qId] === qObj.correctIndex;
      if (isCorrect) {
        correctCount += 1;
        weightedEarned += pts;
      } else {
        if (qObj.errorCategoryFlag === 'TRAFFIC_SAFETY') safetyErrors += 1;
        if (qObj.errorCategoryFlag === 'RIGHT_OF_WAY') rightOfWayErrors += 1;
        if (qObj.errorCategoryFlag === 'CRITICAL_4PT' || pts === 4) critical4PtMisses += 1;
      }
    }

    const total = Math.max(1, session.questionIds.length);
    const scorePercent = session.weightedScoring
      ? Math.round((weightedEarned / Math.max(1, weightedTotal)) * 100)
      : Math.round((correctCount / total) * 100);

    let capFailureReason: string | undefined;
    if (session.safetyErrorCap !== undefined && safetyErrors > session.safetyErrorCap) {
      capFailureReason = `Exceeded Traffic Safety error cap (${safetyErrors}/${session.safetyErrorCap} allowed)`;
    } else if (session.rightOfWayCap !== undefined && rightOfWayErrors > session.rightOfWayCap) {
      capFailureReason = `Exceeded Right-of-Way error cap (${rightOfWayErrors}/${session.rightOfWayCap} allowed)`;
    } else if (
      session.critical4PtFailCount !== undefined &&
      critical4PtMisses >= session.critical4PtFailCount
    ) {
      capFailureReason = `Missed ${critical4PtMisses} critical 4-point questions (automatic fail)`;
    }

    const result: QuizResult = {
      sessionId: session.id,
      title: session.title,
      mode: session.mode,
      topicId: session.topicId,
      questionIds: session.questionIds,
      answers: session.answers,
      correctCount,
      totalQuestions: total,
      scorePercent,
      passPercent: session.passPercent,
      passed: scorePercent >= session.passPercent && !capFailureReason,
      elapsedSec: Math.max(1, session.durationSec - secondsLeft),
      weightedPointsEarned: session.weightedScoring ? weightedEarned : undefined,
      weightedPointsTotal: session.weightedScoring ? weightedTotal : undefined,
      capFailureReason,
    };
    recordQuizResult(result);
    onComplete(result);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const isLast = session.currentIndex >= session.questionIds.length - 1;

  return (
    <div dir={question.isRtl ? 'rtl' : 'ltr'} className="min-h-full flex flex-col justify-between px-4 pb-6">
      <div>
        {/* Top Bar */}
        <div className="pt-2 pb-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowLeaveSheet(true)}
            aria-label="Leave Test"
            className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            <Power className="w-4 h-4" />
          </button>

          <div className="text-center">
            <p className="text-[16px] font-extrabold text-[#1A1918] tabular-nums leading-tight">
              {session.durationSec > 0 ? formatTime(secondsLeft) : ui.practiceTitle}
            </p>
            <p className="text-[11.5px] font-semibold text-[#6E6D6B] tabular-nums">
              {session.currentIndex + 1} / {session.questionIds.length} {ui.questionsLabel}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {state.language !== 'en' && (
              <button
                type="button"
                onClick={() => setDualText((d) => !d)}
                className={`h-9 px-2.5 rounded-full text-[11px] font-extrabold cursor-pointer transition-colors ${
                  dualText ? 'bg-[#0F503C] text-white' : 'bg-white text-[#1A1918] gw-shadow-card'
                }`}
              >
                Dual
              </button>
            )}
            <button
              type="button"
              onClick={speakCurrent}
              aria-label="Read question aloud"
              className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowExplainSheet(true)}
              aria-label="Hint and options"
              className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Question Number Pill Strip */}
        <div ref={stripRef} className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 mb-3">
          {session.questionIds.map((qId, idx) => {
            const qObj = QUESTIONS.find((item) => item.id === qId);
            const ans = session.answers[qId];
            const isCurrent = idx === session.currentIndex;
            const answered = ans !== undefined;
            const isRight = answered && qObj && ans === qObj.correctIndex;

            let pillStyle = 'bg-[#ECEBE9] text-[#6E6D6B] border-transparent';
            if (answered && session.instantFeedback) {
              pillStyle = isRight
                ? 'bg-[#0F503C] text-white border-[#0F503C]'
                : 'bg-[#DC2626] text-white border-[#DC2626]';
            } else if (answered) {
              pillStyle = 'bg-[#0F503C]/15 text-[#0F503C] border-[#0F503C]/30';
            }

            if (isCurrent) {
              pillStyle = answered && session.instantFeedback
                ? isRight
                  ? 'bg-[#0F503C] text-white ring-2 ring-[#1A1918] ring-offset-2'
                  : 'bg-[#DC2626] text-white ring-2 ring-[#1A1918] ring-offset-2'
                : 'bg-white text-[#1A1918] border-[2px] border-[#1A1918]';
            }

            return (
              <button
                key={qId}
                type="button"
                disabled={Boolean(session.noBacktrack && idx < session.currentIndex)}
                onClick={() => setSession((prev) => ({ ...prev, currentIndex: idx }))}
                className={`w-9 h-9 rounded-[11px] border shrink-0 text-[13px] font-extrabold tabular-nums flex items-center justify-center transition-all cursor-pointer disabled:opacity-40 ${pillStyle}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Visual Scenario / Road Sign Card (when present) */}
        {question.signId && (
          <div className="mb-4 bg-white rounded-[22px] p-4 gw-shadow-card flex items-center justify-between gap-4">
            <div className="w-24 h-24 rounded-[18px] bg-[#F7F7F5] flex items-center justify-center shrink-0">
              <SignGraphic
                signId={question.signId}
                standard={country.signStandard}
                speedUnit={country.speedUnit}
                drivingSide={country.drivingSide}
                className="w-20 h-20"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E8F3EE] text-[#0F503C]">
                {country.flag} {country.signStandard === 'mutcd' ? 'MUTCD Sign' : 'Vienna Sign'}
              </span>
              <p className="mt-1.5 text-[12.5px] font-medium text-[#6E6D6B]">
                Identify the exact legal requirement for this sign in {country.name}.
              </p>
            </div>
          </div>
        )}

        {!question.signId && question.scenarioId && (
          <div className="mb-4">
            <ScenarioDiagram scenarioId={question.scenarioId} country={country} />
          </div>
        )}

        {/* Weighted Points / Safety Flag Badges */}
        {(session.weightedScoring || session.noBacktrack) && (
          <div className="flex items-center gap-1.5 mb-2">
            {session.weightedScoring && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#ECEBE9] text-[#1A1918] text-[11px] font-extrabold tabular-nums">
                Weight: {question.points ?? 1} pts
              </span>
            )}
            {session.noBacktrack && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#FDECEC] text-[#DC2626] text-[11px] font-extrabold">
                No Backtracking
              </span>
            )}
          </div>
        )}

        {/* Question Prompt */}
        <h2 className="text-[19px] font-extrabold text-[#1A1918] leading-snug mb-3">
          {question.prompt}
        </h2>
        {dualText && state.language !== 'en' && (
          <p dir="ltr" className="text-[13px] font-semibold text-[#6E6D6B] mb-4 leading-snug">
            {englishQuestion.prompt}
          </p>
        )}

        {/* Answer Option Cards */}
        <div className="space-y-2.5">
          {question.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = selectedAnswer === idx;
            const isCorrect = idx === question.correctIndex;

            let cardClass = 'bg-white border-transparent gw-shadow-card';
            let badgeClass = 'bg-[#ECEBE9] text-[#1A1918]';

            if (hasAnswered && session.instantFeedback) {
              if (isCorrect) {
                cardClass = 'bg-[#E8F3EE] border-[#0F503C]';
                badgeClass = 'bg-[#0F503C] text-white';
              } else if (isSelected && !isCorrect) {
                cardClass = 'bg-[#FDECEC] border-[#DC2626]';
                badgeClass = 'bg-[#DC2626] text-white';
              }
            } else if (isSelected) {
              cardClass = 'bg-white border-[#1A1918]';
              badgeClass = 'bg-[#1A1918] text-white';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => selectOption(idx)}
                className={`w-full p-3.5 rounded-[16px] border-2 flex items-start gap-3 text-left transition-all active:scale-[0.99] cursor-pointer ${cardClass}`}
              >
                <span
                  className={`w-7 h-7 rounded-[9px] text-[13px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${badgeClass}`}
                >
                  {letter}
                </span>
                <span className="text-[14.5px] font-semibold text-[#1A1918] leading-snug">
                  {opt}
                </span>
              </button>
            );
          })}
        </div>

        {/* Inline Quick Explanation Banner when Instant Feedback reveals answer */}
        {hasAnswered && session.instantFeedback && (
          <div className="mt-4 p-3.5 rounded-[16px] bg-white gw-shadow-card border border-[#0F503C]/15">
            <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#0F503C]">
              Official Rule Explanation
            </p>
            <p className="mt-1 text-[13px] text-[#1A1918] leading-relaxed">
              {question.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Action Bar matching Behance */}
      <div className="mt-6 pt-3 flex items-center justify-between gap-2.5">
        <button
          type="button"
          disabled={session.currentIndex === 0 || Boolean(session.noBacktrack)}
          onClick={() =>
            setSession((prev) => ({
              ...prev,
              currentIndex: Math.max(0, prev.currentIndex - 1),
            }))
          }
          className="w-12 h-12 rounded-full bg-[#ECEBE9] flex items-center justify-center text-[#1A1918] disabled:opacity-40 active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setShowExplainSheet(true)}
          aria-label="Open rule explanation"
          className="w-12 h-12 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
        >
          <BookOpen className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => {
            toggleBookmark(question.id);
            showToast(isBookmarked ? 'Removed from bookmarks' : 'Saved to bookmarks', 'default');
          }}
          aria-label="Bookmark question"
          className={`w-12 h-12 rounded-full gw-shadow-card flex items-center justify-center active:scale-95 transition-transform cursor-pointer ${
            isBookmarked ? 'bg-[#0F503C] text-white' : 'bg-white text-[#1A1918]'
          }`}
        >
          <Bookmark className="w-5 h-5" fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>

        <button
          type="button"
          onClick={() => {
            if (isLast) {
              finishQuiz();
            } else {
              setSession((prev) => ({ ...prev, currentIndex: prev.currentIndex + 1 }));
            }
          }}
          className="flex-1 h-12 rounded-full bg-[#1A1918] text-white text-[15px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
        >
          {isLast ? ui.finish : ui.next}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Explanation iOS Bottom Sheet */}
      <BottomSheet
        open={showExplainSheet}
        onClose={() => setShowExplainSheet(false)}
        title={ui.explanationTitle}
        subtitle={question.lawReference ?? `${country.authority} • ${country.handbookName}`}
      >
        <div className="space-y-3">
          <div className="bg-white rounded-[20px] p-4 gw-shadow-card">
            <p className="text-[14.5px] font-medium text-[#1A1918] leading-relaxed">
              {question.explanation}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowExplainSheet(false)}
            className="w-full py-3.5 rounded-full bg-[#1A1918] text-white text-[15px] font-bold cursor-pointer"
          >
            {ui.gotIt}
          </button>
        </div>
      </BottomSheet>

      {/* Leave Training Confirmation iOS Bottom Sheet (Behance Modal) */}
      <BottomSheet
        open={showLeaveSheet}
        onClose={() => setShowLeaveSheet(false)}
        title={ui.leaveTitle}
        subtitle={ui.quitSubtitle}
      >
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => setShowLeaveSheet(false)}
            className="w-full py-3.5 rounded-full bg-[#1A1918] text-white text-[15px] font-bold cursor-pointer"
          >
            {ui.leaveContinue}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowLeaveSheet(false);
              finishQuiz();
            }}
            className="w-full py-3.5 rounded-full bg-[#ECEBE9] text-[#1A1918] text-[15px] font-bold cursor-pointer"
          >
            {ui.leaveFinish}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowLeaveSheet(false);
              onExit();
            }}
            className="w-full py-3.5 rounded-full bg-[#FDECEC] text-[#DC2626] text-[15px] font-bold cursor-pointer"
          >
            {ui.leaveDiscard}
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
