// ===== Core domain types for the lexical learning system =====

/** Difficulty band for scheduling and display (not gamification). */
export type LexicalDifficulty = "foundational" | "demanding" | "exceptional";

/**
 * Contrast edge: nuance link to a semantically adjacent word the learner must discriminate.
 */
export interface ContrastEdge {
  target: string;
  semanticOverlap: string;
  tonalDistinction: string;
  contextualDifference: string;
  intensityDifference: string;
}

/** A vocabulary word with full linguistic metadata */
export interface VocabWord {
  id: string;
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  /** Short gloss — headline meaning */
  conciseDefinition: string;
  /** Fuller definitional prose when needed */
  definition: string;
  toneClassification: string;
  semanticCategory: string;
  lexicalDifficulty: LexicalDifficulty;
  etymology: string;
  roots: WordRoot[];
  semanticCluster: SemanticRelation[];
  /** Curated usage situations (registers, genres, rhetorical scenes). */
  usageContexts: string[];
  /** Fine-grained contrasts for discrimination practice. */
  contrastEdges: ContrastEdge[];
  exampleSentence: string;
  exampleSource: string;
}

export interface WordRoot {
  root: string;
  meaning: string;
  origin: string;
}

export interface SemanticRelation {
  word: string;
  relation: "synonym" | "antonym" | "related";
  nuance?: string;
}

// ===== AI Evaluation types =====

export interface SentenceEvaluation {
  score: number;
  feedback: string;
  suggestions: string[];
  confidence: "low" | "moderate" | "high";
}

export interface WordRelationEvaluation {
  valid: boolean;
  nuance: string;
}

export interface AIEvaluation {
  sentence: SentenceEvaluation | null;
  synonym: WordRelationEvaluation | null;
  antonym: WordRelationEvaluation | null;
  provider: "local" | "openai" | "gemini";
  timestamp: string;
}

export interface EvaluationRequest {
  word: VocabWord;
  userSentence: string;
  userSynonym: string;
  userAntonym: string;
}

// ===== Mastery & Progress =====

export interface MasteryScores {
  lexicalDepth: number;
  toneRecognition: number;
  semanticPrecision: number;
  recallStrength: number;
}

export interface WordAttempt {
  wordId: string;
  sentence: string;
  synonym: string;
  antonym: string;
  evaluation: AIEvaluation;
  timestamp: string;
}

// ===== Calibration =====

export interface CalibrationProfile {
  contextualIntuition: ProfileLevel;
  lexicalBreadth: ProfileLevel;
  toneRecognition: ProfileLevel;
  sentenceConstruction: ProfileLevel;
  completedAt: string;
}

export type ProfileLevel = "strong" | "moderate" | "developing";

// ===== AI Provider interface =====

export interface EvaluationProvider {
  readonly name: "local" | "openai" | "gemini";
  evaluate(request: EvaluationRequest): Promise<AIEvaluation>;
}
