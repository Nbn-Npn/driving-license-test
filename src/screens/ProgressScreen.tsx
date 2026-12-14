import { Check, ChevronDown, ChevronLeft, ChevronRight, Layers, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { TOPICS } from '../data/countries';
import { HAZARD_CLIPS } from '../data/hazardClips';
import { getUiStrings } from '../data/i18n';
import { useAppStore } from '../store/useAppStore';
import { BottomSheet } from '../components/ui/BottomSheet';
import { SegmentedControl, SplineChart, TopHeader } from '../components/ui/Controls';
import { TopicIllustration } from '../components/ui/Icons3D';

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
  const [categorySheetOpen, setCategorySheetOpen] = useState(false);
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

  const selectedTopicLabel =
    selectedTopic === 'all'
      ? ui.allCategories
      : ui.topics[selectedTopic as keyof typeof ui.topics]?.title ?? ui.allCategories;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-32">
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
            <button
              type="button"
              onClick={() => setCategorySheetOpen(true)}
              className="bg-[#ECEBE9] rounded-full px-3 py-1.5 text-[12px] font-bold text-[#1A1918] flex items-center gap-1 active:scale-95 transition-transform cursor-pointer max-w-[175px]"
            >
              <span className="truncate">{selectedTopicLabel}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6E6D6B] shrink-0" />
            </button>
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
              {hazardEntries.length}/{HAZARD_CLIPS.length}
            </span>
            <span className="text-[#6E6D6B]">
              <strong className="text-[#0F503C]">{hazardAvg}%</strong>
            </span>
          </div>

          <SplineChart
            values={[48, 60, hazardAvg, Math.min(100, hazardAvg + 8)]}
            labels={['Clip 1', 'Clip 2', 'Clip 3', 'Clip 4']}
          />
        </section>
      </div>

      {/* GreenWay-Styled Category Picker BottomSheet */}
      <BottomSheet
        open={categorySheetOpen}
        onClose={() => setCategorySheetOpen(false)}
        title={ui.allCategories}
      >
        <div className="bg-white rounded-[22px] gw-shadow-card divide-y divide-[#EFEFED] overflow-hidden">
          <button
            type="button"
            onClick={() => {
              setSelectedTopic('all');
              setCategorySheetOpen(false);
            }}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F7F7F5]"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[10px] bg-[#ECEBE9] flex items-center justify-center text-[#1A1918]">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-[15px] font-bold text-[#1A1918]">{ui.allCategories}</span>
            </div>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center ${
                selectedTopic === 'all' ? 'bg-[#0F503C] text-white' : 'bg-[#ECEBE9] text-transparent'
              }`}
            >
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
            </div>
          </button>

          {TOPICS.map((t) => {
            const active = selectedTopic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSelectedTopic(t.id);
                  setCategorySheetOpen(false);
                }}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F7F7F5]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-[10px] bg-[#F7F7F5] flex items-center justify-center shrink-0">
                    <TopicIllustration kind={t.illustration} className="w-7 h-7" />
                  </div>
                  <span className="text-[14.5px] font-bold text-[#1A1918] truncate">
                    {ui.topics[t.id].title}
                  </span>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    active ? 'bg-[#0F503C] text-white' : 'bg-[#ECEBE9] text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                </div>
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </div>
  );
}
