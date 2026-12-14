import type { AppLanguage } from '../types/app';

export interface UiStrings {
  tabs: {
    overview: string;
    theory: string;
    practice: string;
    progress: string;
  };
  hey: string;
  streakTitle: string;
  questionsDaily: string;
  editGoal: string;
  continueLearning: string;
  moreToExplore: string;
  theoryHubTitle: string;
  trafficRules: string;
  exploreLessons: string;
  roadSigns: string;
  practiceTitle: string;
  mockExam: string;
  progressTitle: string;
  startTest: string;
  practiceThisTopic: string;
  markLessonComplete: string;
  lessonCompleted: string;
  next: string;
  finish: string;
  quitTitle: string;
  quitSubtitle: string;
  stayInApp: string;
  exitApp: string;
}

const STRINGS: Partial<Record<AppLanguage, UiStrings>> = {
  en: {
    tabs: { overview: 'Overview', theory: 'Theory', practice: 'Practice', progress: 'My Progress' },
    hey: 'Hey',
    streakTitle: 'Start Your Streak',
    questionsDaily: 'questions daily',
    editGoal: 'Edit Goal',
    continueLearning: 'Continue Learning',
    moreToExplore: 'More to explore',
    theoryHubTitle: 'Theory',
    trafficRules: 'Traffic Rules & Study Guide',
    exploreLessons: 'Open Lessons',
    roadSigns: 'Road Signs',
    practiceTitle: 'Practice',
    mockExam: 'Mock Exam',
    progressTitle: 'My Progress',
    startTest: 'Start Test',
    practiceThisTopic: 'Practice This Topic',
    markLessonComplete: 'Mark Lesson Studied',
    lessonCompleted: 'Lesson Studied ✓',
    next: 'Next',
    finish: 'Finish',
    quitTitle: 'Exit Driving License Test?',
    quitSubtitle: 'Your progress is saved automatically on this device.',
    stayInApp: 'Stay in App',
    exitApp: 'Quit App',
  },
  de: {
    tabs: { overview: 'Übersicht', theory: 'Theorie', practice: 'Üben', progress: 'Fortschritt' },
    hey: 'Hallo',
    streakTitle: 'Tagesziel & Serie',
    questionsDaily: 'Fragen täglich',
    editGoal: 'Ziel ändern',
    continueLearning: 'Weiterlernen',
    moreToExplore: 'Mehr entdecken',
    theoryHubTitle: 'Theorie',
    trafficRules: 'Verkehrsregeln & Lernbuch',
    exploreLessons: 'Lektionen öffnen',
    roadSigns: 'Verkehrszeichen',
    practiceTitle: 'Prüfungstraining',
    mockExam: 'Probeprüfung',
    progressTitle: 'Mein Fortschritt',
    startTest: 'Test starten',
    practiceThisTopic: 'Thema jetzt üben',
    markLessonComplete: 'Lektion abschließen',
    lessonCompleted: 'Lektion gelernt ✓',
    next: 'Weiter',
    finish: 'Beenden',
    quitTitle: 'App beenden?',
    quitSubtitle: 'Dein Lernfortschritt wird automatisch gespeichert.',
    stayInApp: 'In der App bleiben',
    exitApp: 'App schließen',
  },
  fr: {
    tabs: { overview: 'Accueil', theory: 'Théorie', practice: 'Pratique', progress: 'Progrès' },
    hey: 'Salut',
    streakTitle: 'Série quotidienne',
    questionsDaily: 'questions par jour',
    editGoal: 'Modifier',
    continueLearning: 'Continuer',
    moreToExplore: 'À découvrir',
    theoryHubTitle: 'Théorie',
    trafficRules: 'Code de la Route & Cours',
    exploreLessons: 'Ouvrir les leçons',
    roadSigns: 'Panneaux routiers',
    practiceTitle: 'Entraînement',
    mockExam: 'Examen blanc',
    progressTitle: 'Mes progrès',
    startTest: 'Lancer le test',
    practiceThisTopic: 'S’entraîner sur ce thème',
    markLessonComplete: 'Marquer comme lu',
    lessonCompleted: 'Leçon terminée ✓',
    next: 'Suivant',
    finish: 'Terminer',
    quitTitle: 'Quitter l’application ?',
    quitSubtitle: 'Votre progression est enregistrée automatiquement.',
    stayInApp: 'Rester',
    exitApp: 'Quitter',
  },
  he: {
    tabs: { overview: 'ראשי', theory: 'תאוריה', practice: 'תרגול', progress: 'התקדמות' },
    hey: 'היי',
    streakTitle: 'הרצף היומי שלך',
    questionsDaily: 'שאלות ליום',
    editGoal: 'ערוך יעד',
    continueLearning: 'המשך ללמוד',
    moreToExplore: 'תרגול נוסף',
    theoryHubTitle: 'תאוריה',
    trafficRules: 'חוקי התנועה ומדריך לימוד',
    exploreLessons: 'פתח שיעורים',
    roadSigns: 'לוח תמרורים',
    practiceTitle: 'תרגול',
    mockExam: 'מבחן דמה',
    progressTitle: 'ההתקדמות שלי',
    startTest: 'התחל מבחן',
    practiceThisTopic: 'תרגל נושא זה',
    markLessonComplete: 'סמן שיעור כנלמד',
    lessonCompleted: 'השיעור נלמד ✓',
    next: 'הבא',
    finish: 'סיום',
    quitTitle: 'לצאת מהאפליקציה?',
    quitSubtitle: 'ההתקדמות שלך נשמרת אוטומטית במכשיר.',
    stayInApp: 'הישאר באפליקציה',
    exitApp: 'צא מהאפליקציה',
  },
  ar: {
    tabs: { overview: 'الرئيسية', theory: 'النظري', practice: 'التدريب', progress: 'تقدمي' },
    hey: 'مرحباً',
    streakTitle: 'سلسلتك اليومية',
    questionsDaily: 'أسئلة يومياً',
    editGoal: 'تعديل الهدف',
    continueLearning: 'متابعة التعلم',
    moreToExplore: 'المزيد للتدريب',
    theoryHubTitle: 'الدروس النظرية',
    trafficRules: 'قواعد المرور ودليل الدراسة',
    exploreLessons: 'فتح الدروس',
    roadSigns: 'إشارات المرور',
    practiceTitle: 'التدريب والاختبارات',
    mockExam: 'اختبار تجريبي رسمي',
    progressTitle: 'تقدمي',
    startTest: 'بدء الاختبار',
    practiceThisTopic: 'تدرب على هذا الموضوع',
    markLessonComplete: 'تحديد الدرس كمكتمل',
    lessonCompleted: 'تمت دراسة الدرس ✓',
    next: 'التالي',
    finish: 'إنهاء',
    quitTitle: 'هل تريد الخروج من التطبيق؟',
    quitSubtitle: 'يتم حفظ تقدمك تلقائياً على هذا الجهاز.',
    stayInApp: 'البقاء في التطبيق',
    exitApp: 'خروج',
  },
};

export function getUiStrings(lang: AppLanguage): UiStrings {
  return STRINGS[lang] ?? STRINGS.en!;
}
