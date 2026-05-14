"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { saveCalibrationProfile, type CalibrationProfile, type ProfileLevel } from "@/lib/vocab";
import { cn } from "@/lib/utils";

// ===== Calibration Data =====

interface ContextQuestion {
  sentence: string;
  blank: string;
  options: { word: string; correct: boolean }[];
}

interface ToneQuestion {
  word: string;
  sentences: { text: string; tone: string; correct: boolean }[];
  targetTone: string;
}

const contextQuestions: ContextQuestion[] = [
  {
    sentence: "The diplomat's _____ response avoided any concrete commitment, leaving both sides uncertain.",
    blank: "_____",
    options: [
      { word: "equivocal", correct: true },
      { word: "eloquent", correct: false },
      { word: "emphatic", correct: false },
    ],
  },
  {
    sentence: "Months of overwork had _____ her once-vibrant enthusiasm, leaving her listless and withdrawn.",
    blank: "_____",
    options: [
      { word: "invigorated", correct: false },
      { word: "enervated", correct: true },
      { word: "enumerated", correct: false },
    ],
  },
  {
    sentence: "A _____ critic, she detected subtleties in the text that others had entirely overlooked.",
    blank: "_____",
    options: [
      { word: "loquacious", correct: false },
      { word: "perfunctory", correct: false },
      { word: "perspicacious", correct: true },
    ],
  },
];

const toneQuestions: ToneQuestion[] = [
  {
    word: "sanguine",
    targetTone: "literary",
    sentences: [
      { text: "She remained sanguine about the expedition's chances, even as provisions dwindled.", tone: "literary", correct: true },
      { text: "I'm pretty sanguine we'll crush it at the meeting tomorrow lol.", tone: "casual", correct: false },
    ],
  },
  {
    word: "loquacious",
    targetTone: "formal",
    sentences: [
      { text: "The loquacious professor was beloved for his tangential but illuminating asides.", tone: "formal", correct: true },
      { text: "Bro is so loquacious, he literally never shuts up.", tone: "casual", correct: false },
    ],
  },
];

const synonymQuestion = {
  word: "Equivocate",
  definition: "To use ambiguous language to conceal the truth or avoid commitment.",
  expectedSynonyms: ["prevaricate", "hedge", "tergiversate", "evade", "dodge"],
};

const sentenceWord = {
  word: "Enervate",
  definition: "To cause someone to feel drained of energy or vitality.",
};

// ===== Steps =====

type Step = "intro" | "context" | "sentence" | "tone" | "synonym" | "result";

