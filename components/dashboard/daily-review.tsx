"use client";

import { useState } from "react";
import { getDashboardData, markWordReviewed, type ReviewWord } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const difficultyLabel = {
  beginner: "I",
  intermediate: "II",
  advanced: "III",
};

function WordEntry({ word, index, onMark }: { word: ReviewWord; index: number; onMark: (id: string) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={cn(
        "animate-editorial-in",
        word.reviewed && "opacity-50"
      )}
      style={{ animationDelay: `${0.2 + index * 0.08}s` }}
    >
      <div className="editorial-rule" />
      <div className="py-4">
        {/* Word header */}
        <div className="flex items-baseline justify-between gap-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-left group flex-1"
          >
            <span className="font-serif text-lg font-medium text-ink group-hover:text-terra transition-colors">
              {word.word}
            </span>
            <span className="text-xs text-ink-faint ml-2 italic">{word.partOfSpeech}</span>
          </button>
          <span className="text-[10px] font-medium text-ink-faint uppercase tracking-widest shrink-0">
            {difficultyLabel[word.difficulty]}
          </span>
        </div>

        {/* Definition */}
        <p className="text-sm text-ink-light mt-1 leading-relaxed">{word.definition}</p>

        {/* Expanded content */}
        {expanded && (
          <div className="mt-3 space-y-2 animate-editorial-in">
            {word.etymology && (
              <p className="text-xs text-ink-faint italic">
                ↳ {word.etymology}
              </p>
            )}
            <p className="text-sm text-ink-light pl-3 border-l-2 border-rule italic leading-relaxed">
              &ldquo;{word.example}&rdquo;
            </p>
            {!word.reviewed && (
              <button
                onClick={() => onMark(word.id)}
                className="text-[11px] text-terra hover:text-ink uppercase tracking-widest transition-colors mt-1"
              >
                Mark as reviewed ✓
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function DailyReview() {
  const [data, setData] = useState(getDashboardData);

  const handleMark = (id: string) => {
    const updated = markWordReviewed(id);
    setData(updated);
  };

  const unreviewedCount = data.reviewWords.filter((w) => !w.reviewed).length;

  return (
    <section className="animate-editorial-in" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="font-serif text-xl font-medium text-ink">Today&apos;s Words</h2>
        <span className="text-[10px] text-ink-faint uppercase tracking-wider">
          {unreviewedCount} remaining
        </span>
      </div>
      <p className="text-xs text-ink-faint mb-2 italic">
        Click a word to reveal its etymology and usage.
      </p>

      <div>
        {data.reviewWords.map((word, i) => (
          <WordEntry key={word.id} word={word} index={i} onMark={handleMark} />
        ))}
        <div className="editorial-rule" />
      </div>
    </section>
  );
}
