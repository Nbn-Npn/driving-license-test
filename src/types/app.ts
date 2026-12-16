export type CountryCode =
  | 'uk'
  | 'us'
  | 'au'
  | 'il'
  | 'eu'
  | 'nz'
  | 'sg'
  | 'baltics'
  | 'ae'
  | 'qa'
  | 'sa'
  | 'kw_bh'
  | 'nordic'
  | 'lu'
  | 'cy'
  | 'pl_cz';

export type AppLanguage =
  | 'en'
  | 'de'
  | 'fr'
  | 'he'
  | 'ar'
  | 'hi'
  | 'ur'
  | 'ne'
  | 'tl'
  | 'ru'
  | 'uk_lang'
  | 'zh'
  | 'es'
  | 'pt'
  | 'pl'
  | 'cs';

export type VehicleCategory = 'car' | 'motorcycle' | 'lgv' | 'pcv';

export type TopicId =
  | 'signs'
  | 'rules'
  | 'alertness'
  | 'safety'
  | 'intersections'
  | 'vulnerable';

export type AppTab = 'overview' | 'theory' | 'practice' | 'progress';

export type ActiveRoute =
  | { name: 'tab'; tab: AppTab }
  | { name: 'theory-topics' }
  | { name: 'practice-topics' }
  | { name: 'theory-lesson'; topicId: TopicId }
  | { name: 'theory-smart-review' }
  | { name: 'road-signs' }
  | { name: 'test-options'; topicId: TopicId | 'random' | 'mistakes' | 'bookmarks' | 'marathon' | 'mock' }
  | { name: 'quiz'; session: QuizSession }
  | { name: 'results'; result: QuizResult }
  | { name: 'hazard-list' }
  | { name: 'hazard-player'; clipId: string };

export interface ExamSectionRule {
  id: string;
  title: string;
  count: number;
  minCorrect: number;
  topicFilter?: TopicId[];
}

export interface ExamSectionConfig {
  id: string;
  title: string;
  startIndex: number;
  count: number;
  minCorrect: number;
  isCaseStudy?: boolean;
  caseStudyText?: string;
}

export interface ExamSectionResult {
  title: string;
  correct: number;
  total: number;
  minCorrect: number;
  passed: boolean;
}

export interface SubRegion {
  id: string;
  name: string;
  authority: string;
  examQuestions: number;
  examMinutes: number;
  passPercent: number;
  note: string;
  weightedScoring?: boolean;
  safetyErrorCap?: number;
  rightOfWayCap?: number;
  critical4PtFailCount?: number;
  noBacktrack?: boolean;
  errorPointScoring?: { maxErrorPoints: number; twoFivePtFail: boolean };
  perQuestionSec?: number;
  hasCaseStudy?: boolean;
  sections?: ExamSectionRule[];
}

export interface CountryConfig {
  code: CountryCode;
  name: string;
  nativeName?: string;
  flag: string;
  authority: string;
  drivingSide: 'left' | 'right';
  speedUnit: 'mph' | 'km/h';
  distanceUnit: 'feet' | 'metres';
  signStandard: 'vienna' | 'mutcd';
  hasHazardPerception: boolean;
  supportsHebrew: boolean;
  officialExamLanguages: string[];
  handbookName: string;
  examName: string;
  examQuestions: number;
  examMinutes: number;
  passPercent: number;
  currency: string;
  monthlyPrice: string;
  lifetimePrice: string;
  subRegions: SubRegion[];
}

export type SignVisualId =
  // Priority (5)
  | 'stop'
  | 'give-way'
  | 'priority-road'
  | 'end-priority-road'
  | 'priority-oncoming'
  // Warning (22)
  | 'pedestrian-crossing'
  | 'roundabout'
  | 'school-zone'
  | 'slippery-road'
  | 'rail-crossing'
  | 'rail-crossing-barrier'
  | 'two-way-traffic'
  | 'traffic-signals'
  | 'cyclists'
  | 'roadworks'
  | 'steep-hill'
  | 'steep-hill-up'
  | 'sharp-bend-left'
  | 'sharp-bend-right'
  | 'double-bend'
  | 'road-narrows'
  | 'uneven-road'
  | 'falling-rocks'
  | 'wild-animals'
  | 'domestic-animals'
  | 'side-winds'
  | 'queue-ahead'
  // Regulatory & Mandatory (25)
  | 'speed-limit'
  | 'end-speed-limit'
  | 'no-entry'
  | 'no-overtaking'
  | 'end-no-overtaking'
  | 'no-left-turn'
  | 'no-right-turn'
  | 'no-u-turn'
  | 'no-motor-vehicles'
  | 'no-heavy-trucks'
  | 'no-cyclists'
  | 'no-pedestrians'
  | 'no-honking'
  | 'no-stopping'
  | 'no-parking'
  | 'weight-limit'
  | 'height-limit'
  | 'width-limit'
  | 'keep-left-right'
  | 'roundabout-mandatory'
  | 'turn-right-mandatory'
  | 'straight-ahead-only'
  | 'minimum-speed'
  | 'cycle-path'
  | 'pedestrian-path'
  // Informational (8)
  | 'one-way'
  | 'motorway-start'
  | 'motorway-end'
  | 'expressway'
  | 'living-street'
  | 'hospital-ahead'
  | 'parking-zone'
  | 'dead-end';