export default function CalibrationPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("intro");

  // Context answers
  const [contextAnswers, setContextAnswers] = useState<(boolean | null)[]>([null, null, null]);
  const [contextCurrent, setContextCurrent] = useState(0);

  // Sentence
  const [userSentence, setUserSentence] = useState("");

  // Tone answers
  const [toneAnswers, setToneAnswers] = useState<(boolean | null)[]>([null, null]);
  const [toneCurrent, setToneCurrent] = useState(0);

  // Synonym
  const [userSynonym, setUserSynonym] = useState("");

  // Result
  const [profile, setProfile] = useState<CalibrationProfile | null>(null);

  // Context handler
  const handleContextAnswer = useCallback((correct: boolean) => {
    const newAnswers = [...contextAnswers];
    newAnswers[contextCurrent] = correct;
    setContextAnswers(newAnswers);

    if (contextCurrent < contextQuestions.length - 1) {
      setTimeout(() => setContextCurrent((c) => c + 1), 400);
    } else {
      setTimeout(() => setStep("sentence"), 600);
    }
  }, [contextAnswers, contextCurrent]);

  // Tone handler
  const handleToneAnswer = useCallback((correct: boolean) => {
    const newAnswers = [...toneAnswers];
    newAnswers[toneCurrent] = correct;
    setToneAnswers(newAnswers);

    if (toneCurrent < toneQuestions.length - 1) {
      setTimeout(() => setToneCurrent((c) => c + 1), 400);
    } else {
      setTimeout(() => setStep("synonym"), 600);
    }
  }, [toneAnswers, toneCurrent]);

  // Compute profile
  const computeProfile = useCallback((): CalibrationProfile => {
    const toLevel = (score: number, max: number): ProfileLevel => {
      const ratio = score / max;
      if (ratio >= 0.7) return "strong";
      if (ratio >= 0.4) return "moderate";
      return "developing";
    };

    // Contextual intuition: context questions
    const contextScore = contextAnswers.filter((a) => a === true).length;

    // Sentence construction: basic quality check
    const sentenceScore = userSentence.trim().length > 30 &&
      userSentence.toLowerCase().includes(sentenceWord.word.toLowerCase()) ? 2 :
      userSentence.trim().length > 10 ? 1 : 0;

    // Tone recognition: tone questions
    const toneScore = toneAnswers.filter((a) => a === true).length;

    // Synonym precision: check against expected
    const synLower = userSynonym.toLowerCase().trim();
    const synScore = synonymQuestion.expectedSynonyms.some(
      (s) => s.includes(synLower) || synLower.includes(s)
    ) ? 1 : 0;

    return {
      contextualIntuition: toLevel(contextScore, 3),
      lexicalBreadth: toLevel(contextScore + synScore, 4),
      toneRecognition: toLevel(toneScore, 2),
      sentenceConstruction: toLevel(sentenceScore, 2),
      completedAt: new Date().toISOString(),
    };
  }, [contextAnswers, toneAnswers, userSentence, userSynonym]);

  // Finish
  const handleFinish = useCallback(() => {
    const p = computeProfile();
    setProfile(p);
    saveCalibrationProfile(p);
    setStep("result");
  }, [computeProfile]);

  const levelLabel: Record<ProfileLevel, string> = {
    strong: "Strong",
    moderate: "Moderate",
    developing: "Developing",
  };

  return (
    <div className="max-w-2xl mx-auto px-5 md:px-8 py-12 md:py-16">
      {/* Intro */}
      {step === "intro" && (
        <div className="animate-editorial-in">
          <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em] mb-3">Calibration</p>
          <h1 className="font-serif text-3xl md:text-4xl font-light text-ink leading-tight mb-4">
            Verbal Profile Assessment
          </h1>
          <div className="editorial-rule-heavy w-full mb-6" />
          <p className="text-sm text-ink-light leading-relaxed max-w-md mb-4">
            A brief, conversational assessment to understand your verbal strengths. This shapes how the
            system adapts vocabulary difficulty, review recommendations, and coaching tone.
          </p>
          <p className="text-xs text-ink-faint italic mb-8">
            Four short exercises. No timer. No pressure. ~3 minutes.
          </p>
          <button
            onClick={() => setStep("context")}
            className="text-[11px] uppercase tracking-[0.15em] font-medium py-2.5 px-6 rounded-sm text-ink bg-paper-warm hover:bg-terra-light border border-rule hover:border-terra/30 transition-all"
          >
            Begin
          </button>
        </div>
      )}

      {/* Step 1: Context */}
      {step === "context" && (
        <div className="animate-editorial-in" key={`ctx-${contextCurrent}`}>
          <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em] mb-1">Step 1 of 4</p>
          <h2 className="font-serif text-xl font-medium text-ink mb-1">Contextual Understanding</h2>
          <p className="text-xs text-ink-faint mb-6">Select the word that best fits the sentence.</p>

          <p className="text-base text-ink leading-relaxed mb-6 font-serif italic">
            &ldquo;{contextQuestions[contextCurrent].sentence}&rdquo;
          </p>

          <div className="space-y-2">
            {contextQuestions[contextCurrent].options.map((opt) => (
              <button
                key={opt.word}
                onClick={() => handleContextAnswer(opt.correct)}
                disabled={contextAnswers[contextCurrent] !== null}
                className={cn(
                  "block w-full text-left px-4 py-3 text-sm rounded-sm border transition-all",
                  contextAnswers[contextCurrent] === null
                    ? "border-rule hover:border-ink hover:bg-paper-warm text-ink-light"
                    : opt.correct
                      ? "border-ink bg-paper-warm text-ink"
                      : "border-rule-light text-ink-faint"
                )}
              >
                {opt.word}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Sentence */}
      {step === "sentence" && (
        <div className="animate-editorial-in">
          <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em] mb-1">Step 2 of 4</p>
          <h2 className="font-serif text-xl font-medium text-ink mb-1">Sentence Construction</h2>
          <p className="text-xs text-ink-faint mb-6">
            Write a sentence using the word below. Aim for natural, contextual usage.
          </p>

          <div className="mb-6">
            <p className="font-serif text-2xl font-light text-ink">{sentenceWord.word}</p>
            <p className="text-sm text-ink-light mt-1">{sentenceWord.definition}</p>
          </div>

          <textarea
            value={userSentence}
            onChange={(e) => setUserSentence(e.target.value)}
            placeholder="Your sentence…"
            rows={3}
            className="w-full bg-transparent border-0 border-b border-rule text-sm text-ink placeholder:text-ink-faint/40 focus:outline-none focus:border-ink transition-colors resize-none leading-relaxed py-2 font-light mb-6"
          />

          <button
            onClick={() => setStep("tone")}
            disabled={!userSentence.trim()}
            className={cn(
              "text-[11px] uppercase tracking-[0.15em] font-medium py-2.5 px-6 rounded-sm transition-all",
              !userSentence.trim()
                ? "text-ink-faint/30 cursor-not-allowed"
                : "text-ink bg-paper-warm hover:bg-terra-light border border-rule hover:border-terra/30"
            )}
          >
            Continue
          </button>
        </div>
      )}

      {/* Step 3: Tone */}
      {step === "tone" && (
        <div className="animate-editorial-in" key={`tone-${toneCurrent}`}>
          <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em] mb-1">Step 3 of 4</p>
          <h2 className="font-serif text-xl font-medium text-ink mb-1">Tone Recognition</h2>
          <p className="text-xs text-ink-faint mb-6">
            Which sentence uses <span className="font-medium">&ldquo;{toneQuestions[toneCurrent].word}&rdquo;</span> in
            a <span className="italic">{toneQuestions[toneCurrent].targetTone}</span> tone?
          </p>

          <div className="space-y-3">
            {toneQuestions[toneCurrent].sentences.map((s, i) => (
              <button
                key={i}
                onClick={() => handleToneAnswer(s.correct)}
                disabled={toneAnswers[toneCurrent] !== null}
                className={cn(
                  "block w-full text-left px-4 py-3 text-sm rounded-sm border transition-all leading-relaxed",
                  toneAnswers[toneCurrent] === null
                    ? "border-rule hover:border-ink hover:bg-paper-warm text-ink-light italic"
                    : s.correct
                      ? "border-ink bg-paper-warm text-ink italic"
                      : "border-rule-light text-ink-faint italic"
                )}
              >
                &ldquo;{s.text}&rdquo;
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 4: Synonym */}
      {step === "synonym" && (
        <div className="animate-editorial-in">
          <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em] mb-1">Step 4 of 4</p>
          <h2 className="font-serif text-xl font-medium text-ink mb-1">Synonym Precision</h2>
          <p className="text-xs text-ink-faint mb-6">
            Provide a synonym for the word below.
          </p>

          <div className="mb-6">
            <p className="font-serif text-2xl font-light text-ink">{synonymQuestion.word}</p>
            <p className="text-sm text-ink-light mt-1">{synonymQuestion.definition}</p>
          </div>

          <input
            type="text"
            value={userSynonym}
            onChange={(e) => setUserSynonym(e.target.value)}
            placeholder="One synonym…"
            className="w-full bg-transparent border-0 border-b border-rule text-sm text-ink placeholder:text-ink-faint/40 focus:outline-none focus:border-ink transition-colors py-2 font-light mb-6"
          />

          <button
            onClick={handleFinish}
            disabled={!userSynonym.trim()}
            className={cn(
              "text-[11px] uppercase tracking-[0.15em] font-medium py-2.5 px-6 rounded-sm transition-all",
              !userSynonym.trim()
                ? "text-ink-faint/30 cursor-not-allowed"
                : "text-ink bg-paper-warm hover:bg-terra-light border border-rule hover:border-terra/30"
            )}
          >
            Complete Assessment
          </button>
        </div>
      )}

      {/* Result */}
      {step === "result" && profile && (
        <div className="animate-editorial-in">
          <p className="text-[10px] text-ink-faint uppercase tracking-[0.2em] mb-3">Assessment Complete</p>
          <h1 className="font-serif text-3xl font-light text-ink mb-2">Your Verbal Profile</h1>
          <div className="editorial-rule-heavy w-full mb-8" />

          <div className="space-y-4 mb-10">
            {([
              ["Contextual Intuition", profile.contextualIntuition],
              ["Lexical Breadth", profile.lexicalBreadth],
              ["Tone Recognition", profile.toneRecognition],
              ["Sentence Construction", profile.sentenceConstruction],
            ] as [string, ProfileLevel][]).map(([label, level]) => (
              <div key={label} className="flex items-baseline justify-between py-2 border-b border-rule-light">
                <span className="text-sm text-ink-light">{label}</span>
                <span className={cn(
                  "text-sm font-medium",
                  level === "strong" ? "text-ink" : level === "moderate" ? "text-ink-light" : "text-terra"
                )}>
                  {levelLabel[level]}
                </span>
              </div>
            ))}
          </div>

          <p className="text-sm text-ink-light leading-relaxed italic mb-8 max-w-md">
            {profile.contextualIntuition === "strong"
              ? "You demonstrate strong contextual intuition. The system will introduce more nuanced vocabulary."
              : profile.contextualIntuition === "moderate"
                ? "Your contextual understanding is solid. Practice with more complex sentence contexts will strengthen it."
                : "Building contextual intuition is your opportunity area. The system will start with more guided examples."
            }
          </p>

          <button
            onClick={() => router.push("/dashboard/vocabulary")}
            className="text-[11px] uppercase tracking-[0.15em] font-medium py-2.5 px-6 rounded-sm text-ink bg-paper-warm hover:bg-terra-light border border-rule hover:border-terra/30 transition-all"
          >
            Begin Learning →
          </button>
        </div>
      )}
    </div>
  );
}
