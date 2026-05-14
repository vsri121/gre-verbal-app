"use client";

import { useState } from "react";
import type { VocabWord, ContrastEdge } from "@/lib/vocab/types";
import { cn } from "@/lib/utils";

function EdgeCard({
  edge,
  headword,
  active,
  onEnter,
}: {
  edge: ContrastEdge;
  headword: string;
  active: boolean;
  onEnter: () => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      className={cn(
        "w-full text-left border border-transparent rounded-sm px-3 py-2.5 transition-all duration-300",
        active ? "bg-paper-warm border-rule shadow-[0_1px_0_var(--rule-light)]" : "hover:bg-paper-warm/60 hover:border-rule-light"
      )}
    >
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <span className="font-serif text-sm italic text-ink">{edge.target}</span>
        <span className="text-[9px] text-ink-faint uppercase tracking-wider">vs {headword}</span>
      </div>
      <p className="text-[11px] text-ink-light leading-relaxed">{edge.semanticOverlap}</p>
      {active && (
        <div className="mt-2 space-y-1.5 text-[11px] text-ink-faint leading-relaxed border-t border-rule-light/80 pt-2">
          <p>
            <span className="text-[9px] uppercase tracking-wider text-terra/80">Tone </span>
            {edge.tonalDistinction}
          </p>
          <p>
            <span className="text-[9px] uppercase tracking-wider text-terra/80">Context </span>
            {edge.contextualDifference}
          </p>
          <p>
            <span className="text-[9px] uppercase tracking-wider text-terra/80">Intensity </span>
            {edge.intensityDifference}
          </p>
        </div>
      )}
    </button>
  );
}

export function ContrastPanel({ word }: { word: VocabWord }) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (word.contrastEdges.length === 0) return null;

  return (
    <section className="mb-10">
      <div className="flex items-baseline gap-3 mb-3">
        <h3 className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.15em]">Contrast discipline</h3>
        <span className="text-[9px] text-ink-faint/70 uppercase tracking-widest">nuance, not synonymy</span>
      </div>
      <p className="text-xs text-ink-light leading-relaxed mb-4 max-w-prose">
        Words that share semantic ground with <span className="font-serif italic">{word.word}</span> but diverge in
        tone, scene, or moral temperature. Read slowly; discrimination is verbal intelligence.
      </p>
      <div className="space-y-1.5" onMouseLeave={() => setOpenId(null)}>
        {word.contrastEdges.map((edge) => (
          <EdgeCard
            key={edge.target}
            edge={edge}
            headword={word.word}
            active={openId === edge.target}
            onEnter={() => setOpenId(edge.target)}
          />
        ))}
      </div>
    </section>
  );
}
