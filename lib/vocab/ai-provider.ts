import type { EvaluationProvider, EvaluationRequest, AIEvaluation } from "./types";
import { localEvaluator } from "./evaluator";

/**
 * AI Provider Registry
 *
 * Swappable evaluation backend. Defaults to local evaluator.
 * External providers (OpenAI, Gemini) can be registered and
 * will be attempted first, falling back to local on failure.
 *
 * Architecture:
 *   1. Try the configured external provider (if any)
 *   2. On failure, fall back to local evaluator
 *   3. Local evaluator never fails
 */

let activeProvider: EvaluationProvider = localEvaluator;

/** Set the active evaluation provider */
export function setProvider(provider: EvaluationProvider): void {
  activeProvider = provider;
}

/** Get the current provider name */
export function getProviderName(): string {
  return activeProvider.name;
}

/** Evaluate with the active provider, falling back to local */
export async function evaluate(request: EvaluationRequest): Promise<AIEvaluation> {
  // If already using local, just run it
  if (activeProvider.name === "local") {
    return activeProvider.evaluate(request);
  }

  // Try external provider, fall back to local
  try {
    return await activeProvider.evaluate(request);
  } catch (error) {
    console.warn(`[ai-provider] ${activeProvider.name} failed, falling back to local:`, error);
    return localEvaluator.evaluate(request);
  }
}

// ===== Future provider stubs =====
// These would be implemented when API keys are available.
// Each follows the same EvaluationProvider interface.

/*
import type { EvaluationProvider } from "./types";

export class OpenAIEvaluator implements EvaluationProvider {
  readonly name = "openai" as const;
  constructor(private apiKey: string) {}
  async evaluate(request: EvaluationRequest): Promise<AIEvaluation> {
    // POST to /api/evaluate with provider: "openai"
    // API route calls OpenAI gpt-4o-mini
    throw new Error("Not implemented");
  }
}

export class GeminiEvaluator implements EvaluationProvider {
  readonly name = "gemini" as const;
  constructor(private apiKey: string) {}
  async evaluate(request: EvaluationRequest): Promise<AIEvaluation> {
    // POST to /api/evaluate with provider: "gemini"
    // API route calls Gemini API
    throw new Error("Not implemented");
  }
}
*/
