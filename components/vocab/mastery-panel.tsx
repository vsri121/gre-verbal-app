"use client";

import type { MasteryScores, WordAttempt } from "@/lib/vocab/types";

const dimensions: { key: keyof MasteryScores; label: string }[] = [
  { key: "lexicalDepth", label: "Lexical Depth" },
  { key: "toneRecognition", label: "Tone Recognition" },
  { key: "semanticPrecision", label: "Semantic Precision" },
  { key: "recallStrength", label: "Recall Strength" },
];

function MasteryBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] text-ink-faint uppercase tracking-[0.1em] w-32 shrink-0 text-right">
        {label}
      </span>
      <div className="flex-1 h-[3px] bg-rule-light rounded-full overflow-hidden">
        <div
          className="h-full bg-ink/70 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-[10px] text-ink-light tabular-nums w-8 text-right">
        {value}
      </span>
    </div>
  );
}

export function MasteryPanel({
  mastery,
  attempts,
}: {
  mastery: MasteryScores | null;
  attempts: WordAttempt[];
}) {
  if (!mastery && attempts.length === 0) return null;

  return (
    <div className="mt-10">
      <div className="editorial-rule mb-5" />
      <h3 className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.15em] mb-4">
        Semantic Depth
      </h3>

      {/* Mastery bars */}
      {mastery && (
        <div className="space-y-2.5 mb-6">
          {dimensions.map((d) => (
            <MasteryBar key={d.key} label={d.label} value={mastery[d.key]} />
          ))}
        </div>
      )}

      {/* Attempt history */}
      {attempts.length > 0 && (
        <div>
          <h4 className="text-[10px] text-ink-faint uppercase tracking-[0.12em] mb-2">
            History · {attempts.length} {attempts.length === 1 ? "attempt" : "attempts"}
          </h4>
          <div className="space-y-1.5">
            {attempts.slice(0, 5).map((a, i) => {
              const score = a.evaluation.sentence?.score;
              const date = new Date(a.timestamp).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });
              const time = new Date(a.timestamp).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              });
              return (
                <div
                  key={i}
                  className="flex items-baseline gap-3 text-xs text-ink-faint"
                >
                  <span className="tabular-nums w-16">{date}, {time}</span>
                  {score != null && (
                    <span className="font-medium text-ink">{score}/10</span>
                  )}
                  {a.evaluation.synonym && (
                    <span className={a.evaluation.synonym.valid ? "text-ink-light" : "text-terra"}>
                      syn {a.evaluation.synonym.valid ? "✓" : "✗"}
                    </span>
                  )}
                  {a.evaluation.antonym && (
                    <span className={a.evaluation.antonym.valid ? "text-ink-light" : "text-terra"}>
                      ant {a.evaluation.antonym.valid ? "✓" : "✗"}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
