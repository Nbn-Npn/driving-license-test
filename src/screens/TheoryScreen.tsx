import { ArrowLeft, CheckCircle2, ChevronRight, Search } from 'lucide-react';
import { useState } from 'react';
import { TOPICS } from '../data/countries';
import { getQuestionsForCountry } from '../data/questions';
import { ROAD_SIGNS } from '../data/signs';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute } from '../types/app';
import { ProgressRing, TopHeader } from '../components/ui/Controls';
import {
  BookStack3D,
  Crossroads3D,
  HighwayBridge3D,
  TopicIllustration,
  TrafficLight3D,
  WardenEye3D,
} from '../components/ui/Icons3D';
import { SignGraphic } from '../components/ui/SignGraphic';

export function TheoryScreen({
  onNavigate,
  onOpenProfile,
}: {
  onNavigate: (route: ActiveRoute) => void;
  onOpenProfile: () => void;
}) {
  const { state, country, isRtl } = useAppStore();
  const questions = getQuestionsForCountry(country);

  const countTopic = (topicId: string) => {
    const list = questions.filter((q) => q.topicId === topicId);
    const seen = list.filter((q) => (state.questionStats[q.id]?.seen ?? 0) > 0).length;
    return { total: list.length, seen };
  };

  const signsStat = countTopic('signs');
  const rulesStat = countTopic('rules');
  const alertStat = countTopic('alertness');
  const interStat = countTopic('intersections');

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-28">
      <TopHeader
        title={isRtl ? 'תאוריה' : 'Theory'}
        onOpenProfile={onOpenProfile}
      />

      <div className="space-y-4">
        {/* Featured Wide Card */}
        <div className="bg-white rounded-[24px] p-5 gw-shadow-card flex items-center justify-between gap-3">
          <div className="space-y-2 max-w-[64%]">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0F503C]">
              {country.flag} {country.handbookName}
            </span>
            <h2 className="text-[20px] font-extrabold text-[#1A1918] leading-tight">
              {isRtl ? 'כל חוקי התנועה' : 'Traffic Rules'}
            </h2>
            <p className="text-[12.5px] text-[#6E6D6B] leading-snug">
              Complete structured modules adapted to {country.authority} standards.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'theory-topics' })}
              className="mt-1 inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#1A1918] text-white text-[13px] font-bold active:scale-95 transition-transform cursor-pointer"
            >
              {isRtl ? 'לכל הנושאים' : 'Explore'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <BookStack3D className="w-24 h-24 shrink-0" />
        </div>

        {/* 2x2 Category Grid matching Behance Theory Hub */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'road-signs' })}
            className="bg-white rounded-[22px] p-4 gw-shadow-card text-left flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
          >
            <TrafficLight3D className="w-14 h-14 mb-2" />
            <div>
              <h3 className="text-[15.5px] font-extrabold text-[#1A1918]">
                {isRtl ? 'לוח תמרורים' : 'Road Signs'}
              </h3>
              <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                {ROAD_SIGNS.length} {country.signStandard === 'mutcd' ? 'MUTCD' : 'Vienna'} signs
              </p>
              <div className="mt-2.5 h-1.5 rounded-full bg-[#ECEBE9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F503C]"
                  style={{ width: `${Math.max(20, Math.round((signsStat.seen / Math.max(1, signsStat.total)) * 100))}%` }}
                />
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'theory-lesson', topicId: 'rules' })}
            className="bg-white rounded-[22px] p-4 gw-shadow-card text-left flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
          >
            <HighwayBridge3D className="w-14 h-14 mb-2" />
            <div>
              <h3 className="text-[15.5px] font-extrabold text-[#1A1918]">
                {isRtl ? 'ספר התאוריה' : 'Road Code'}
              </h3>
              <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                Study Lesson • {rulesStat.total} rules
              </p>
              <div className="mt-2.5 h-1.5 rounded-full bg-[#ECEBE9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F503C]"
                  style={{ width: `${state.completedLessons.includes('rules') ? 100 : Math.max(20, Math.round((rulesStat.seen / Math.max(1, rulesStat.total)) * 100))}%` }}
                />
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'theory-lesson', topicId: 'alertness' })}
            className="bg-white rounded-[22px] p-4 gw-shadow-card text-left flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
          >
            <WardenEye3D className="w-14 h-14 mb-2" />
            <div>
              <h3 className="text-[15.5px] font-extrabold text-[#1A1918]">
                {isRtl ? 'ערנות וראייה' : 'Alertness'}
              </h3>
              <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                Study Lesson • {alertStat.total} rules
              </p>
              <div className="mt-2.5 h-1.5 rounded-full bg-[#ECEBE9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F503C]"
                  style={{ width: `${state.completedLessons.includes('alertness') ? 100 : Math.max(15, Math.round((alertStat.seen / Math.max(1, alertStat.total)) * 100))}%` }}
                />
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'theory-lesson', topicId: 'intersections' })}
            className="bg-white rounded-[22px] p-4 gw-shadow-card text-left flex flex-col justify-between active:scale-[0.98] transition-transform cursor-pointer"
          >
            <Crossroads3D className="w-14 h-14 mb-2" />
            <div>
              <h3 className="text-[15.5px] font-extrabold text-[#1A1918]">
                {isRtl ? 'צמתים וכיכרות' : 'Crossroads'}
              </h3>
              <p className="text-[12px] text-[#6E6D6B] mt-0.5 tabular-nums">
                Study Lesson • {interStat.total} rules
              </p>
              <div className="mt-2.5 h-1.5 rounded-full bg-[#ECEBE9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F503C]"
                  style={{ width: `${state.completedLessons.includes('intersections') ? 100 : Math.max(15, Math.round((interStat.seen / Math.max(1, interStat.total)) * 100))}%` }}
                />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export function TheoryTopicsScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (route: ActiveRoute) => void;
}) {
  const { state, country, isRtl } = useAppStore();
  const questions = getQuestionsForCountry(country);
  const seenTotal = questions.filter((q) => (state.questionStats[q.id]?.seen ?? 0) > 0).length;
  const pct = Math.round((seenTotal / Math.max(1, questions.length)) * 100);

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-10">
      {/* Sub-flow Header */}
      <div className="pt-2 pb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[18px] font-extrabold text-[#1A1918]">
          {isRtl ? 'נושאי לימוד' : 'Theory Topics'}
        </h1>
        <ProgressRing percent={pct} />
      </div>

      {/* 4-column Stat Strip */}
      <div className="bg-white rounded-[20px] p-3.5 gw-shadow-card grid grid-cols-4 gap-2 text-center mb-4">
        <div>
          <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">{TOPICS.length}</p>
          <p className="text-[11px] font-medium text-[#6E6D6B]">Topics</p>
        </div>
        <div>
          <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">{questions.length}</p>
          <p className="text-[11px] font-medium text-[#6E6D6B]">Questions</p>
        </div>
        <div>
          <p className="text-[17px] font-extrabold text-[#0F503C] tabular-nums">{seenTotal}</p>
          <p className="text-[11px] font-medium text-[#6E6D6B]">Seen</p>
        </div>
        <div>
          <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">
            {Math.max(0, questions.length - seenTotal)}
          </p>
          <p className="text-[11px] font-medium text-[#6E6D6B]">Not Seen</p>
        </div>
      </div>

      {/* Topic List */}
      <div className="space-y-3">
        {TOPICS.map((topic) => {
          const list = questions.filter((q) => q.topicId === topic.id);
          const seen = list.filter((q) => (state.questionStats[q.id]?.seen ?? 0) > 0).length;
          const completed = list.length > 0 && seen >= list.length;

          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onNavigate({ name: 'theory-lesson', topicId: topic.id })}
              className="w-full bg-white rounded-[20px] p-4 gw-shadow-card flex items-center justify-between gap-3 text-left active:scale-[0.985] transition-transform cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-13 h-13 rounded-[14px] bg-[#F7F7F5] flex items-center justify-center shrink-0">
                  <TopicIllustration kind={topic.illustration} className="w-11 h-11" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15.5px] font-extrabold text-[#1A1918] truncate">
                    {isRtl ? topic.titleHe : topic.title}
                  </h3>
                  <p className="text-[12px] text-[#6E6D6B] line-clamp-1">
                    {isRtl ? topic.subtitleHe : topic.subtitle}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    {completed ? (
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#0F503C]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Completed
                      </span>
                    ) : (
                      <span className="text-[11.5px] font-bold text-[#6E6D6B] tabular-nums">
                        {seen}/{list.length} Questions
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#9E9D9A] shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function RoadSignsScreen({
  onBack,
  onStartSignsQuiz,
}: {
  onBack: () => void;
  onStartSignsQuiz: () => void;
}) {
  const { country, isRtl } = useAppStore();
  const [filter, setFilter] = useState<'all' | 'warning' | 'regulatory' | 'priority'>('all');
  const [query, setQuery] = useState('');

  const filtered = ROAD_SIGNS.filter((s) => {
    const matchesCat = filter === 'all' || s.category === filter;
    const name = country.signStandard === 'mutcd' ? s.mutcdName : s.viennaName;
    const matchesSearch =
      !query.trim() ||
      name.toLowerCase().includes(query.toLowerCase()) ||
      s.meaning.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-10">
      <div className="pt-2 pb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <h1 className="text-[17px] font-extrabold text-[#1A1918]">
            {isRtl ? 'תמרורי דרך' : 'Road & Traffic Signs'}
          </h1>
          <p className="text-[11px] font-bold text-[#0F503C]">
            {country.flag} {country.signStandard === 'mutcd' ? 'MUTCD Standard' : 'Vienna Convention'}
          </p>
        </div>
        <button
          type="button"
          onClick={onStartSignsQuiz}
          className="px-3 py-1.5 rounded-full bg-[#1A1918] text-white text-[12px] font-bold active:scale-95 transition-transform cursor-pointer"
        >
          Quiz
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-full px-3.5 py-2.5 gw-shadow-card flex items-center gap-2 mb-3">
        <Search className="w-4 h-4 text-[#9E9D9A]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search signs (e.g. roundabout, stop, yield)..."
          className="w-full text-[13.5px] font-medium text-[#1A1918] placeholder:text-[#9E9D9A] outline-none bg-transparent"
        />
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3">
        {(
          [
            { id: 'all', label: 'All Signs' },
            { id: 'priority', label: 'Priority' },
            { id: 'warning', label: 'Warning' },
            { id: 'regulatory', label: 'Regulatory' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold shrink-0 cursor-pointer transition-colors ${
              filter === tab.id ? 'bg-[#1A1918] text-white' : 'bg-[#ECEBE9] text-[#6E6D6B]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((sign) => (
          <div
            key={sign.id}
            className="bg-white rounded-[20px] p-4 gw-shadow-card flex items-start gap-3.5"
          >
            <div className="w-18 h-18 rounded-[16px] bg-[#F7F7F5] flex items-center justify-center shrink-0 p-1.5">
              <SignGraphic
                signId={sign.id}
                standard={country.signStandard}
                speedUnit={country.speedUnit}
                drivingSide={country.drivingSide}
                className="w-15 h-15"
              />
            </div>
            <div className="min-w-0">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8F3EE] text-[#0F503C]">
                {sign.category}
              </span>
              <h3 className="mt-1 text-[15px] font-extrabold text-[#1A1918]">
                {country.signStandard === 'mutcd' ? sign.mutcdName : sign.viennaName}
              </h3>
              <p className="text-[12.5px] text-[#6E6D6B] mt-0.5 leading-snug">
                {isRtl && sign.meaningHe ? sign.meaningHe : sign.meaning}
              </p>
              <p className="text-[11.5px] font-semibold text-[#0F503C] mt-1.5">
                Tip: {sign.actionTip}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
