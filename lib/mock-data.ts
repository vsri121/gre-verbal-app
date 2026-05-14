/**
 * Dashboard mock data — static fixtures for the overview dashboard.
 *
 * Types are local to this module (only used by dashboard components).
 * Persistence uses the shared safeGet/safeSet pattern.
 */

// ===== Types (dashboard-specific) =====

export interface ProgressStats {
  overallScore: number; // 130-170
  percentile: number;
  sentenceEquivalence: number; // 0-100
  textCompletion: number;
  readingComprehension: number;
}

export interface ReviewWord {
  id: string;
  word: string;
  definition: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  partOfSpeech: string;
  example: string;
  etymology?: string;
  reviewed?: boolean;
}

export interface StreakData {
  currentStreak: number;
  bestStreak: number;
  lastSevenDays: boolean[];
  totalDaysStudied: number;
  lastStudyDate: string;
}

export interface AIProfileScores {
  vocabulary: number;
  readingSpeed: number;
  inference: number;
  sentenceStructure: number;
  criticalReasoning: number;
}

export interface QuickStat {
  label: string;
  value: number;
  suffix?: string;
  trend: "up" | "down" | "steady";
  trendValue: string;
}

export interface DashboardData {
  progress: ProgressStats;
  streak: StreakData;
  aiProfile: AIProfileScores;
  quickStats: QuickStat[];
  reviewWords: ReviewWord[];
}

// ===== Default Data =====

const defaultData: DashboardData = {
  progress: {
    overallScore: 158,
    percentile: 78,
    sentenceEquivalence: 82,
    textCompletion: 71,
    readingComprehension: 65,
  },
  streak: {
    currentStreak: 12,
    bestStreak: 21,
    lastSevenDays: [true, true, true, false, true, true, true],
    totalDaysStudied: 47,
    lastStudyDate: new Date().toISOString().split("T")[0],
  },
  aiProfile: {
    vocabulary: 85,
    readingSpeed: 62,
    inference: 74,
    sentenceStructure: 88,
    criticalReasoning: 69,
  },
  quickStats: [
    { label: "Words Learned", value: 342, trend: "up", trendValue: "+24 this week" },
    { label: "Questions Answered", value: 1284, trend: "up", trendValue: "+86 this week" },
    { label: "Accuracy", value: 76, suffix: "%", trend: "up", trendValue: "+3.2%" },
    { label: "Study Hours", value: 48, suffix: "h", trend: "steady", trendValue: "5.2h this week" },
  ],
  reviewWords: [
    {
      id: "1",
      word: "Ephemeral",
      definition: "Lasting for a very short time; transitory.",
      difficulty: "intermediate",
      partOfSpeech: "adj.",
      example: "The ephemeral beauty of cherry blossoms draws millions of visitors each spring.",
      etymology: "Greek ephēmeros — lasting only a day",
    },
    {
      id: "2",
      word: "Laconic",
      definition: "Using very few words; concise to the point of seeming rude.",
      difficulty: "advanced",
      partOfSpeech: "adj.",
      example: "His laconic reply suggested he had no interest in continuing the conversation.",
      etymology: "Greek Lakōnikos — of Laconia (Sparta), whose people were noted for brevity",
    },
    {
      id: "3",
      word: "Ubiquitous",
      definition: "Present, appearing, or found everywhere.",
      difficulty: "beginner",
      partOfSpeech: "adj.",
      example: "Smartphones have become ubiquitous in modern society.",
      etymology: "Latin ubique — everywhere",
    },
    {
      id: "4",
      word: "Recalcitrant",
      definition: "Having an obstinately uncooperative attitude toward authority.",
      difficulty: "advanced",
      partOfSpeech: "adj.",
      example: "The recalcitrant student refused to follow the teacher's instructions.",
      etymology: "Latin recalcitrare — to kick back",
    },
    {
      id: "5",
      word: "Ameliorate",
      definition: "To make something bad or unsatisfactory better.",
      difficulty: "intermediate",
      partOfSpeech: "v.",
      example: "The new policy was designed to ameliorate working conditions for all employees.",
      etymology: "Latin melior — better",
    },
    {
      id: "6",
      word: "Pellucid",
      definition: "Translucently clear; easily understood.",
      difficulty: "advanced",
      partOfSpeech: "adj.",
      example: "Her pellucid prose made even the most complex philosophical ideas accessible.",
      etymology: "Latin pellucidus — transparent",
    },
  ],
};

// ===== Editorial Quotes =====

export const editorialQuotes = [
  "Language is the dress of thought. — Samuel Johnson",
  "The limits of my language mean the limits of my world. — Wittgenstein",
  "Words are, of course, the most powerful drug used by mankind. — Kipling",
  "One must be drenched in words, literally soaked in them. — Hart Crane",
  "A word after a word after a word is power. — Margaret Atwood",
];

// ===== Persistence =====

const STORAGE_KEY = "gre-verbal-dashboard-data";

function safeGet(): DashboardData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function safeSet(data: DashboardData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch { /* storage full — fail silently */ }
}

export function getDashboardData(): DashboardData {
  const stored = safeGet();
  if (stored) return stored;
  safeSet(defaultData);
  return defaultData;
}

export function updateDashboardData(partial: Partial<DashboardData>): DashboardData {
  const current = getDashboardData();
  const updated = { ...current, ...partial };
  safeSet(updated);
  return updated;
}

export function markWordReviewed(wordId: string): DashboardData {
  const data = getDashboardData();
  data.reviewWords = data.reviewWords.map((w) =>
    w.id === wordId ? { ...w, reviewed: true } : w
  );
  safeSet(data);
  return data;
}
