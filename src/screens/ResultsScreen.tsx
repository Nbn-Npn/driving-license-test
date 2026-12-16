import { ArrowLeft, CheckCircle2, Clock, ShieldCheck, Video, XCircle } from 'lucide-react';
import { useState } from 'react';
import { getUiStrings } from '../data/i18n';
import { formatQuestion, QUESTIONS } from '../data/questions';
import { useAppStore } from '../store/useAppStore';
import type { QuizResult } from '../types/app';
import { BottomSheet } from '../components/ui/BottomSheet';
import { CheckMascot3D } from '../components/ui/Icons3D';

export function ResultsScreen({
  result,
  onBackHome,
  onRestart,
  onNextTest,
  onOpenHazard,
}: {
  result: QuizResult;
  onBackHome: () => void;
  onRestart: () => void;
  onNextTest: () => void;
  onOpenHazard?: () => void;
}) {
  const { state, country, isRtl } = useAppStore();
  const ui = getUiStrings(state.language);
  const [showReview, setShowReview] = useState(false);

  const fmtTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-full flex flex-col justify-between px-4 pb-7">
      <div>
        {/* Top Bar */}
        <div className="pt-2 pb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackHome}
            className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[18px] font-extrabold text-[#1A1918]">{ui.resultsTitle}</h1>
          <button
            type="button"
            onClick={onRestart}
            className="px-3 py-1.5 rounded-full bg-[#ECEBE9] text-[13px] font-bold text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
          >
            {ui.restart}
          </button>
        </div>

        {/* Mascot + Score */}
        <div className="flex flex-col items-center text-center pt-4 pb-6">
          {result.mode === 'exam' && result.authorityLabel && (
            <span className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F503C] text-white text-[11px] font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B8E94A]" /> {result.authorityLabel} • Official Exam Report
            </span>
          )}
          <CheckMascot3D passed={result.passed} className="w-32 h-32" />
          <h2 className="mt-3 text-[28px] font-extrabold tracking-tight text-[#1A1918]">
            {result.passed ? ui.testPassed : ui.keepPracticing}
          </h2>
          <p className="mt-1 text-[14px] text-[#6E6D6B] max-w-[290px]">
            {result.passed
              ? `Great work! You passed the ${result.authorityLabel ?? country.authority} official threshold.`
              : `You answered ${result.correctCount} of ${result.totalQuestions} correctly. Review mistakes to hit ${result.passPercent}%.`}
          </p>

          <div className="mt-6 text-[54px] font-extrabold tracking-tight text-[#1A1918] tabular-nums leading-none">
            {result.scorePercent}%
          </div>
          <p className="mt-1 text-[13px] font-semibold text-[#6E6D6B] tabular-nums">
            {result.weightedPointsEarned !== undefined && result.weightedPointsTotal !== undefined
              ? `${result.weightedPointsEarned} / ${result.weightedPointsTotal} weighted pts (${result.correctCount}/${result.totalQuestions} Qs)`
              : result.errorPointsTotal !== undefined && result.maxErrorPoints !== undefined
                ? `${result.errorPointsTotal} / ${result.maxErrorPoints} max Fehlerpunkte • ${result.fivePointErrors ?? 0} × 5-pt errors (${result.correctCount}/${result.totalQuestions} Qs)`
                : `${result.correctCount} / ${result.totalQuestions} correct`}
          </p>

          {result.mode === 'exam' && (
            <div className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-bold text-[#6E6D6B] tabular-nums">
              <Clock className="w-3.5 h-3.5" />
              Time: {fmtTime(result.elapsedSec)}
              {result.durationSec ? ` / ${fmtTime(result.durationSec)}` : ''}
            </div>
          )}

          {result.capFailureReason && (
            <div className="mt-3 px-4 py-2.5 rounded-2xl bg-[#FDECEC] text-[#DC2626] text-[12.5px] font-bold">
              {result.capFailureReason}
            </div>
          )}
        </div>

        {/* Section Breakdown Cards (e.g. NSW DKT, NY DMV) */}
        {result.sectionResults && result.sectionResults.length > 0 && (
          <div className="mb-4 space-y-2">
            {result.sectionResults.map((sec) => (
              <div
                key={sec.title}
                className="bg-white rounded-[18px] px-4 py-3 gw-shadow-card flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-[13.5px] font-extrabold text-[#1A1918]">{sec.title}</p>
                  <p className="text-[11.5px] text-[#6E6D6B] tabular-nums">
                    {sec.correct} / {sec.total} correct (min {sec.minCorrect})
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase ${
                    sec.passed ? 'bg-[#E8F3EE] text-[#0F503C]' : 'bg-[#FDECEC] text-[#DC2626]'
                  }`}
                >
                  {sec.passed ? 'Pass' : 'Fail'}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Pass Mark Bar Card */}
        <div className="bg-white rounded-[22px] p-5 gw-shadow-card">
          <div className="relative h-4 rounded-full bg-[#ECEBE9] overflow-visible">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                result.passed ? 'bg-[#0F503C]' : 'bg-[#F5B433]'
              }`}
              style={{ width: `${Math.max(4, result.scorePercent)}%` }}
            />
            {/* Pass mark vertical tick */}
            <div
              className="absolute -top-1.5 -bottom-1.5 w-0.5 bg-[#1A1918]"
              style={{ left: `${result.passPercent}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11.5px] font-bold text-[#9E9D9A] tabular-nums">
            <span>0</span>
            <span className="text-[#0F503C] uppercase tracking-wider">
              {ui.passMark}: {result.passPercent}%
            </span>
            <span>100</span>
          </div>
        </div>
      </div>

      {/* Hazard Perception Part 2 CTA (for countries with official hazard test) */}
      {result.mode === 'exam' && country.hasHazardPerception && onOpenHazard && (
        <button
          type="button"
          onClick={onOpenHazard}
          className="mt-5 w-full py-3.5 rounded-full bg-[#0F503C] text-white text-[14px] font-extrabold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
        >
          <Video className="w-4 h-4 text-[#B8E94A]" />
          Start Part 2: Hazard Perception Clips
        </button>
      )}

      {/* Bottom Dual Pill CTAs */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setShowReview(true)}
          className="py-4 rounded-full bg-[#ECEBE9] text-[#1A1918] text-[14.5px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
        >
          {ui.reviewAnswers}
        </button>
        <button
          type="button"
          onClick={onNextTest}
          className="py-4 rounded-full bg-[#1A1918] text-white text-[14.5px] font-bold active:scale-[0.98] transition-transform cursor-pointer"
        >
          {ui.nextTest}
        </button>
      </div>

      {/* Review Answers iOS Bottom Sheet */}
      <BottomSheet
        open={showReview}
        onClose={() => setShowReview(false)}
        title="Answer Breakdown"
        subtitle={`${result.correctCount} correct • ${result.totalQuestions - result.correctCount} missed`}
      >
        <div className="space-y-3">
          {result.questionIds.map((qId, idx) => {
            const raw = QUESTIONS.find((q) => q.id === qId);
            if (!raw) return null;
            const q = formatQuestion(raw, country, state.language);
            const chosen = result.answers[qId];
            const isCorrect = chosen === q.correctIndex;

            return (
              <div key={qId} className="bg-white rounded-[18px] p-4 gw-shadow-card space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11.5px] font-extrabold text-[#6E6D6B]">
                    Question {idx + 1}
                  </span>
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#0F503C]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#DC2626]">
                      <XCircle className="w-3.5 h-3.5" /> Missed
                    </span>
                  )}
                </div>
                <p className="text-[14px] font-bold text-[#1A1918]">{q.prompt}</p>
                {!isCorrect && chosen !== undefined && (
                  <p className="text-[12.5px] font-semibold text-[#DC2626]">
                    Your answer: {q.options[chosen]}
                  </p>
                )}
                <p className="text-[12.5px] font-semibold text-[#0F503C]">
                  Correct: {q.options[q.correctIndex]}
                </p>
                <p className="text-[12px] text-[#6E6D6B] leading-snug">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </BottomSheet>
    </div>
  );
}
