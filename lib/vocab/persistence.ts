import type { WordAttempt, MasteryScores, CalibrationProfile } from "./types";

// ===== Storage Keys =====
const ATTEMPTS_KEY = "gre-verbal-attempts";
const MASTERY_KEY = "gre-verbal-mastery";
const CALIBRATION_KEY = "gre-verbal-calibration";

// ===== Helpers =====

function safeGet<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
}

function safeSet(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* storage full — fail silently */ }
}

// ===== Attempts =====

/** Get all attempts for a specific word, ordered by time (newest first) */
export function getWordAttempts(wordId: string): WordAttempt[] {
  const all = safeGet<Record<string, WordAttempt[]>>(ATTEMPTS_KEY) || {};
  return (all[wordId] || []).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

/** Save a new attempt for a word (appends, doesn't replace) */
export function saveAttempt(attempt: WordAttempt): void {
  const all = safeGet<Record<string, WordAttempt[]>>(ATTEMPTS_KEY) || {};
  if (!all[attempt.wordId]) all[attempt.wordId] = [];
  all[attempt.wordId].push(attempt);
  safeSet(ATTEMPTS_KEY, all);
}

/** Get attempt counts across all words */
export function getTotalAttemptCount(): number {
  const all = safeGet<Record<string, WordAttempt[]>>(ATTEMPTS_KEY) || {};
  return Object.values(all).reduce((sum, arr) => sum + arr.length, 0);
}

/** Get words that have been attempted */
export function getAttemptedWordIds(): string[] {
  const all = safeGet<Record<string, WordAttempt[]>>(ATTEMPTS_KEY) || {};
  return Object.keys(all).filter((id) => all[id].length > 0);
}

// ===== Mastery Scores =====

/** Get mastery scores for a specific word */
export function getWordMastery(wordId: string): MasteryScores | null {
  const all = safeGet<Record<string, MasteryScores>>(MASTERY_KEY) || {};
  return all[wordId] || null;
}

/** Save mastery scores for a word */
export function saveWordMastery(wordId: string, scores: MasteryScores): void {
  const all = safeGet<Record<string, MasteryScores>>(MASTERY_KEY) || {};
  all[wordId] = scores;
  safeSet(MASTERY_KEY, all);
}

/** Get aggregate mastery scores across all attempted words */
export function getAggregateMastery(): MasteryScores | null {
  const all = safeGet<Record<string, MasteryScores>>(MASTERY_KEY) || {};
  const entries = Object.values(all);
  if (entries.length === 0) return null;

  const sum = entries.reduce(
    (acc, s) => ({
      lexicalDepth: acc.lexicalDepth + s.lexicalDepth,
      toneRecognition: acc.toneRecognition + s.toneRecognition,
      semanticPrecision: acc.semanticPrecision + s.semanticPrecision,
      recallStrength: acc.recallStrength + s.recallStrength,
    }),
    { lexicalDepth: 0, toneRecognition: 0, semanticPrecision: 0, recallStrength: 0 }
  );

  const n = entries.length;
  return {
    lexicalDepth: Math.round(sum.lexicalDepth / n),
    toneRecognition: Math.round(sum.toneRecognition / n),
    semanticPrecision: Math.round(sum.semanticPrecision / n),
    recallStrength: Math.round(sum.recallStrength / n),
  };
}

// ===== Calibration =====

export function getCalibrationProfile(): CalibrationProfile | null {
  return safeGet<CalibrationProfile>(CALIBRATION_KEY);
}

export function saveCalibrationProfile(profile: CalibrationProfile): void {
  safeSet(CALIBRATION_KEY, profile);
}
