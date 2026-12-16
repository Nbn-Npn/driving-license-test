import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  getFirebaseDb,
  initFirebaseServices,
  isFirebaseConfigured,
  measurePerformanceTrace,
  trackAnalyticsEvent,
} from '../lib/firebase';
import type { AppState, CountryCode, QuizResult, TopicId } from '../types/app';

export async function syncUserStateToFirebase(state: AppState): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    const user = await initFirebaseServices();
    const db = getFirebaseDb();
    if (!user || !db) return;

    await measurePerformanceTrace('firestore_sync_user_profile', async () => {
      const userRef = doc(db, 'users', user.uid);
      const existing = await getDoc(userRef);

      const basePayload = {
        uid: user.uid,
        name: state.profile.name.slice(0, 100) || 'Driver',
        vehicleCategory: state.profile.vehicleCategory,
        countryCode: state.countryCode,
        subRegionId: state.subRegionId,
        language: state.language,
        downloadedLanguages: state.downloadedLanguages.slice(0, 20),
        dailyGoal: state.dailyGoal,
        onboardingDone: state.profile.onboardingDone,
        settings: {
          showOnlyMistaken: state.settings.showOnlyMistaken,
          shuffleQuestions: state.settings.shuffleQuestions,
          instantFeedback: state.settings.instantFeedback,
          voiceReadAloud: state.settings.voiceReadAloud,
        },
        updatedAt: serverTimestamp(),
      };

      if (!existing.exists()) {
        await setDoc(userRef, {
          ...basePayload,
          isPremium: false,
          role: 'user',
          createdAt: serverTimestamp(),
        });
      } else {
        await setDoc(userRef, basePayload, { merge: true });
      }
    });
  } catch {
    // Offline-first: never block UI on Firebase sync errors
  }
}

export async function syncQuizResultToFirebase(
  result: QuizResult,
  countryCode: CountryCode,
): Promise<void> {
  trackAnalyticsEvent('quiz_completed', {
    mode: result.mode,
    topic_id: result.topicId,
    country_code: countryCode,
    score_percent: result.scorePercent,
    passed: result.passed,
    total_questions: result.totalQuestions,
  });

  if (!isFirebaseConfigured) return;
  try {
    const user = await initFirebaseServices();
    const db = getFirebaseDb();
    if (!user || !db) return;

    await setDoc(doc(db, 'users', user.uid, 'results', result.sessionId), {
      uid: user.uid,
      sessionId: result.sessionId,
      mode: result.mode,
      topicId: result.topicId,
      countryCode,
      scorePercent: result.scorePercent,
      passed: result.passed,
      totalQuestions: result.totalQuestions,
      correctCount: result.correctCount,
      elapsedSeconds: result.elapsedSec,
      createdAt: serverTimestamp(),
    });

    await addDoc(collection(db, 'app_insights'), {
      userId: user.uid,
      eventType: result.mode === 'exam' ? 'mock_exam_completed' : 'practice_completed',
      countryCode,
      topicId: result.topicId,
      scorePercent: result.scorePercent,
      passed: result.passed,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Offline-first
  }
}

export async function trackLessonCompleted(
  topicId: TopicId,
  countryCode: CountryCode,
): Promise<void> {
  trackAnalyticsEvent('lesson_completed', { topic_id: topicId, country_code: countryCode });
  if (!isFirebaseConfigured) return;
  try {
    const user = await initFirebaseServices();
    const db = getFirebaseDb();
    if (!user || !db) return;

    await addDoc(collection(db, 'app_insights'), {
      userId: user.uid,
      eventType: 'lesson_completed',
      countryCode,
      topicId,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Offline-first
  }
}

export async function fetchRemoteContentPack(
  countryCode: CountryCode,
): Promise<Record<string, unknown> | null> {
  if (!isFirebaseConfigured) return null;
  try {
    const db = getFirebaseDb();
    if (!db) return null;
    return await measurePerformanceTrace(`fetch_content_pack_${countryCode}`, async () => {
      const snap = await getDoc(doc(db, 'content_packs', countryCode));
      return snap.exists() ? (snap.data() as Record<string, unknown>) : null;
    });
  } catch {
    return null;
  }
}
