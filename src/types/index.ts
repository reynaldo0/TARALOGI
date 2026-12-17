export type DemoUser = {
  id: string;
  name: string;
  email: string;
  password: string; // prototype only; never use real credentials
  createdAt: string;
};

export type LocalSession = {
  userId: string;
  createdAt: string;
};

export type ActivityItem = {
  id: string;
  type: "lesson" | "simulator" | "challenge" | "quick-learn" | "ar";
  title: string;
  subtitle: string;
  points?: number;
  createdAt: string;
};

export type UserProgress = {
  completedLessons: string[];
  completedChallenges: string[];
  totalPoints: number;
  streak: number;
  lastActiveDate: string | null;
  lastLessonSlug: string | null;
  recentActivity: ActivityItem[];
};

export type SimulatorRecord = {
  id: string;
  type: "number-conversion" | "memory";
  input: Record<string, string | number>;
  result: string;
  createdAt: string;
};

export type ChallengeResult = {
  challengeId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  pointsEarned: number;
  completedAt: string;
};

export type QuickLearningState = {
  completedSessions: number;
  lastScore: number;
  lastTotal: number;
  lastCompletedAt: string | null;
  coachMarkDismissed: boolean;
};

export type OnboardingState = {
  completed: boolean;
  completedAt: string | null;
  coachMarksDismissed: {
    simulator: boolean;
    ar: boolean;
    quickLearn: boolean;
  };
};

export type UserPreferences = {
  theme: "light" | "dark" | "system";
  soundEnabled: boolean;
  onboardingCompleted: boolean;
};

export type TopicCategory =
  | "programming"
  | "algorithms"
  | "number-systems"
  | "memory-addressing";

export type LessonSection = {
  heading: string;
  body: string;
  code?: string;
  callout?: string;
};

export type Lesson = {
  slug: string;
  category: TopicCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  difficulty: "Pemula" | "Menengah";
  points: number;
  objective: string;
  sections: LessonSection[];
  summary: string[];
  relatedPractice: {
    label: string;
    href: string;
    type: "simulator" | "challenge" | "ar" | "quick-learn";
  };
};

export type ChallengeCategory =
  | "logic"
  | "algorithms"
  | "programming"
  | "number-systems";

export type ChallengeDifficulty = "mudah" | "menengah" | "sulit";

export type ChallengeItem = {
  id: string;
  category: ChallengeCategory;
  categoryLabel: string;
  difficulty: ChallengeDifficulty;
  title: string;
  prompt: string;
  codeSnippet?: string;
  type: "multiple-choice" | "short-input";
  options?: { id: string; label: string }[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  points: number;
  durationMinutes: number;
  hint: string;
  explanation: string;
};

export type QuickCard = {
  id: string;
  topic: string;
  title: string;
  keyIdea: string;
  example?: string;
  accent: "primary" | "teal" | "amber";
};

export type QuickQuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type FaqCategory =
  | "informasi-umum"
  | "materi-pembelajaran"
  | "simulator-interaktif"
  | "visualisasi-ar"
  | "quick-learning"
  | "problem-solving";

export type FaqItem = {
  id: string;
  category: FaqCategory;
  categoryLabel: string;
  question: string;
  answer: string;
  relatedHref?: string;
  relatedLabel?: string;
};

export type HelpTopic = {
  id: string;
  title: string;
  summary: string;
  steps: string[];
  category: "mulai" | "navigasi" | "fitur" | "dukungan";
  href?: string;
  actionLabel?: string;
};

export type ChatMessage = {
  id: string;
  sender: "user" | "bot";
  text: string;
  recommendation?: {
    label: string;
    href: string;
  };
  createdAt: string;
};

export type ErrorFamily =
  | "input-validation"
  | "learning"
  | "system"
  | "connection"
  | "ar-simulator"
  | "session-progress";

export type AppErrorInfo = {
  family: ErrorFamily;
  title: string;
  whatHappened: string;
  why?: string;
  nextStep: string;
  recoveryLabel?: string;
};
