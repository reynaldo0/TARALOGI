"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type {
  ActivityItem,
  ChallengeResult,
  DemoUser,
  OnboardingState,
  QuickLearningState,
  SimulatorRecord,
  UserPreferences,
  UserProgress,
} from "@/types";
import {
  DEMO_USER,
  defaultOnboarding,
  defaultPreferences,
  defaultProgress,
  defaultQuickLearning,
  getChallengeResults,
  getOnboardingState,
  getQuickLearningState,
  getSimulatorHistory,
  getStoredSession,
  getStoredUsers,
  getUserPreferences,
  getUserProgress,
  resetAllLocalDemoData,
  saveChallengeResults,
  saveOnboardingState,
  saveQuickLearningState,
  saveSimulatorHistory,
  saveStoredSession,
  saveStoredUsers,
  saveUserPreferences,
  saveUserProgress,
} from "@/lib/storage";

export type ToastMessage = {
  id: string;
  title: string;
  description?: string;
  tone: "success" | "info" | "error";
};

type AuthResult = { ok: true } | { ok: false; message: string };

type AppContextValue = {
  hydrated: boolean;
  user: DemoUser | null;
  progress: UserProgress;
  preferences: UserPreferences;
  onboarding: OnboardingState;
  simulatorHistory: SimulatorRecord[];
  challengeResults: ChallengeResult[];
  quickLearning: QuickLearningState;
  chatbotOpen: boolean;
  setChatbotOpen: (open: boolean) => void;
  toast: ToastMessage | null;
  showToast: (title: string, description?: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: () => void;
  login: (email: string, password: string) => AuthResult;
  loginDemo: () => void;
  register: (name: string, email: string, password: string) => AuthResult;
  logout: () => void;
  completeOnboarding: () => void;
  dismissCoachMark: (area: "simulator" | "ar" | "quickLearn") => void;
  resetCoachMarks: () => void;
  completeLesson: (slug: string, title: string, points: number) => void;
  setLastLessonSlug: (slug: string) => void;
  recordSimulatorRun: (record: Omit<SimulatorRecord, "id" | "createdAt">) => void;
  clearSimulatorHistory: () => void;
  recordChallengeResult: (
    challengeId: string,
    title: string,
    selectedAnswer: string,
    isCorrect: boolean,
    points: number
  ) => void;
  recordQuickLearningComplete: (score: number, total: number) => void;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  resetDemoData: () => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

function applyThemeToDocument(theme: UserPreferences["theme"]) {
  if (typeof document === "undefined") return;
  if (theme === "system") {
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = prefersDark ? "dark" : "light";
  } else {
    document.documentElement.dataset.theme = theme;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [onboarding, setOnboarding] = useState<OnboardingState>(defaultOnboarding);
  const [simulatorHistory, setSimulatorHistory] = useState<SimulatorRecord[]>([]);
  const [challengeResults, setChallengeResults] = useState<ChallengeResult[]>([]);
  const [quickLearning, setQuickLearning] = useState<QuickLearningState>(defaultQuickLearning);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback(
    (title: string, description?: string, tone: ToastMessage["tone"] = "success") => {
      const id = `toast-${Date.now()}`;
      setToast({ id, title, description, tone });
    },
    []
  );

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((prev) => (prev?.id === toast.id ? null : prev));
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const loadUserScopedState = useCallback((u: DemoUser) => {
    const loadedProgress = getUserProgress(u.id);
    const loadedPrefs = getUserPreferences(u.id);
    const loadedOnboarding = getOnboardingState(u.id);
    const loadedSim = getSimulatorHistory(u.id);
    const loadedCh = getChallengeResults(u.id);
    const loadedQuick = getQuickLearningState(u.id);

    setUser(u);
    setProgress(loadedProgress);
    setPreferences(loadedPrefs);
    setOnboarding(loadedOnboarding);
    setSimulatorHistory(loadedSim);
    setChallengeResults(loadedCh);
    setQuickLearning(loadedQuick);
    applyThemeToDocument(loadedPrefs.theme);
  }, []);

  useEffect(() => {
    const users = getStoredUsers();
    const session = getStoredSession();
    if (session) {
      const active = users.find((u) => u.id === session.userId) ?? null;
      if (active) {
        loadUserScopedState(active);
      } else {
        saveStoredSession(null);
      }
    }
    setHydrated(true);
  }, [loadUserScopedState]);

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const users = getStoredUsers();
      const normalized = email.trim().toLowerCase();
      const matched = users.find((u) => u.email.toLowerCase() === normalized);
      if (!matched) {
        return {
          ok: false,
          message:
            "Email belum terdaftar. Periksa kembali alamat emailmu atau buat akun baru.",
        };
      }
      if (matched.password !== password) {
        return {
          ok: false,
          message:
            "Kata sandi belum sesuai. Silakan periksa kembali kata sandimu.",
        };
      }
      saveStoredSession({ userId: matched.id, createdAt: new Date().toISOString() });
      loadUserScopedState(matched);
      showToast(`Selamat datang kembali, ${matched.name.split(" ")[0]}!`, "Progres belajarmu siap dilanjutkan.");
      return { ok: true };
    },
    [loadUserScopedState, showToast]
  );

  const loginDemo = useCallback(() => {
    getStoredUsers();
    saveStoredSession({ userId: DEMO_USER.id, createdAt: new Date().toISOString() });
    loadUserScopedState(DEMO_USER);
    showToast(`Selamat datang, ${DEMO_USER.name.split(" ")[0]}!`, "Akun mahasiswa UNJ aktif.");
  }, [loadUserScopedState, showToast]);

  const register = useCallback(
    (name: string, email: string, password: string): AuthResult => {
      const users = getStoredUsers();
      const normalized = email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        return {
          ok: false,
          message:
            "Email ini sudah terdaftar. Silakan masuk atau gunakan alamat email lain.",
        };
      }
      const newUser: DemoUser = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: normalized,
        password,
        createdAt: new Date().toISOString(),
      };
      saveStoredUsers([...users, newUser]);
      saveStoredSession({ userId: newUser.id, createdAt: new Date().toISOString() });
      loadUserScopedState(newUser);
      showToast("Akun berhasil dibuat!", "Mari mulai perjalanan belajarmu di Taralogi.");
      return { ok: true };
    },
    [loadUserScopedState, showToast]
  );

  const logout = useCallback(() => {
    saveStoredSession(null);
    setUser(null);
    setChatbotOpen(false);
    applyThemeToDocument("light");
    showToast("Kamu telah keluar", "Progres belajarmu tetap tersimpan dengan aman.", "info");
  }, [showToast]);

  const completeOnboarding = useCallback(() => {
    if (!user) return;
    const nextOnboarding: OnboardingState = {
      ...onboarding,
      completed: true,
      completedAt: new Date().toISOString(),
    };
    const nextPrefs: UserPreferences = {
      ...preferences,
      onboardingCompleted: true,
    };
    setOnboarding(nextOnboarding);
    setPreferences(nextPrefs);
    saveOnboardingState(user.id, nextOnboarding);
    saveUserPreferences(user.id, nextPrefs);
  }, [user, onboarding, preferences]);

  const dismissCoachMark = useCallback(
    (area: "simulator" | "ar" | "quickLearn") => {
      if (!user) return;
      const next: OnboardingState = {
        ...onboarding,
        coachMarksDismissed: {
          ...onboarding.coachMarksDismissed,
          [area]: true,
        },
      };
      setOnboarding(next);
      saveOnboardingState(user.id, next);
    },
    [user, onboarding]
  );

  const resetCoachMarks = useCallback(() => {
    if (!user) return;
    const next: OnboardingState = {
      ...onboarding,
      coachMarksDismissed: {
        simulator: false,
        ar: false,
        quickLearn: false,
      },
    };
    setOnboarding(next);
    saveOnboardingState(user.id, next);
    showToast("Tips panduan diaktifkan lagi", "Petunjuk kontekstual akan tampil kembali.");
  }, [user, onboarding, showToast]);

  const pushActivity = (current: UserProgress, item: Omit<ActivityItem, "id" | "createdAt">) => {
    const entry: ActivityItem = {
      ...item,
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    return [entry, ...current.recentActivity].slice(0, 12);
  };

  const completeLesson = useCallback(
    (slug: string, title: string, points: number) => {
      if (!user) return;
      const alreadyDone = progress.completedLessons.includes(slug);
      const next: UserProgress = {
        ...progress,
        completedLessons: alreadyDone
          ? progress.completedLessons
          : [...progress.completedLessons, slug],
        totalPoints: alreadyDone ? progress.totalPoints : progress.totalPoints + points,
        lastActiveDate: new Date().toISOString().slice(0, 10),
        lastLessonSlug: slug,
        recentActivity: alreadyDone
          ? progress.recentActivity
          : pushActivity(progress, {
              type: "lesson",
              title,
              subtitle: "Materi diselesaikan",
              points,
            }),
      };
      setProgress(next);
      saveUserProgress(user.id, next);
      if (!alreadyDone) {
        showToast("Materi selesai!", `+${points} poin ditambahkan ke progresmu.`);
      } else {
        showToast("Materi sudah tercatat selesai", "Kamu tetap bisa meninjau ulang kapan saja.", "info");
      }
    },
    [user, progress, showToast]
  );

  const setLastLessonSlug = useCallback(
    (slug: string) => {
      if (!user || progress.lastLessonSlug === slug) return;
      const next: UserProgress = { ...progress, lastLessonSlug: slug };
      setProgress(next);
      saveUserProgress(user.id, next);
    },
    [user, progress]
  );

  const recordSimulatorRun = useCallback(
    (record: Omit<SimulatorRecord, "id" | "createdAt">) => {
      if (!user) return;
      const entry: SimulatorRecord = {
        ...record,
        id: `sim-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      const nextHistory = [entry, ...simulatorHistory].slice(0, 20);
      setSimulatorHistory(nextHistory);
      saveSimulatorHistory(user.id, nextHistory);

      const nextProgress: UserProgress = {
        ...progress,
        totalPoints: progress.totalPoints + 5,
        lastActiveDate: new Date().toISOString().slice(0, 10),
        recentActivity: pushActivity(progress, {
          type: "simulator",
          title:
            record.type === "number-conversion"
              ? "Simulasi Konversi Bilangan"
              : "Simulasi Alokasi RAM",
          subtitle: `Hasil: ${record.result}`,
          points: 5,
        }),
      };
      setProgress(nextProgress);
      saveUserProgress(user.id, nextProgress);
    },
    [user, simulatorHistory, progress]
  );

  const clearSimulatorHistory = useCallback(() => {
    if (!user) return;
    setSimulatorHistory([]);
    saveSimulatorHistory(user.id, []);
    showToast("Riwayat simulator dibersihkan", undefined, "info");
  }, [user, showToast]);

  const recordChallengeResult = useCallback(
    (
      challengeId: string,
      title: string,
      selectedAnswer: string,
      isCorrect: boolean,
      points: number
    ) => {
      if (!user) return;
      const alreadyCompleted = progress.completedChallenges.includes(challengeId);
      const earned = isCorrect && !alreadyCompleted ? points : 0;

      const entry: ChallengeResult = {
        challengeId,
        selectedAnswer,
        isCorrect,
        pointsEarned: earned,
        completedAt: new Date().toISOString(),
      };

      const filtered = challengeResults.filter((r) => r.challengeId !== challengeId);
      const nextResults = [entry, ...filtered];
      setChallengeResults(nextResults);
      saveChallengeResults(user.id, nextResults);

      const nextProgress: UserProgress = {
        ...progress,
        completedChallenges:
          isCorrect && !alreadyCompleted
            ? [...progress.completedChallenges, challengeId]
            : progress.completedChallenges,
        totalPoints: progress.totalPoints + earned,
        lastActiveDate: new Date().toISOString().slice(0, 10),
        recentActivity: pushActivity(progress, {
          type: "challenge",
          title,
          subtitle: isCorrect ? "Challenge dijawab benar" : "Challenge dicoba",
          points: earned > 0 ? earned : undefined,
        }),
      };
      setProgress(nextProgress);
      saveUserProgress(user.id, nextProgress);
    },
    [user, challengeResults, progress]
  );

  const recordQuickLearningComplete = useCallback(
    (score: number, total: number) => {
      if (!user) return;
      const earned = score * 15 + 15;
      const nextQuick: QuickLearningState = {
        ...quickLearning,
        completedSessions: quickLearning.completedSessions + 1,
        lastScore: score,
        lastTotal: total,
        lastCompletedAt: new Date().toISOString(),
      };
      setQuickLearning(nextQuick);
      saveQuickLearningState(user.id, nextQuick);

      const nextProgress: UserProgress = {
        ...progress,
        totalPoints: progress.totalPoints + earned,
        lastActiveDate: new Date().toISOString().slice(0, 10),
        recentActivity: pushActivity(progress, {
          type: "quick-learn",
          title: "Sesi Quick Learning",
          subtitle: `Mini quiz ${score}/${total} benar`,
          points: earned,
        }),
      };
      setProgress(nextProgress);
      saveUserProgress(user.id, nextProgress);
      showToast("Sesi Quick Learning selesai!", `+${earned} poin ditambahkan.`);
    },
    [user, quickLearning, progress, showToast]
  );

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      if (!user) return;
      const next = { ...preferences, ...patch };
      setPreferences(next);
      saveUserPreferences(user.id, next);
      if (patch.theme) {
        applyThemeToDocument(patch.theme);
      }
    },
    [user, preferences]
  );

  const resetDemoData = useCallback(() => {
    resetAllLocalDemoData();
    setUser(null);
    setProgress(defaultProgress());
    setPreferences(defaultPreferences());
    setOnboarding(defaultOnboarding());
    setSimulatorHistory([]);
    setChallengeResults([]);
    setQuickLearning(defaultQuickLearning());
    setChatbotOpen(false);
    applyThemeToDocument("light");
    showToast("Progres belajar telah direset", "Semua data progres dikembalikan ke awal.", "info");
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        hydrated,
        user,
        progress,
        preferences,
        onboarding,
        simulatorHistory,
        challengeResults,
        quickLearning,
        chatbotOpen,
        setChatbotOpen,
        toast,
        showToast,
        dismissToast,
        login,
        loginDemo,
        register,
        logout,
        completeOnboarding,
        dismissCoachMark,
        resetCoachMarks,
        completeLesson,
        setLastLessonSlug,
        recordSimulatorRun,
        clearSimulatorHistory,
        recordChallengeResult,
        recordQuickLearningComplete,
        updatePreferences,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
