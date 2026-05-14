"use client";

import type { VocabWord } from "@/lib/vocab/types";
import { cn } from "@/lib/utils";

const difficultyLabel: Record<VocabWord["lexicalDifficulty"], string> = {
  foundational: "Foundational",
  demanding: "Demanding",
  exceptional: "Exceptional",
};

export function WordDisplay({ word }: { word: VocabWord }) {
  return (
    <header className="mb-10 md:mb-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-4xl md:text-[2.85rem] font-light text-ink tracking-tight leading-[1.05]">
            {word.word}
          </h2>
          <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1 mt-3">
            <span className="text-sm text-ink-faint font-light tracking-wide">{word.pronunciation}</span>
            <span className="text-[10px] text-ink-faint uppercase tracking-[0.2em]">{word.partOfSpeech}</span>
          </div>
        </div>
        <div className="text-right space-y-1 shrink-0">
          <p className="text-[10px] text-terra uppercase tracking-[0.18em] leading-snug max-w-[14rem]">
            {word.toneClassification}
          </p>
          <p
            className={cn(
              "text-[9px] uppercase tracking-[0.2em] text-ink-faint",
              word.lexicalDifficulty === "exceptional" && "text-ink-light"
            )}
          >
            {difficultyLabel[word.lexicalDifficulty]}
          </p>
        </div>
      </div>

      <p className="text-[10px] text-ink-faint uppercase tracking-[0.16em] mt-6 mb-2">Concise gloss</p>
      <p className="font-serif text-lg md:text-xl text-ink leading-snug font-light max-w-2xl">{word.conciseDefinition}</p>

      <p className="text-sm text-ink-light leading-relaxed mt-4 max-w-2xl">{word.definition}</p>

      {word.usageContexts.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-x-2 gap-y-2">
          {word.usageContexts.map((ctx) => (
            <span
              key={ctx}
              className="text-[10px] px-2 py-1 rounded-sm border border-rule-light text-ink-faint uppercase tracking-wider bg-paper/80"
            >
              {ctx}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}
