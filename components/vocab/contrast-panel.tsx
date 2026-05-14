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
        "w-full text-left border rounded-sm px-3 py-2.5 transition-[background-color,border-color,box-shadow] duration-[480ms] ease-out",
        active
          ? "bg-paper-warm border-rule/90 shadow-[0_1px_0_rgba(0,0,0,0.04)]"
          : "border-transparent hover:bg-paper-warm/55 hover:border-rule-light/90"
      )}
    >
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <span className="font-serif text-sm italic text-ink tracking-tight">{edge.target}</span>
        <span className="text-[9px] text-ink-faint/90 uppercase tracking-[0.14em]">beside {headword}</span>
      </div>
      <p className="text-[11px] text-ink-light leading-[1.55]">{edge.semanticOverlap}</p>
      {active && (
        <div className="mt-2.5 space-y-1.5 text-[11px] text-ink-faint leading-[1.55] border-t border-rule-light/70 pt-2.5 transition-opacity duration-[400ms] ease-out">
          <p>
            <span className="text-[9px] uppercase tracking-[0.12em] text-terra/75">Tonal thread </span>
            {edge.tonalDistinction}
          </p>
          <p>
            <span className="text-[9px] uppercase tracking-[0.12em] text-terra/75">Scene </span>
            {edge.contextualDifference}
          </p>
          <p>
            <span className="text-[9px] uppercase tracking-[0.12em] text-terra/75">Force </span>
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
        <h3 className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.15em]">Fine distinctions</h3>
        <span className="text-[9px] text-ink-faint/65 uppercase tracking-[0.14em]">same weather, different barometer</span>
      </div>
      <p className="text-xs text-ink-light leading-[1.55] mb-4 max-w-prose">
        Kin words that brush shoulders with <span className="font-serif italic text-ink">{word.word}</span> yet refuse
        to collapse into it — tone, setting, and moral pressure diverge. Linger here; the life of the passage is in the
        gap.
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
