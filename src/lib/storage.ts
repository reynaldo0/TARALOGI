import type {
  ChallengeResult,
  DemoUser,
  LocalSession,
  OnboardingState,
  QuickLearningState,
  SimulatorRecord,
  UserPreferences,
  UserProgress,
} from "@/types";

export const STORAGE_KEYS = {
  users: "icl_users",
  session: "icl_session",
  progress: (userId: string) => `icl_progress_${userId}`,
  preferences: (userId: string) => `icl_preferences_${userId}`,
  simulatorHistory: (userId: string) => `icl_simulator_history_${userId}`,
  challengeResults: (userId: string) => `icl_challenge_results_${userId}`,
  quickLearning: (userId: string) => `icl_quick_learning_${userId}`,
  onboarding: (userId: string) => `icl_onboarding_${userId}`,
} as const;

export const DEMO_USER: DemoUser = {
  id: "student-nadia-unj",
  name: "Nadia Putri",
  email: "nadia.putri@unj.ac.id",
  password: "taralogi123",
  createdAt: "2026-01-10T08:00:00.000Z",
};

export function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function safeReadJSON<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    if (parsed === null || parsed === undefined) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function safeWriteJSON<T>(key: string, value: T): boolean {
  if (!isBrowser()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function safeRemoveItem(key: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore storage errors gracefully
  }
}

export function defaultProgress(): UserProgress {
  return {
    completedLessons: [],
    completedChallenges: [],
    totalPoints: 0,
    streak: 1,
    lastActiveDate: new Date().toISOString().slice(0, 10),
    lastLessonSlug: "dasar-variabel-tipe-data",
    recentActivity: [],
  };
}

export function defaultDemoProgress(): UserProgress {
  const today = new Date().toISOString().slice(0, 10);
  return {
    completedLessons: ["dasar-variabel-tipe-data", "sistem-bilangan-biner"],
    completedChallenges: ["ch-num-1"],
    totalPoints: 140,
    streak: 3,
    lastActiveDate: today,
    lastLessonSlug: "alur-algoritma-flowchart",
    recentActivity: [
      {
        id: "seed-act-1",
        type: "lesson",
        title: "Sistem Bilangan Biner",
        subtitle: "Materi diselesaikan",
        points: 50,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      },
      {
        id: "seed-act-2",
        type: "challenge",
        title: "Konversi Desimal ke Biner",
        subtitle: "Challenge dijawab benar",
        points: 40,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
      },
    ],
  };
}

export function defaultPreferences(): UserPreferences {
  return {
    theme: "light",
    soundEnabled: true,
    onboardingCompleted: false,
  };
}

export function defaultOnboarding(): OnboardingState {
  return {
    completed: false,
    completedAt: null,
    coachMarksDismissed: {
      simulator: false,
      ar: false,
      quickLearn: false,
    },
  };
}

export function defaultQuickLearning(): QuickLearningState {
  return {
    completedSessions: 0,
    lastScore: 0,
    lastTotal: 3,
    lastCompletedAt: null,
    coachMarkDismissed: false,
  };
}

export function getStoredUsers(): DemoUser[] {
  const users = safeReadJSON<DemoUser[]>(STORAGE_KEYS.users, []);
  if (!Array.isArray(users) || users.length === 0) {
    safeWriteJSON(STORAGE_KEYS.users, [DEMO_USER]);
    return [DEMO_USER];
  }
  const hasDemo = users.some((u) => u && u.id === DEMO_USER.id);
  if (!hasDemo) {
    const merged = [DEMO_USER, ...users.filter((u) => u && typeof u.id === "string")];
    safeWriteJSON(STORAGE_KEYS.users, merged);
    return merged;
  }
  return users.filter(
    (u) =>
      u &&
      typeof u.id === "string" &&
      typeof u.email === "string" &&
      typeof u.name === "string"
  );
}

export function saveStoredUsers(users: DemoUser[]): void {
  safeWriteJSON(STORAGE_KEYS.users, users);
}

export function getStoredSession(): LocalSession | null {
  const session = safeReadJSON<LocalSession | null>(STORAGE_KEYS.session, null);
  if (session && typeof session.userId === "string" && session.userId.length > 0) {
    return session;
  }
  return null;
}

export function saveStoredSession(session: LocalSession | null): void {
  if (!session) {
    safeRemoveItem(STORAGE_KEYS.session);
    return;
  }
  safeWriteJSON(STORAGE_KEYS.session, session);
}

export function getUserProgress(userId: string): UserProgress {
  const fallback = userId === DEMO_USER.id ? defaultDemoProgress() : defaultProgress();
  const data = safeReadJSON<Partial<UserProgress> | null>(
    STORAGE_KEYS.progress(userId),
    null
  );
  if (!data) {
    safeWriteJSON(STORAGE_KEYS.progress(userId), fallback);
    return fallback;
  }
  return {
    completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
    completedChallenges: Array.isArray(data.completedChallenges)
      ? data.completedChallenges
      : [],
    totalPoints: typeof data.totalPoints === "number" ? data.totalPoints : 0,
    streak: typeof data.streak === "number" ? data.streak : 1,
    lastActiveDate: typeof data.lastActiveDate === "string" ? data.lastActiveDate : null,
    lastLessonSlug:
      typeof data.lastLessonSlug === "string" ? data.lastLessonSlug : "dasar-variabel-tipe-data",
    recentActivity: Array.isArray(data.recentActivity) ? data.recentActivity : [],
  };
}

export function saveUserProgress(userId: string, progress: UserProgress): void {
  safeWriteJSON(STORAGE_KEYS.progress(userId), progress);
}

export function getUserPreferences(userId: string): UserPreferences {
  const fallback = defaultPreferences();
  const data = safeReadJSON<Partial<UserPreferences> | null>(
    STORAGE_KEYS.preferences(userId),
    null
  );
  if (!data) return fallback;
  return {
    theme:
      data.theme === "light" || data.theme === "dark" || data.theme === "system"
        ? data.theme
        : "light",
    soundEnabled: typeof data.soundEnabled === "boolean" ? data.soundEnabled : true,
    onboardingCompleted:
      typeof data.onboardingCompleted === "boolean" ? data.onboardingCompleted : false,
  };
}

export function saveUserPreferences(userId: string, prefs: UserPreferences): void {
  safeWriteJSON(STORAGE_KEYS.preferences(userId), prefs);
}

export function getOnboardingState(userId: string): OnboardingState {
  const fallback = defaultOnboarding();
  const data = safeReadJSON<Partial<OnboardingState> | null>(
    STORAGE_KEYS.onboarding(userId),
    null
  );
  if (!data) return fallback;
  return {
    completed: typeof data.completed === "boolean" ? data.completed : false,
    completedAt: typeof data.completedAt === "string" ? data.completedAt : null,
    coachMarksDismissed: {
      simulator: Boolean(data.coachMarksDismissed?.simulator),
      ar: Boolean(data.coachMarksDismissed?.ar),
      quickLearn: Boolean(data.coachMarksDismissed?.quickLearn),
    },
  };
}

export function saveOnboardingState(userId: string, state: OnboardingState): void {
  safeWriteJSON(STORAGE_KEYS.onboarding(userId), state);
}

export function getSimulatorHistory(userId: string): SimulatorRecord[] {
  const data = safeReadJSON<SimulatorRecord[]>(
    STORAGE_KEYS.simulatorHistory(userId),
    []
  );
  return Array.isArray(data) ? data : [];
}

export function saveSimulatorHistory(userId: string, records: SimulatorRecord[]): void {
  safeWriteJSON(STORAGE_KEYS.simulatorHistory(userId), records.slice(0, 20));
}

export function getChallengeResults(userId: string): ChallengeResult[] {
  const data = safeReadJSON<ChallengeResult[]>(
    STORAGE_KEYS.challengeResults(userId),
    []
  );
  return Array.isArray(data) ? data : [];
}

export function saveChallengeResults(userId: string, results: ChallengeResult[]): void {
  safeWriteJSON(STORAGE_KEYS.challengeResults(userId), results);
}

export function getQuickLearningState(userId: string): QuickLearningState {
  const fallback = defaultQuickLearning();
  const data = safeReadJSON<Partial<QuickLearningState> | null>(
    STORAGE_KEYS.quickLearning(userId),
    null
  );
  if (!data) return fallback;
  return {
    completedSessions:
      typeof data.completedSessions === "number" ? data.completedSessions : 0,
    lastScore: typeof data.lastScore === "number" ? data.lastScore : 0,
    lastTotal: typeof data.lastTotal === "number" ? data.lastTotal : 3,
    lastCompletedAt:
      typeof data.lastCompletedAt === "string" ? data.lastCompletedAt : null,
    coachMarkDismissed: Boolean(data.coachMarkDismissed),
  };
}

export function saveQuickLearningState(
  userId: string,
  state: QuickLearningState
): void {
  safeWriteJSON(STORAGE_KEYS.quickLearning(userId), state);
}

export function resetAllLocalDemoData(): void {
  if (!isBrowser()) return;
  const keysToRemove: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith("icl_")) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach((key) => safeRemoveItem(key));
  safeWriteJSON(STORAGE_KEYS.users, [DEMO_USER]);
}
