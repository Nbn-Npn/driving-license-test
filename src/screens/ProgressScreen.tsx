import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { TOPICS } from '../data/countries';
import { HAZARD_CLIPS } from '../data/hazardClips';
import { getUiStrings } from '../data/i18n';
import { useAppStore } from '../store/useAppStore';
import { SegmentedControl, SplineChart, TopHeader } from '../components/ui/Controls';

const MONTHS = ['Nov 2026', 'Dec 2026', 'Jan 2027'];

export function ProgressScreen({
  onOpenProfile,
}: {
  onOpenProfile: () => void;
}) {
  const { state, country, subRegion, isRtl } = useAppStore();
  const ui = getUiStrings(state.language);
  const [tab, setTab] = useState<'theory' | 'practice' | 'exam'>('practice');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [monthIdx, setMonthIdx] = useState(1);

  const filteredHistory = state.testHistory.filter((item) => {
    const modeMatch = item.mode === tab;
    const topicMatch = selectedTopic === 'all' || item.topicId === selectedTopic;
    return modeMatch && topicMatch;
  });

  const activeHistory = filteredHistory.length > 0 ? filteredHistory : state.testHistory;
  const chartValues = activeHistory.map((h) => h.scorePercent);
  const chartLabels = activeHistory.map((h) => h.dateLabel);

  const testsTaken = activeHistory.length;
  const passRate = Math.round(
    (activeHistory.filter((h) => h.passed).length / Math.max(1, testsTaken)) * 100,
  );
  const avgScore = Math.round(
    activeHistory.reduce((acc, h) => acc + h.scorePercent, 0) / Math.max(1, testsTaken),
  );

  const hazardEntries = Object.values(state.hazardScores);
  const hazardAvg =
    hazardEntries.length > 0
      ? Math.round(
          (hazardEntries.reduce((a, b) => a + b, 0) / (hazardEntries.length * 5)) * 100,
        )
      : 64;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-28">
      <TopHeader
        title={ui.progressTitle}
        onOpenProfile={onOpenProfile}
      />

      <div className="space-y-4">
        <SegmentedControl
          value={tab}
          onChange={setTab}
          options={[
            { value: 'theory', label: ui.segTheory },
            { value: 'practice', label: ui.segPractice },
            { value: 'exam', label: ui.segExam },
          ]}
        />

        {/* Pass Readiness Summary */}
        <div className="bg-[#0F503C] text-white rounded-[22px] p-4 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-[#B8E94A] text-[11.5px] font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              {country.flag} {country.authority} {ui.readiness}
            </div>
            <p className="mt-1 text-[24px] font-extrabold tabular-nums leading-none">
              {avgScore}% {ui.ready}
            </p>
            <p className="text-[12px] text-white/80 mt-1">
              {ui.passMark}: {subRegion.passPercent}% ({subRegion.name})
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-white/12 text-right">
            <p className="text-[11px] text-white/75">{ui.mockRuns}</p>
            <p className="text-[18px] font-extrabold tabular-nums">{testsTaken}</p>
          </div>
        </div>

        {/* Theory / Practice Progress Card */}
        <section className="bg-white rounded-[22px] p-4 gw-shadow-card space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px] font-extrabold text-[#1A1918]">
              {tab === 'exam'
                ? ui.mockExam
                : tab === 'practice'
                  ? ui.segPractice
                  : ui.segTheory}
            </h2>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="bg-[#ECEBE9] rounded-full px-3 py-1.5 text-[12px] font-bold text-[#1A1918] outline-none cursor-pointer"
            >
              <option value="all">{ui.allCategories}</option>
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {ui.topics[t.id].title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-5 text-[13px] font-bold tabular-nums">
            <span className="text-[#6E6D6B]">
              {ui.testsTaken}: <strong className="text-[#1A1918]">{testsTaken}</strong>
            </span>
            <span className="text-[#6E6D6B]">
              {ui.passed}: <strong className="text-[#0F503C]">{passRate}%</strong>
            </span>
          </div>

          <SplineChart values={chartValues} labels={chartLabels} />

          {/* Month Selector */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => setMonthIdx((i) => Math.max(0, i - 1))}
              className="w-8 h-8 rounded-full bg-[#ECEBE9] flex items-center justify-center text-[#1A1918] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 text-[12.5px] font-bold">
              {MONTHS.map((m, idx) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonthIdx(idx)}
                  className={`px-2.5 py-1 rounded-full cursor-pointer ${
                    idx === monthIdx ? 'bg-[#1A1918] text-white' : 'text-[#6E6D6B]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMonthIdx((i) => Math.min(MONTHS.length - 1, i + 1))}
              className="w-8 h-8 rounded-full bg-[#ECEBE9] flex items-center justify-center text-[#1A1918] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Hazard Progress Card */}
        <section className="bg-white rounded-[22px] p-4 gw-shadow-card space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px] font-extrabold text-[#1A1918]">{ui.hazardProgress}</h2>
            <span className="px-3 py-1 rounded-full bg-[#ECEBE9] text-[12px] font-bold text-[#1A1918]">
              {ui.allCategories}
            </span>
          </div>

          <div className="flex items-center gap-5 text-[13px] font-bold tabular-nums">
            <span className="text-[#6E6D6B]">
              Clips done:{' '}
              <strong className="text-[#1A1918]">
                {hazardEntries.length}/{HAZARD_CLIPS.length}
              </strong>
            </span>
            <span className="text-[#6E6D6B]">
              Avg score: <strong className="text-[#0F503C]">{hazardAvg}%</strong>
            </span>
          </div>

          <SplineChart
            values={[48, 60, hazardAvg, Math.min(100, hazardAvg + 8)]}
            labels={['Clip 1', 'Clip 2', 'Clip 3', 'Clip 4']}
          />
        </section>
      </div>
    </div>
  );
}
