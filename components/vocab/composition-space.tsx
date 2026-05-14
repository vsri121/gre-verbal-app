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
      <h3 className="font-serif text-xl font-light text-ink mb-1">Composition</h3>
      <p className="text-xs text-ink-faint mb-6 leading-relaxed max-w-prose">
        Compose a sentence, then name one synonym and one antonym from the clusters you have studied. The reader
        responds as an editor would: register, proportion, and fit — not a scoreboard.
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
          placeholder={`Write a sentence using "${word.word}"…`}
          rows={3}
          className="w-full bg-transparent border-0 border-b border-rule text-sm text-ink placeholder:text-ink-faint/40 focus:outline-none focus:border-ink transition-colors resize-none leading-relaxed py-2 font-light"
        />
      </div>

      {/* Synonym & Antonym — side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
        <div>
          <label
            htmlFor="user-synonym"
            className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.12em] block mb-2"
          >
            One Synonym
          </label>
          <input
            id="user-synonym"
            type="text"
            value={synonym}
            onChange={(e) => onSynonymChange(e.target.value)}
            placeholder="A word close in meaning"
            className="w-full bg-transparent border-0 border-b border-rule text-sm text-ink placeholder:text-ink-faint/40 focus:outline-none focus:border-ink transition-colors py-2 font-light"
          />
        </div>
        <div>
          <label
            htmlFor="user-antonym"
            className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.12em] block mb-2"
          >
            One Antonym
          </label>
          <input
            id="user-antonym"
            type="text"
            value={antonym}
            onChange={(e) => onAntonymChange(e.target.value)}
            placeholder="A word opposite in meaning"
            className="w-full bg-transparent border-0 border-b border-rule text-sm text-ink placeholder:text-ink-faint/40 focus:outline-none focus:border-ink transition-colors py-2 font-light"
          />
        </div>
      </div>

      {/* Evaluate button */}
      <button
        onClick={onEvaluate}
        disabled={isEvaluating || !hasInput}
        className={cn(
          "text-[11px] uppercase tracking-[0.15em] font-medium py-2.5 px-5 rounded-sm transition-all duration-200",
          isEvaluating || !hasInput
            ? "text-ink-faint/30 cursor-not-allowed"
            : "text-ink bg-paper-warm hover:bg-terra-light border border-rule hover:border-terra/30"
        )}
      >
        {isEvaluating ? "Reading…" : "Evaluate"}
      </button>
    </section>
  );
}
