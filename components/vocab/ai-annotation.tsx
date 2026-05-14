"use client";

import type { AIEvaluation } from "@/lib/vocab/types";
import { cn } from "@/lib/utils";

const confidenceLabel = {
  low: "limited signal",
  moderate: "moderate confidence",
  high: "high confidence",
};

export function AIAnnotation({ evaluation }: { evaluation: AIEvaluation | null }) {
  if (!evaluation) return null;

  const { sentence, synonym, antonym, provider } = evaluation;
  const hasContent = sentence || synonym || antonym;
  if (!hasContent) return null;

  return (
    <div className="mt-8 animate-editorial-in">
      <div className="editorial-rule mb-5" />

      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-[10px] font-medium text-terra uppercase tracking-[0.15em]">
          Annotation
        </span>
        <span className="text-[9px] text-ink-faint/50 uppercase tracking-wider">
          {provider} evaluator
        </span>
      </div>

      {/* Sentence evaluation */}
      {sentence && (
        <div className="mb-6">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="font-serif text-2xl font-light text-ink tabular-nums">
              {sentence.score}
              <span className="text-sm text-ink-faint font-normal">/10</span>
            </span>
            <span className="text-[10px] text-ink-faint italic">
              {confidenceLabel[sentence.confidence]}
            </span>
          </div>

          <div className="pl-4 border-l-2 border-terra/25 space-y-2">
            <p className="text-sm text-ink-light leading-relaxed">
              {sentence.feedback}
            </p>

            {sentence.suggestions.length > 0 && (
              <div className="space-y-1 mt-2">
                {sentence.suggestions.map((s, i) => (
                  <p key={i} className="text-xs text-ink-faint italic leading-relaxed">
                    → {s}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Synonym evaluation */}
      {synonym && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] text-ink-faint uppercase tracking-[0.12em]">Synonym</span>
            <span
              className={cn(
                "text-[10px] font-medium uppercase tracking-wider",
                synonym.valid ? "text-ink" : "text-terra"
              )}
            >
              {synonym.valid ? "valid" : "reconsider"}
            </span>
          </div>
          <p className="text-xs text-ink-light leading-relaxed italic pl-4 border-l border-rule-light">
            {synonym.nuance}
          </p>
        </div>
      )}

      {/* Antonym evaluation */}
      {antonym && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] text-ink-faint uppercase tracking-[0.12em]">Antonym</span>
            <span
              className={cn(
                "text-[10px] font-medium uppercase tracking-wider",
                antonym.valid ? "text-ink" : "text-terra"
              )}
            >
              {antonym.valid ? "valid" : "reconsider"}
            </span>
          </div>
          <p className="text-xs text-ink-light leading-relaxed italic pl-4 border-l border-rule-light">
            {antonym.nuance}
          </p>
        </div>
      )}
    </div>
  );
}
