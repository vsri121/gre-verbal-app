"use client";

import type { VocabWord } from "@/lib/vocab/types";
import { cn } from "@/lib/utils";

interface CompositionSpaceProps {
  word: VocabWord;
  sentence: string;
  synonym: string;
  antonym: string;
  onSentenceChange: (v: string) => void;
  onSynonymChange: (v: string) => void;
  onAntonymChange: (v: string) => void;
  onEvaluate: () => void;
  isEvaluating: boolean;
}

export function CompositionSpace({
  word,
  sentence,
  synonym,
  antonym,
  onSentenceChange,
  onSynonymChange,
  onAntonymChange,
  onEvaluate,
  isEvaluating,
}: CompositionSpaceProps) {
  const hasInput = sentence.trim() || synonym.trim() || antonym.trim();

  return (
    <section>
      <h3 className="font-serif text-xl font-light text-ink mb-1.5 tracking-tight">Composition</h3>
      <p className="text-xs text-ink-faint mb-7 leading-[1.55] max-w-prose">
        A line, a near word, a counterweight — enough for a careful reader. What returns is register, proportion, and
        fit: the sort of note one leaves in the margin, not a verdict from a machine.
      </p>

      {/* Sentence */}
      <div className="mb-7">
        <label
          htmlFor="user-sentence"
          className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.12em] block mb-2"
        >
          Sentence
        </label>
        <textarea
          id="user-sentence"
          value={sentence}
          onChange={(e) => onSentenceChange(e.target.value)}
          placeholder={`Let “${word.word}” carry part of the sense…`}
          rows={3}
          className="w-full bg-transparent border-0 border-b border-rule text-sm text-ink placeholder:text-ink-faint/35 focus:outline-none focus:border-ink/70 transition-[border-color] duration-[420ms] ease-out resize-none leading-relaxed py-2 font-light"
        />
      </div>

      {/* Synonym & Antonym — side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
        <div>
          <label
            htmlFor="user-synonym"
            className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.12em] block mb-2"
          >
            One near word
          </label>
          <input
            id="user-synonym"
            type="text"
            value={synonym}
            onChange={(e) => onSynonymChange(e.target.value)}
            placeholder="Closest ally in meaning"
            className="w-full bg-transparent border-0 border-b border-rule text-sm text-ink placeholder:text-ink-faint/35 focus:outline-none focus:border-ink/70 transition-[border-color] duration-[420ms] ease-out py-2 font-light"
          />
        </div>
        <div>
          <label
            htmlFor="user-antonym"
            className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.12em] block mb-2"
          >
            One counter word
          </label>
          <input
            id="user-antonym"
            type="text"
            value={antonym}
            onChange={(e) => onAntonymChange(e.target.value)}
            placeholder="True opposition in tone or sense"
            className="w-full bg-transparent border-0 border-b border-rule text-sm text-ink placeholder:text-ink-faint/35 focus:outline-none focus:border-ink/70 transition-[border-color] duration-[420ms] ease-out py-2 font-light"
          />
        </div>
      </div>

      {/* Reading request */}
      <button
        onClick={onEvaluate}
        disabled={isEvaluating || !hasInput}
        className={cn(
          "text-[11px] uppercase tracking-[0.14em] font-medium py-2.5 px-5 rounded-sm transition-[color,background-color,border-color,opacity] duration-[420ms] ease-out",
          isEvaluating || !hasInput
            ? "text-ink-faint/30 cursor-not-allowed"
            : "text-ink bg-paper-warm hover:bg-terra-light/90 border border-rule hover:border-terra/25"
        )}
      >
        {isEvaluating ? "Reading…" : "Ask for a reading"}
      </button>
    </section>
  );
}
