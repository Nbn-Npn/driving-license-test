import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { COUNTRIES, getActiveSubRegion } from '../data/countries';
import {
  syncQuizResultToFirebase,
  syncUserStateToFirebase,
  trackLessonCompleted,
} from '../services/firebaseSync';
import type {
  AppLanguage,
  AppSettings,
  AppState,
  CountryCode,
  CountryConfig,
  FlashcardSrsState,
  QuizResult,
  TestHistoryEntry,
  ToastItem,
  TopicId,
  UserProfile,
  VehicleCategory,
} from '../types/app';

const STORAGE_KEY = 'greenway_driving_app_v1';

const INITIAL_STATE: AppState = {
  profile: {
    name: 'Vlad',
    email: 'vlad@greenway.app',
    vehicleCategory: 'car',
    isPremium: true,
    onboardingDone: false,
  },
  countryCode: 'uk',
  subRegionId: 'uk-gb',
  language: 'en',
  downloadedLanguages: ['en'],
  dailyGoal: 15,
  completedLessons: ['signs'],
  masteredFlashcards: [],
  flashcardSrs: {},
  weekActivity: [
    { dayNum: 8, dayShort: 'Mon', questionsAnswered: 18 },
    { dayNum: 9, dayShort: 'Tue', questionsAnswered: 15 },
    { dayNum: 10, dayShort: 'Wed', questionsAnswered: 9 },
    { dayNum: 11, dayShort: 'Thu', questionsAnswered: 21 },
    { dayNum: 12, dayShort: 'Fri', questionsAnswered: 16 },
    { dayNum: 13, dayShort: 'Sat', questionsAnswered: 15 },
    { dayNum: 14, dayShort: 'Sun', questionsAnswered: 6, isToday: true },
  ],
  questionStats: {
    'q-sign-stop': { seen: 2, correct: 2, incorrect: 0, lastCorrect: true },
    'q-sign-giveway': { seen: 1, correct: 1, incorrect: 0, lastCorrect: true },
    'q-sign-no-entry': { seen: 2, correct: 1, incorrect: 1, lastCorrect: false },
    'q-sign-slippery': { seen: 1, correct: 1, incorrect: 0, lastCorrect: true },
    'q-rules-uk-motorway': { seen: 2, correct: 2, incorrect: 0, lastCorrect: true },
    'q-rules-universal-emergency': { seen: 1, correct: 1, incorrect: 0, lastCorrect: true },
    'q-int-uk-box': { seen: 2, correct: 0, incorrect: 2, lastCorrect: false },
    'q-alert-following': { seen: 1, correct: 1, incorrect: 0, lastCorrect: true },
    'q-safety-abs': { seen: 1, correct: 1, incorrect: 0, lastCorrect: true },
  },
  bookmarks: ['q-int-uk-box', 'q-sign-no-entry'],
  hazardScores: {
    'hc-school-ball': 4,
    'hc-delivery-cyclist': 3,
  },
  testHistory: [
    {
      id: 'h-1',
      dateLabel: 'Dec 08',
      timestamp: Date.now() - 6 * 86400_000,
      mode: 'theory',
      topicId: 'signs',
      scorePercent: 58,
      passed: false,
      totalQuestions: 10,
      correctCount: 6,
      countryCode: 'uk',
    },
    {
      id: 'h-2',
      dateLabel: 'Dec 10',
      timestamp: Date.now() - 4 * 86400_000,
      mode: 'practice',
      topicId: 'rules',
      scorePercent: 72,
      passed: false,
      totalQuestions: 10,
      correctCount: 7,
      countryCode: 'uk',
    },
    {
      id: 'h-3',
      dateLabel: 'Dec 11',
      timestamp: Date.now() - 3 * 86400_000,
      mode: 'theory',
      topicId: 'alertness',
      scorePercent: 80,
      passed: true,
      totalQuestions: 10,
      correctCount: 8,
      countryCode: 'uk',
    },
    {
      id: 'h-4',
      dateLabel: 'Dec 12',
      timestamp: Date.now() - 2 * 86400_000,
      mode: 'practice',
      topicId: 'signs',
      scorePercent: 88,
      passed: true,
      totalQuestions: 12,
      correctCount: 11,
      countryCode: 'uk',
    },
    {
      id: 'h-5',
      dateLabel: 'Dec 13',
      timestamp: Date.now() - 1 * 86400_000,
      mode: 'exam',
      topicId: 'mock',
      scorePercent: 84,
      passed: false,
      totalQuestions: 25,
      correctCount: 21,
      countryCode: 'uk',
    },
  ],
  settings: {
    showOnlyMistaken: false,
    shuffleQuestions: true,
    instantFeedback: true,
    voiceReadAloud: false,
  },
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      masteredFlashcards: parsed.masteredFlashcards ?? [],
      flashcardSrs: parsed.flashcardSrs ?? {},
      profile: { ...INITIAL_STATE.profile, ...(parsed.profile ?? {}) },
      settings: { ...INITIAL_STATE.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return INITIAL_STATE;
  }
}

