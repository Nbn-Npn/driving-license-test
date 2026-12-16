import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAnalytics, isSupported as isAnalyticsSupported, logEvent, type Analytics } from 'firebase/analytics';
import { getAuth, signInAnonymously, type Auth, type User } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getPerformance, trace, type FirebasePerformance } from 'firebase/performance';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId,
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let analytics: Analytics | null = null;
let perf: FirebasePerformance | null = null;
let initPromise: Promise<void> | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured) return null;
  if (!app) {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  }
  return app;
}

export function getFirebaseAuth(): Auth | null {
  const fbApp = getFirebaseApp();
  if (!fbApp) return null;
  if (!auth) auth = getAuth(fbApp);
  return auth;
}

export function getFirebaseDb(): Firestore | null {
  const fbApp = getFirebaseApp();
  if (!fbApp) return null;
  if (!db) db = getFirestore(fbApp);
  return db;
}

export async function initFirebaseServices(): Promise<User | null> {
  if (!isFirebaseConfigured) return null;
  const fbApp = getFirebaseApp();
  const fbAuth = getFirebaseAuth();
  if (!fbApp || !fbAuth) return null;

  if (!initPromise) {
    initPromise = (async () => {
      try {
        if (typeof window !== 'undefined') {
          if (await isAnalyticsSupported()) {
            analytics = getAnalytics(fbApp);
          }
          try {
            perf = getPerformance(fbApp);
          } catch {
            // Performance monitoring is optional on unsupported webviews
          }
        }
      } catch {
        // Ignore analytics/perf init errors in restricted environments
      }
    })();
  }
  await initPromise;

  if (fbAuth.currentUser) return fbAuth.currentUser;
  try {
    const cred = await signInAnonymously(fbAuth);
    return cred.user;
  } catch {
    return null;
  }
}

export function trackAnalyticsEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (!analytics) return;
  try {
    logEvent(analytics, eventName, params);
  } catch {
    // Non-blocking
  }
}

export async function measurePerformanceTrace<T>(
  traceName: string,
  fn: () => Promise<T>,
): Promise<T> {
  if (!perf) return fn();
  const t = trace(perf, traceName);
  t.start();
  try {
    return await fn();
  } finally {
    t.stop();
  }
}
