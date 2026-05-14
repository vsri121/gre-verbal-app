import type { WordAttempt, MasteryScores } from "./types";

/**
 * Lightweight, interpretable scoring heuristics.
 * No fake psychometric precision — honest, grounded, easy to explain.
 *
 * - Lexical Depth:       avg sentence score × attempt frequency factor
 * - Tone Recognition:    % of attempts with score >= 7 (proxy for contextual/tonal accuracy)
 * - Semantic Precision:  synonym + antonym validity rate
 * - Recall Strength:     recency-weighted consistency
 */

export function computeMastery(attempts: WordAttempt[]): MasteryScores {
  if (attempts.length === 0) {
    return { lexicalDepth: 0, toneRecognition: 0, semanticPrecision: 0, recallStrength: 0 };
  }

  // --- Lexical Depth ---
  // Average sentence score (0-10 → 0-100), boosted slightly by attempt count (capped at 5)
  const sentenceScores = attempts
    .map((a) => a.evaluation.sentence?.score ?? 0)
    .filter((s) => s > 0);
  const avgScore = sentenceScores.length > 0
    ? sentenceScores.reduce((a, b) => a + b, 0) / sentenceScores.length
    : 0;
  const attemptBoost = Math.min(attempts.length / 5, 1); // 0-1, maxes at 5 attempts
  const lexicalDepth = Math.round(Math.min(avgScore * 10 * (0.7 + 0.3 * attemptBoost), 100));

  // --- Tone Recognition ---
  // Proportion of attempts where sentence score >= 7 (a reasonable threshold for tonal accuracy)
  const goodAttempts = sentenceScores.filter((s) => s >= 7).length;
  const toneRecognition = sentenceScores.length > 0
    ? Math.round((goodAttempts / sentenceScores.length) * 100)
    : 0;

  // --- Semantic Precision ---
  // Valid synonym rate + valid antonym rate, averaged
  const synResults = attempts
    .map((a) => a.evaluation.synonym)
    .filter((s): s is NonNullable<typeof s> => s !== null);
  const antResults = attempts
    .map((a) => a.evaluation.antonym)
    .filter((a): a is NonNullable<typeof a> => a !== null);

  const synRate = synResults.length > 0
    ? synResults.filter((s) => s.valid).length / synResults.length
    : 0;
  const antRate = antResults.length > 0
    ? antResults.filter((a) => a.valid).length / antResults.length
    : 0;

  const totalRelationAttempts = synResults.length + antResults.length;
  const semanticPrecision = totalRelationAttempts > 0
    ? Math.round(((synRate + antRate) / 2) * 100)
    : 0;

  // --- Recall Strength ---
  // Recency-weighted: recent attempts count more.
  // Score each attempt by its sentence score × a time weight (most recent = 1.0, oldest = 0.3)
  const sorted = [...attempts].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
  let weightedSum = 0;
  let weightTotal = 0;
  sorted.forEach((attempt, i) => {
    const weight = 0.3 + 0.7 * (i / Math.max(sorted.length - 1, 1));
    const score = attempt.evaluation.sentence?.score ?? 0;
    weightedSum += score * weight;
    weightTotal += 10 * weight; // max possible
  });
  const recallStrength = weightTotal > 0
    ? Math.round((weightedSum / weightTotal) * 100)
    : 0;

  return { lexicalDepth, toneRecognition, semanticPrecision, recallStrength };
}
