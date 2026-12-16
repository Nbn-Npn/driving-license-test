import { ArrowLeft, Brain, CheckCircle2, ChevronRight, Lightbulb, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TOPICS } from '../data/countries';
import { getUiStrings } from '../data/i18n';
import { getQuestionsForCountry } from '../data/questions';
import { ROAD_SIGNS } from '../data/signs';
import { getDueFlashcardCount, getTopicFlashcardCount } from '../data/theoryLessons';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute } from '../types/app';
import { ProgressRing, TopHeader } from '../components/ui/Controls';
import { TopicIllustration } from '../components/ui/Icons3D';
import { SignGraphic } from '../components/ui/SignGraphic';

export function TheoryScreen({
  onNavigate,
  onOpenProfile,
}: {
  onNavigate: (route: ActiveRoute) => void;
  onOpenProfile: () => void;
}) {
  const { state, country, isRtl } = useAppStore();
  const ui = getUiStrings(state.language);
  const totalFlashcards = TOPICS.reduce((sum, t) => sum + getTopicFlashcardCount(t.id, country), 0);
  const masteredTotal = state.masteredFlashcards.length;
  const dueCount = getDueFlashcardCount(country, state.flashcardSrs);

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="px-4 pb-32">
      <TopHeader
        title={ui.theoryHubTitle}
        onOpenProfile={onOpenProfile}
      />

      <div className="space-y-3.5">
        {/* 4-Column Theory Stat Strip (Modules / Studied / Flashcards / Mastered) */}
        <div className="bg-white rounded-[20px] p-3.5 gw-shadow-card grid grid-cols-4 gap-2 text-center">
          <div>
            <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">{TOPICS.length}</p>
            <p className="text-[11px] font-medium text-[#6E6D6B]">{ui.modulesLabel}</p>
          </div>
          <div>
            <p className="text-[17px] font-extrabold text-[#0F503C] tabular-nums">
              {state.completedLessons.length}/{TOPICS.length}
            </p>
            <p className="text-[11px] font-medium text-[#6E6D6B]">{ui.studiedLabel}</p>
          </div>
          <div>
            <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">{totalFlashcards}</p>
            <p className="text-[11px] font-medium text-[#6E6D6B]">Flashcards</p>
          </div>
          <div>
            <p className="text-[17px] font-extrabold text-[#1A1918] tabular-nums">{masteredTotal}</p>
            <p className="text-[11px] font-medium text-[#6E6D6B]">Mastered</p>
          </div>
        </div>

        {/* Smart Review • Active Recall + Leitner Spaced Repetition + Interleaved Card */}
        <button
          type="button"
          onClick={() => onNavigate({ name: 'theory-smart-review' })}
          className="w-full bg-[#0F503C] text-white rounded-[22px] p-4 gw-shadow-card flex items-center justify-between gap-3 text-left active:scale-[0.985] transition-transform cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-13 h-13 rounded-[16px] bg-white/12 flex items-center justify-center shrink-0">
              <Brain className="w-7 h-7 text-[#B8E94A]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="px-2 py-0.5 rounded-full bg-[#B8E94A] text-[#1A1918] text-[10px] font-extrabold uppercase tracking-wider">
                  Smart Review
                </span>
                <span className="text-[11px] font-bold text-white/80 tabular-nums">
                  {dueCount} due
                </span>
              </div>
              <h2 className="text-[16px] font-extrabold text-white truncate mt-1">
                Spaced Repetition Deck
              </h2>
              <p className="text-[11.5px] text-white/75 truncate">
                Active Recall • Leitner SRS • Interleaved topics
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-white/80 shrink-0" />
        </button>

        {/* ALL 6 Theory Modules directly on the Main Theory Page */}
        <div className="space-y-2.5">
          {TOPICS.map((topic) => {
            const deckCount = getTopicFlashcardCount(topic.id, country);
            const masteredInDeck = state.masteredFlashcards.filter((k) =>
              k.startsWith(`${topic.id}:`),
            ).length;
            const isStudied = state.completedLessons.includes(topic.id);
            const localizedTopic = ui.topics[topic.id];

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
                      {localizedTopic.title}
                    </h3>
                    <p className="text-[12px] text-[#6E6D6B] line-clamp-1">
                      {localizedTopic.subtitle}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      {isStudied ? (
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#0F503C]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {ui.lessonCompleted} • {deckCount} Flashcards
                          {topic.id === 'signs' ? ' • Sign Atlas & Game' : ''}
                        </span>
                      ) : (
                        <span className="text-[11.5px] font-bold text-[#6E6D6B] tabular-nums">
                          {deckCount} Flashcards • {Math.min(masteredInDeck, deckCount)}/{deckCount} mastered
                          {topic.id === 'signs' ? ' • Sign Atlas & Game' : ''}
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
    </div>
  );
}

export function TheoryTopicsScreen({
  onBack,
  onNavigate,
  mode = 'theory',
}: {
  onBack: () => void;
  onNavigate: (route: ActiveRoute) => void;
  mode?: 'theory' | 'practice';
}) {
  const { state, country, isRtl } = useAppStore();
  const ui = getUiStrings(state.language);
  const questions = getQuestionsForCountry(country);
  const seenTotal = questions.filter((q) => (state.questionStats[q.id]?.seen ?? 0) > 0).length;
  const pct = Math.round((seenTotal / Math.max(1, questions.length)) * 100);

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
        <h1 className="text-[18px] font-extrabold text-[#1A1918]">
          {mode === 'practice' ? ui.practiceTitle : ui.theoryHubTitle}
        </h1>
        <ProgressRing percent={pct} />
      </div>

      <div className="space-y-3">
        {TOPICS.map((topic) => {
          const localizedTopic = ui.topics[topic.id];
          const topicCount = questions.filter((q) => q.topicId === topic.id).length;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() =>
                onNavigate(
                  mode === 'practice'
                    ? { name: 'test-options', topicId: topic.id }
                    : { name: 'theory-lesson', topicId: topic.id },
                )
              }
              className="w-full bg-white rounded-[20px] p-4 gw-shadow-card flex items-center justify-between gap-3 text-left active:scale-[0.985] transition-transform cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <TopicIllustration kind={topic.illustration} className="w-11 h-11 shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-[15.5px] font-extrabold text-[#1A1918] truncate">
                    {localizedTopic.title}
                  </h3>
                  <p className="text-[12px] text-[#6E6D6B] line-clamp-1">
                    {mode === 'practice'
                      ? `${topicCount} ${ui.questionsLabel}`
                      : localizedTopic.subtitle}
                  </p>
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
  onSwitchToCards,
}: {
  onBack: () => void;
  onStartSignsQuiz: () => void;
  onSwitchToCards?: () => void;
}) {
  const { state, country, isRtl } = useAppStore();
  const ui = getUiStrings(state.language);
  const [viewMode, setViewMode] = useState<'browse' | 'game'>('browse');
  const [filter, setFilter] = useState<'all' | 'warning' | 'regulatory' | 'priority' | 'informational'>('all');
  const [query, setQuery] = useState('');
  const [gameIdx, setGameIdx] = useState(0);
  const [gameChoice, setGameChoice] = useState<number | null>(null);
  const [gameStreak, setGameStreak] = useState(0);

  const shapeTrick = (category: 'warning' | 'regulatory' | 'priority' | 'informational') => {
    if (category === 'priority') return 'Unique shape (Octagon / Inverted Triangle / Diamond) = Priority!';
    if (category === 'warning') {
      return country.signStandard === 'mutcd'
        ? 'Yellow diamond = Warning ahead!'
        : 'Red-bordered triangle = Warning ahead!';
    }
    if (category === 'informational') return 'Blue or green rectangle = Guidance / Info!';
    return 'Circle = Rule / Order (Red = No, Blue = Must)!';
  };

  const gameSign = ROAD_SIGNS[gameIdx % ROAD_SIGNS.length];
  const gameOptions = useMemo(() => {
    const idx = gameIdx % ROAD_SIGNS.length;
    const correct = ROAD_SIGNS[idx];
    const d1 = ROAD_SIGNS[(idx + 3) % ROAD_SIGNS.length];
    const d2 = ROAD_SIGNS[(idx + 7) % ROAD_SIGNS.length];
    const items = [correct, d1, d2];
    const shift = idx % 3;
    const rotated = [items[shift], items[(shift + 1) % 3], items[(shift + 2) % 3]];
    return rotated.map((s) => ({
      id: s.id,
      label: country.signStandard === 'mutcd' ? s.mutcdName : s.viennaName,
      isCorrect: s.id === correct.id,
    }));
  }, [gameIdx, country.signStandard]);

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
          <h1 className="text-[17px] font-extrabold text-[#1A1918]">{ui.roadSigns}</h1>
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

      {/* Study Cards | Sign Atlas | Guess Game Segmented Toggle */}
      <div className={`bg-[#ECEBE9] p-1 rounded-full grid ${onSwitchToCards ? 'grid-cols-3' : 'grid-cols-2'} gap-1 mb-3`}>
        {onSwitchToCards && (
          <button
            type="button"
            onClick={onSwitchToCards}
            className="py-2 rounded-full text-[12px] font-extrabold text-[#6E6D6B] cursor-pointer transition-colors"
          >
            Study Cards
          </button>
        )}
        <button
          type="button"
          onClick={() => setViewMode('browse')}
          className={`py-2 rounded-full text-[12px] font-extrabold transition-colors cursor-pointer ${
            viewMode === 'browse' ? 'bg-white text-[#1A1918] gw-shadow-card' : 'text-[#6E6D6B]'
          }`}
        >
          Sign Atlas
        </button>
        <button
          type="button"
          onClick={() => setViewMode('game')}
          className={`py-2 rounded-full text-[12px] font-extrabold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
            viewMode === 'game' ? 'bg-[#0F503C] text-white gw-shadow-card' : 'text-[#6E6D6B]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> Guess Game
        </button>
      </div>

      {viewMode === 'game' ? (
        <div className="bg-white rounded-[26px] p-5 gw-shadow-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#E8F3EE] text-[#0F503C]">
              Sign {(gameIdx % ROAD_SIGNS.length) + 1} / {ROAD_SIGNS.length}
            </span>
            <span className="text-[12px] font-extrabold text-[#0F503C]">
              Streak: {gameStreak} 🔥
            </span>
          </div>

          <div className="flex justify-center py-6 rounded-[20px] bg-[#F7F7F5] mb-4">
            <SignGraphic
              signId={gameSign.id}
              standard={country.signStandard}
              speedUnit={country.speedUnit}
              drivingSide={country.drivingSide}
              className="w-28 h-28"
            />
          </div>

          <p className="text-[15px] font-extrabold text-[#1A1918] mb-3 text-center">
            What does this sign mean?
          </p>

          <div className="space-y-2">
            {gameOptions.map((opt, idx) => {
              const revealed = gameChoice !== null;
              const isSelected = gameChoice === idx;
              return (
                <button
                  key={opt.id + idx}
                  type="button"
                  disabled={revealed}
                  onClick={() => {
                    setGameChoice(idx);
                    setGameStreak((s) => (opt.isCorrect ? s + 1 : 0));
                  }}
                  className={`w-full text-left px-4 py-3 rounded-[14px] text-[13.5px] font-bold transition-colors cursor-pointer ${
                    !revealed
                      ? 'bg-[#F7F7F5] text-[#1A1918] hover:bg-[#ECEBE9]'
                      : opt.isCorrect
                        ? 'bg-[#DCF4E6] text-[#0F503C]'
                        : isSelected
                          ? 'bg-[#FDECEC] text-[#D9383A]'
                          : 'bg-[#F7F7F5] text-[#6E6D6B]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {gameChoice !== null && (
            <div className="mt-4 space-y-3">
              <div className="p-3 rounded-[14px] bg-[#E8F3EE] text-[#0F503C] text-[12.5px] font-semibold">
                <div className="flex items-center gap-1.5 font-extrabold mb-0.5">
                  <Lightbulb className="w-3.5 h-3.5" /> Memory Trick
                </div>
                {shapeTrick(gameSign.category)} {gameSign.actionTip}
              </div>
              <button
                type="button"
                onClick={() => {
                  setGameIdx((i) => (i + 1) % ROAD_SIGNS.length);
                  setGameChoice(null);
                }}
                className="w-full h-12 rounded-full bg-[#1A1918] text-white text-[14px] font-extrabold active:scale-95 transition-transform cursor-pointer"
              >
                Next Sign →
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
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
            { id: 'all', label: `All (${ROAD_SIGNS.length})` },
            { id: 'priority', label: 'Priority' },
            { id: 'warning', label: 'Warning' },
            { id: 'regulatory', label: 'Regulatory' },
            { id: 'informational', label: 'Info' },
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
        </>
      )}
    </div>
  );
}