export type ScenarioVisualId =
  | 'box-junction'
  | 'four-way-stop'
  | 'school-bus'
  | 'hook-turn'
  | 'roundabout-priority'
  | 'priorite-droite'
  | 'following-distance'
  | 'hydroplaning';

export interface Question {
  id: string;
  topicId: TopicId;
  /** Empty / undefined means universal across all 5 countries with unit/side interpolation */
  countries?: CountryCode[];
  subRegions?: string[];
  vehicleCategories?: VehicleCategory[];
  prompt: string;
  promptDe?: string;
  promptFr?: string;
  promptHe?: string;
  options: string[];
  optionsDe?: string[];
  optionsFr?: string[];
  optionsHe?: string[];
  correctIndex: number;
  explanation: string;
  explanationDe?: string;
  explanationFr?: string;
  explanationHe?: string;
  signId?: SignVisualId;
  scenarioId?: ScenarioVisualId;
  lawReference?: string;
  points?: number;
  errorCategoryFlag?: 'TRAFFIC_SAFETY' | 'RIGHT_OF_WAY' | 'SERIOUS_FAULT' | 'CRITICAL_4PT';
  perQuestionSec?: number;
}

export interface RoadSign {
  id: SignVisualId;
  category: 'warning' | 'regulatory' | 'priority' | 'informational';
  viennaName: string;
  mutcdName: string;
  meaning: string;
  meaningHe?: string;
  actionTip: string;
  countries?: CountryCode[];
}

export interface HazardEntity {
  type: 'pedestrian' | 'cyclist' | 'car' | 'van' | 'ball';
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  appearAt: number; // seconds
  dangerStart: number; // seconds
  dangerEnd: number; // seconds
  color: string;
  label: string;
}

export interface HazardClip {
  id: string;
  title: string;
  locationLabel: string;
  difficulty: 'Standard' | 'Challenging';
  durationSec: number;
  weather: 'clear' | 'rain' | 'dusk';
  roadType: 'suburban' | 'urban' | 'roundabout' | 'crossing';
  description: string;
  hazardSummary: string;
  scoringStartSec: number;
  scoringEndSec: number;
  videoUrl?: string;
  sourceCredit?: string;
  entities: HazardEntity[];
}

export interface QuestionStat {
  seen: number;
  correct: number;
  incorrect: number;
  lastCorrect?: boolean;
}

export interface TestHistoryEntry {
  id: string;
  dateLabel: string;
  timestamp: number;
  mode: 'theory' | 'practice' | 'exam';
  topicId: TopicId | 'mock' | 'mixed' | 'hazard';
  scorePercent: number;
  passed: boolean;
  totalQuestions: number;
  correctCount: number;
  countryCode: CountryCode;
}

export interface QuizSession {
  id: string;
  title: string;
  mode: 'practice' | 'exam';
  topicId: TopicId | 'random' | 'mistakes' | 'bookmarks' | 'marathon' | 'mock';
  questionIds: string[];
  answers: Record<string, number>;
  flaggedIds: string[];
  currentIndex: number;
  startedAt: number;
  durationSec: number; // countdown seconds, 0 = untimed
  instantFeedback: boolean;
  passPercent: number;
  weightedScoring?: boolean;
  safetyErrorCap?: number;
  rightOfWayCap?: number;
  critical4PtFailCount?: number;
  noBacktrack?: boolean;
  authorityLabel?: string;
  regionLabel?: string;
  sections?: ExamSectionConfig[];
  errorPointScoring?: { maxErrorPoints: number; twoFivePtFail: boolean };
  questionErrorPoints?: Record<string, number>;
  perQuestionSec?: number;
}

export interface QuizResult {
  sessionId: string;
  title: string;
  mode: 'practice' | 'exam';
  topicId: QuizSession['topicId'];
  questionIds: string[];
  answers: Record<string, number>;
  correctCount: number;
  totalQuestions: number;
  scorePercent: number;
  passPercent: number;
  passed: boolean;
  elapsedSec: number;
  weightedPointsEarned?: number;
  weightedPointsTotal?: number;
  capFailureReason?: string;
  authorityLabel?: string;
  regionLabel?: string;
  durationSec?: number;
  sectionResults?: ExamSectionResult[];
  errorPointsTotal?: number;
  maxErrorPoints?: number;
  fivePointErrors?: number;
}

export interface FlashcardSrsState {
  box: number; // 1..5 Leitner box
  nextReviewAt: number;
  lapses: number;
  lastRatedAt: number;
}

export interface DayActivity {
  dayNum: number;
  dayShort: string;
  questionsAnswered: number;
  isToday?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  vehicleCategory: VehicleCategory;
  isPremium: boolean;
  onboardingDone: boolean;
}

export interface AppSettings {
  showOnlyMistaken: boolean;
  shuffleQuestions: boolean;
  instantFeedback: boolean;
  voiceReadAloud: boolean;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'default' | 'success' | 'danger';
}

export interface AppState {
  profile: UserProfile;
  countryCode: CountryCode;
  subRegionId: string;
  language: AppLanguage;
  downloadedLanguages: AppLanguage[];
  dailyGoal: number;
  weekActivity: DayActivity[];
  completedLessons: TopicId[];
  masteredFlashcards: string[];
  flashcardSrs: Record<string, FlashcardSrsState>;
  questionStats: Record<string, QuestionStat>;
  bookmarks: string[];
  hazardScores: Record<string, number>; // clipId -> best score out of 5
  testHistory: TestHistoryEntry[];
  settings: AppSettings;
}
