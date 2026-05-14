"use client";

import type { AIEvaluation } from "@/lib/vocab/types";
import { cn } from "@/lib/utils";

const confidenceLabel = {
  low: "tentative reading",
  moderate: "steady read",
  high: "firm read",
};

export function AIAnnotation({ evaluation }: { evaluation: AIEvaluation | null }) {
  if (!evaluation) return null;

  const { sentence, synonym, antonym, provider } = evaluation;
  const hasContent = sentence || synonym || antonym;
  if (!hasContent) return null;

  return (
    <div className="mt-10 animate-editorial-in">
      <div className="editorial-rule mb-6" />

      <div className="flex items-baseline gap-2 mb-5">
        <span className="text-[10px] font-medium text-terra uppercase tracking-[0.16em]">Marginalia</span>
        <span className="text-[9px] text-ink-faint/45 uppercase tracking-[0.12em]">
          {provider} reading
        </span>
      </div>

      {sentence && (
        <div className="mb-7">
          <div className="flex items-baseline gap-3 mb-2.5">
            <span className="font-serif text-2xl font-light text-ink tabular-nums tracking-tight">
              {sentence.score}
              <span className="text-sm text-ink-faint font-normal">/10</span>
            </span>
            <span className="text-[10px] text-ink-faint/80 italic">{confidenceLabel[sentence.confidence]}</span>
          </div>

          <div className="pl-4 border-l-[2.5px] border-terra/16 space-y-2.5 max-w-prose">
            <p className="text-sm text-ink-light leading-[1.6]">{sentence.feedback}</p>

            {sentence.suggestions.length > 0 && (
              <div className="space-y-1.5 mt-1">
                {sentence.suggestions.map((s, i) => (
                  <p key={i} className="text-xs text-ink-faint/90 leading-[1.55] pl-2 border-l border-rule-light/80">
                    {s}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {synonym && (
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] text-ink-faint uppercase tracking-[0.12em]">Near word</span>
            <span
              className={cn(
                "text-[10px] font-medium uppercase tracking-[0.1em]",
                synonym.valid ? "text-ink/80" : "text-terra"
              )}
            >
              {synonym.valid ? "holds" : "rethink"}
            </span>
          </div>
          <p className="text-xs text-ink-light leading-[1.55] italic pl-4 border-l border-rule-light/90">
            {synonym.nuance}
          </p>
        </div>
      )}

      {antonym && (
        <div className="mb-2">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] text-ink-faint uppercase tracking-[0.12em]">Counter word</span>
            <span
              className={cn(
                "text-[10px] font-medium uppercase tracking-[0.1em]",
                antonym.valid ? "text-ink/80" : "text-terra"
              )}
            >
              {antonym.valid ? "holds" : "rethink"}
            </span>
          </div>
          <p className="text-xs text-ink-light leading-[1.55] italic pl-4 border-l border-rule-light/90">
            {antonym.nuance}
          </p>
        </div>
      )}
    </div>
  );
}
