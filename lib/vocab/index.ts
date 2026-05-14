/**
 * lib/vocab — barrel export
 *
 * Single import point for the vocabulary/lexical learning system.
 * Usage: import { vocabularyWords, evaluate, computeMastery, ... } from "@/lib/vocab";
 */

// Types
export type {
  VocabWord,
  LexicalDifficulty,
  ContrastEdge,
  WordRoot,
  SemanticRelation,
  SentenceEvaluation,
  WordRelationEvaluation,
  AIEvaluation,
  EvaluationRequest,
  MasteryScores,
  WordAttempt,
  CalibrationProfile,
  ProfileLevel,
  EvaluationProvider,
} from "./types";

// Data
export { vocabularyWords } from "./words";

// Evaluation
export { evaluate, setProvider, getProviderName } from "./ai-provider";
export { localEvaluator } from "./evaluator";

// Scoring
export { computeMastery } from "./scoring";

// Persistence
export {
  getWordAttempts,
  saveAttempt,
  getTotalAttemptCount,
  getAttemptedWordIds,
  getWordMastery,
  saveWordMastery,
  getAggregateMastery,
  getCalibrationProfile,
  saveCalibrationProfile,
} from "./persistence";