interface AppContextValue {
  state: AppState;
  country: CountryConfig;
  subRegion: ReturnType<typeof getActiveSubRegion>;
  isRtl: boolean;
  initials: string;
  toasts: ToastItem[];
  showToast: (message: string, tone?: ToastItem['tone']) => void;
  setCountry: (code: CountryCode, subRegionId?: string) => void;
  setLanguage: (lang: AppLanguage) => void;
  downloadAndSetLanguage: (lang: AppLanguage) => Promise<void>;
  markLessonComplete: (topicId: TopicId) => void;
  markFlashcardMastered: (cardKey: string) => void;
  rateFlashcard: (cardKey: string, rating: 'again' | 'hard' | 'easy') => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  setVehicleCategory: (cat: VehicleCategory) => void;
  setDailyGoal: (goal: number) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  toggleBookmark: (questionId: string) => void;
  recordQuestionAnswer: (questionId: string, isCorrect: boolean) => void;
  recordQuizResult: (result: QuizResult) => void;
  recordHazardScore: (clipId: string, score: number) => void;
  resetDemoProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((message: string, tone: ToastItem['tone'] = 'default') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const country = COUNTRIES[state.countryCode] ?? COUNTRIES.uk;
  const subRegion = useMemo(
    () => getActiveSubRegion(state.countryCode, state.subRegionId),
    [state.countryCode, state.subRegionId],
  );
  const isRtl = state.language === 'he' || state.language === 'ar' || state.language === 'ur';

  const initials = useMemo(() => {
    const parts = state.profile.name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'GW';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }, [state.profile.name]);

  const setCountry = useCallback((code: CountryCode, subRegionId?: string) => {
    const nextCountry = COUNTRIES[code];
    const nextSub = subRegionId ?? nextCountry.subRegions[0].id;
    let nextLang: AppLanguage = 'en';
    if (nextSub === 'il-he') nextLang = 'he';
    else if (nextSub === 'eu-de') nextLang = 'de';
    else if (nextSub === 'eu-fr') nextLang = 'fr';
    else if (code === 'ae' || code === 'qa' || code === 'sa' || code === 'kw_bh') nextLang = 'en';
    setState((prev) => ({
      ...prev,
      countryCode: code,
      subRegionId: nextSub,
      language: nextLang,
    }));
  }, []);

  const setLanguage = useCallback((lang: AppLanguage) => {
    setState((prev) => ({
      ...prev,
      language: lang,
      downloadedLanguages: prev.downloadedLanguages.includes(lang)
        ? prev.downloadedLanguages
        : [...prev.downloadedLanguages, lang],
      subRegionId: prev.countryCode === 'il' ? (lang === 'he' ? 'il-he' : 'il-en') : prev.subRegionId,
    }));
  }, []);

  const downloadAndSetLanguage = useCallback(
    async (lang: AppLanguage) => {
      if (state.downloadedLanguages.includes(lang)) {
        setLanguage(lang);
        return;
      }
      showToast(`Downloading ${lang.toUpperCase()} offline pack...`, 'default');
      await new Promise((res) => setTimeout(res, 380));
      setLanguage(lang);
      showToast(`${lang.toUpperCase()} language pack ready offline ✓`, 'success');
    },
    [state.downloadedLanguages, setLanguage, showToast],
  );

  const markLessonComplete = useCallback((topicId: TopicId) => {
    setState((prev) => {
      const already = prev.completedLessons.includes(topicId);
      const nextLessons = already ? prev.completedLessons : [...prev.completedLessons, topicId];
      const nextPct = Math.round((nextLessons.length / 6) * 100);
      const entry: TestHistoryEntry = {
        id: `theory-${topicId}-${Date.now()}`,
        dateLabel: 'Today',
        timestamp: Date.now(),
        mode: 'theory',
        topicId,
        scorePercent: Math.max(60, nextPct),
        passed: true,
        totalQuestions: 1,
        correctCount: 1,
        countryCode: prev.countryCode,
      };
      void trackLessonCompleted(topicId, prev.countryCode);
      return {
        ...prev,
        completedLessons: nextLessons,
        testHistory: [...prev.testHistory, entry],
      };
    });
  }, []);

  const markFlashcardMastered = useCallback((cardKey: string) => {
    setState((prev) => {
      if (prev.masteredFlashcards.includes(cardKey)) return prev;
      return {
        ...prev,
        masteredFlashcards: [...prev.masteredFlashcards, cardKey],
      };
    });
  }, []);

  const rateFlashcard = useCallback((cardKey: string, rating: 'again' | 'hard' | 'easy') => {
    const now = Date.now();
    const intervalDays = [0, 1, 3, 7, 14];
    setState((prev) => {
      const existing: FlashcardSrsState | undefined = prev.flashcardSrs[cardKey];
      const prevBox = existing?.box ?? 1;
      let nextBox = 1;
      let nextReviewAt = now;
      let nextLapses = existing?.lapses ?? 0;

      if (rating === 'again') {
        nextBox = 1;
        nextReviewAt = now;
        nextLapses += 1;
      } else if (rating === 'hard') {
        nextBox = Math.max(2, prevBox);
        nextReviewAt = now + 86400_000;
      } else {
        nextBox = Math.min(5, (existing ? prevBox : 1) + 1);
        const days = intervalDays[nextBox - 1] ?? 14;
        nextReviewAt = now + days * 86400_000;
      }

      const nextMastered =
        rating === 'again'
          ? prev.masteredFlashcards.filter((k) => k !== cardKey)
          : prev.masteredFlashcards.includes(cardKey)
            ? prev.masteredFlashcards
            : [...prev.masteredFlashcards, cardKey];

      return {
        ...prev,
        masteredFlashcards: nextMastered,
        flashcardSrs: {
          ...prev.flashcardSrs,
          [cardKey]: {
            box: nextBox,
            nextReviewAt,
            lapses: nextLapses,
            lastRatedAt: now,
          },
        },
      };
    });
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const setVehicleCategory = useCallback((vehicleCategory: VehicleCategory) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, vehicleCategory },
    }));
  }, []);

  const setDailyGoal = useCallback((goal: number) => {
    const clamped = Math.max(5, Math.min(50, goal));
    setState((prev) => ({ ...prev, dailyGoal: clamped }));
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== questionId)
          : [...prev.bookmarks, questionId],
      };
    });
  }, []);

  const recordQuestionAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setState((prev) => {
      const existing = prev.questionStats[questionId] ?? { seen: 0, correct: 0, incorrect: 0 };
      const nextWeek = prev.weekActivity.map((day) =>
        day.isToday ? { ...day, questionsAnswered: day.questionsAnswered + 1 } : day,
      );
      return {
        ...prev,
        weekActivity: nextWeek,
        questionStats: {
          ...prev.questionStats,
          [questionId]: {
            seen: existing.seen + 1,
            correct: existing.correct + (isCorrect ? 1 : 0),
            incorrect: existing.incorrect + (isCorrect ? 0 : 1),
            lastCorrect: isCorrect,
          },
        },
      };
    });
  }, []);

  const recordQuizResult = useCallback((result: QuizResult) => {
    setState((prev) => {
      const entry: TestHistoryEntry = {
        id: result.sessionId,
        dateLabel: 'Today',
        timestamp: Date.now(),
        mode: result.mode === 'exam' ? 'exam' : 'practice',
        topicId:
          result.topicId === 'mock'
            ? 'mock'
            : result.topicId === 'random' ||
                result.topicId === 'mistakes' ||
                result.topicId === 'bookmarks' ||
                result.topicId === 'marathon'
              ? 'mixed'
              : result.topicId,
        scorePercent: result.scorePercent,
        passed: result.passed,
        totalQuestions: result.totalQuestions,
        correctCount: result.correctCount,
        countryCode: prev.countryCode,
      };
      void syncQuizResultToFirebase(result, prev.countryCode);
      return {
        ...prev,
        testHistory: [...prev.testHistory, entry],
      };
    });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      void syncUserStateToFirebase(state);
    }, 1500);
    return () => clearTimeout(t);
  }, [state.countryCode, state.subRegionId, state.language, state.dailyGoal, state.profile.name, state.profile.vehicleCategory, state.profile.onboardingDone]);

  const recordHazardScore = useCallback((clipId: string, score: number) => {
    setState((prev) => {
      const best = Math.max(prev.hazardScores[clipId] ?? 0, score);
      const entry: TestHistoryEntry = {
        id: `haz-${Date.now()}`,
        dateLabel: 'Today',
        timestamp: Date.now(),
        mode: 'practice',
        topicId: 'hazard',
        scorePercent: Math.round((score / 5) * 100),
        passed: score >= 3,
        totalQuestions: 1,
        correctCount: score >= 3 ? 1 : 0,
        countryCode: prev.countryCode,
      };
      return {
        ...prev,
        hazardScores: { ...prev.hazardScores, [clipId]: best },
        testHistory: [...prev.testHistory, entry],
      };
    });
  }, []);

  const resetDemoProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
  }, []);

  return createElement(
    AppContext.Provider,
    {
      value: {
        state,
        country,
        subRegion,
        isRtl,
        initials,
        toasts,
        showToast,
        setCountry,
        setLanguage,
        downloadAndSetLanguage,
        markLessonComplete,
        markFlashcardMastered,
        rateFlashcard,
        updateProfile,
        setVehicleCategory,
        setDailyGoal,
        updateSettings,
        toggleBookmark,
        recordQuestionAnswer,
        recordQuizResult,
        recordHazardScore,
        resetDemoProgress,
      },
    },
    children,
  );
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppProvider');
  return ctx;
}
