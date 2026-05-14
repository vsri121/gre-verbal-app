"use client";

import { useState, useEffect, useCallback } from "react";
import {
  vocabularyWords,
  evaluate,
  computeMastery,
  getWordAttempts,
  saveAttempt,
  getWordMastery,
  saveWordMastery,
  type VocabWord,
  type AIEvaluation,
  type MasteryScores,
  type WordAttempt,
} from "@/lib/vocab";
import { cn } from "@/lib/utils";

import { WordDisplay } from "@/components/vocab/word-display";
import { EtymologyPanel } from "@/components/vocab/etymology-panel";
import { SemanticMap } from "@/components/vocab/semantic-map";
import { ContrastPanel } from "@/components/vocab/contrast-panel";
import { CompositionSpace } from "@/components/vocab/composition-space";
import { AIAnnotation } from "@/components/vocab/ai-annotation";
import { MasteryPanel } from "@/components/vocab/mastery-panel";

function WordIndex({
  words,
  activeId,
  onSelect,
  attemptedIds,
}: {
  words: VocabWord[];
  activeId: string;
  onSelect: (id: string) => void;
  attemptedIds: Set<string>;
}) {
  return (
    <nav
      className="md:sticky md:top-24 self-start space-y-0 border border-rule-light/90 rounded-sm bg-paper/50 max-h-[min(70vh,32rem)] overflow-y-auto"
      aria-label="Lemma index"
    >
      <p className="text-[9px] uppercase tracking-[0.2em] text-ink-faint px-3 py-2 border-b border-rule-light/80 bg-paper-warm/40">
        Lemmas
      </p>
      <ul className="py-1">
        {words.map((w) => (
          <li key={w.id}>
            <button
              type="button"
              onClick={() => onSelect(w.id)}
              className={cn(
                "w-full text-left px-3 py-2 text-[13px] transition-[color,background-color,border-color] duration-[380ms] ease-out border-l-2",
                activeId === w.id
                  ? "border-ink text-ink bg-paper-warm font-medium"
                  : "border-transparent text-ink-light hover:text-ink hover:bg-paper-warm/50"
              )}
            >
              <span className="font-serif italic">{w.word}</span>
              {attemptedIds.has(w.id) && (
                <span className="inline-block w-1 h-1 bg-terra rounded-full ml-2 align-middle opacity-80" aria-hidden />
              )}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function VocabularyPage() {
  const [activeWordId, setActiveWordId] = useState(vocabularyWords[0].id);
  const [sentence, setSentence] = useState("");
  const [synonym, setSynonym] = useState("");
  const [antonym, setAntonym] = useState("");
  const [evaluation, setEvaluation] = useState<AIEvaluation | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [attempts, setAttempts] = useState<WordAttempt[]>([]);
  const [mastery, setMastery] = useState<MasteryScores | null>(null);
  const [attemptedIds, setAttemptedIds] = useState<Set<string>>(new Set());

  const activeWord = vocabularyWords.find((w) => w.id === activeWordId)!;

  const loadWordState = useCallback((wordId: string) => {
    const wordAttempts = getWordAttempts(wordId);
    setAttempts(wordAttempts);
    setMastery(getWordMastery(wordId));
    if (wordAttempts.length > 0) {
      const last = wordAttempts[0];
      setSentence(last.sentence);
      setSynonym(last.synonym);
      setAntonym(last.antonym);
      setEvaluation(last.evaluation);
    } else {
      setSentence("");
      setSynonym("");
      setAntonym("");
      setEvaluation(null);
    }
  }, []);

  useEffect(() => {
    loadWordState(activeWordId);
    const ids = new Set<string>();
    vocabularyWords.forEach((w) => {
      if (getWordAttempts(w.id).length > 0) ids.add(w.id);
    });
    setAttemptedIds(ids);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadWordState(activeWordId);
  }, [activeWordId, loadWordState]);

  const handleEvaluate = useCallback(async () => {
    if (!sentence.trim() && !synonym.trim() && !antonym.trim()) return;

    setIsEvaluating(true);
    try {
      const result = await evaluate({
        word: activeWord,
        userSentence: sentence,
        userSynonym: synonym,
        userAntonym: antonym,
      });

      setEvaluation(result);

      const attempt: WordAttempt = {
        wordId: activeWordId,
        sentence,
        synonym,
        antonym,
        evaluation: result,
        timestamp: new Date().toISOString(),
      };
      saveAttempt(attempt);

      const allAttempts = getWordAttempts(activeWordId);
      const newMastery = computeMastery(allAttempts);
      saveWordMastery(activeWordId, newMastery);
      setMastery(newMastery);
      setAttempts(allAttempts);
      setAttemptedIds((prev) => new Set([...prev, activeWordId]));
    } catch (error) {
      console.error("Evaluation failed:", error);
    } finally {
      setIsEvaluating(false);
    }
  }, [activeWord, activeWordId, sentence, synonym, antonym]);

  const handleNewAttempt = useCallback(() => {
    setSentence("");
    setSynonym("");
    setAntonym("");
    setEvaluation(null);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-10 md:py-14">
      <header className="mb-10 md:mb-12 animate-editorial-in">
        <p className="text-[10px] text-ink-faint uppercase tracking-[0.22em] mb-2">Language studio</p>
        <h1 className="font-serif text-2xl md:text-[2.1rem] font-light text-ink tracking-tight">Room for the word</h1>
        <p className="text-sm text-ink-faint mt-3 max-w-xl leading-[1.55]">
          Entries behave as small semantic objects — tone, etymology, contrasts, habit of use — so the eye learns
          relations, not lists.
        </p>
        <div className="editorial-rule-heavy w-full mt-6" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] gap-8 lg:gap-12">
        <WordIndex words={vocabularyWords} activeId={activeWordId} onSelect={setActiveWordId} attemptedIds={attemptedIds} />

        <article key={activeWordId} className="min-w-0 animate-editorial-in max-w-3xl">
          <WordDisplay word={activeWord} />

          <div className="editorial-rule mb-8 md:mb-10" />

          <EtymologyPanel word={activeWord} />

          <div className="editorial-rule mb-8 md:mb-10" />

          <SemanticMap word={activeWord} />

          <ContrastPanel word={activeWord} />

          <div className="editorial-rule mb-8 md:mb-10" />

          <section className="mb-10 md:mb-12">
            <h3 className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.15em] mb-3">In context</h3>
            <blockquote className="pl-5 border-l-[3px] border-ink/15">
              <p className="font-serif text-[1.05rem] md:text-lg text-ink leading-relaxed italic">
                &ldquo;{activeWord.exampleSentence}&rdquo;
              </p>
              <cite className="text-[11px] text-ink-faint mt-3 block not-italic tracking-wide">— {activeWord.exampleSource}</cite>
            </blockquote>
          </section>

          <div className="editorial-rule-heavy mb-10 md:mb-12" />

          <CompositionSpace
            word={activeWord}
            sentence={sentence}
            synonym={synonym}
            antonym={antonym}
            onSentenceChange={setSentence}
            onSynonymChange={setSynonym}
            onAntonymChange={setAntonym}
            onEvaluate={handleEvaluate}
            isEvaluating={isEvaluating}
          />

          {evaluation && (
            <button
              type="button"
              onClick={handleNewAttempt}
              className="mt-4 text-[10px] text-ink-faint hover:text-ink uppercase tracking-widest transition-colors"
            >
              New passage →
            </button>
          )}

          <AIAnnotation evaluation={evaluation} />

          <MasteryPanel mastery={mastery} attempts={attempts} />
        </article>
      </div>

      <footer className="mt-20 pt-8 border-t border-rule text-center">
        <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em]">
          {vocabularyWords.length} curated lemmas · progress saved locally
        </p>
      </footer>
    </div>
  );
}
