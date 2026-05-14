"use client";

import { useState } from "react";
import type { VocabWord } from "@/lib/vocab/types";

export function EtymologyPanel({ word }: { word: VocabWord }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="mb-8">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-baseline gap-2 group w-full text-left"
      >
        <h3 className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.15em]">
          Etymology
        </h3>
        <span className="text-[10px] text-ink-faint/50 group-hover:text-ink-faint transition-colors">
          {expanded ? "collapse" : "expand"}
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-500 ease-out"
        style={{ maxHeight: expanded ? "400px" : "0px", opacity: expanded ? 1 : 0 }}
      >
        <p className="text-sm text-ink-light leading-relaxed italic mt-3">
          {word.etymology}
        </p>

        {/* Root breakdown */}
        <div className="mt-4">
          <h4 className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.15em] mb-2.5">
            Root breakdown
          </h4>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {word.roots.map((r, i) => (
              <div key={i} className="flex items-baseline gap-1">
                <span className="font-serif text-base font-medium text-ink">{r.root}</span>
                <span className="text-xs text-ink-light">{r.meaning}</span>
                <span className="text-[9px] text-ink-faint/50 uppercase tracking-wider">{r.origin}</span>
                {i < word.roots.length - 1 && (
                  <span className="text-ink-faint/20 ml-2">+</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
