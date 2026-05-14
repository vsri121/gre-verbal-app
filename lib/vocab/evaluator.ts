import type {
  EvaluationProvider,
  EvaluationRequest,
  AIEvaluation,
  SentenceEvaluation,
  WordRelationEvaluation,
  VocabWord,
} from "./types";

const HYPERBOLE_MARKERS = [
  "literally",
  "totally",
  "completely destroyed",
  "the worst",
  "ever in history",
  "unbelievably",
  "absolutely everyone",
  "never in my life",
];

const UNDERSTATE_MARKERS = ["perhaps", "somewhat", "a little", "mildly", "fairly", "quite", "rather"];

const HARSH_JUDGMENT_WORDS = [
  "parsimonious",
  "mendacious",
  "venal",
  "depraved",
  "odious",
  "execrable",
  "abominable",
  "despicable",
];

const ELEVATED_MARKERS = [
  "henceforth",
  "notwithstanding",
  "herewith",
  "thereupon",
  "ipso facto",
  "wherefore",
  "hitherto",
];

const CASUAL_MARKERS = [
  "lol",
  "tbh",
  "kinda",
  "gonna",
  "wanna",
  "super ",
  "really cool",
  "awesome",
  "dude",
  "bro",
  "omg",
];

/** Join two editorial beats with a pause that reads aloud cleanly. */
function joinFeedback(parts: string[]): string {
  const cleaned = parts.map((p) => p.trim()).filter(Boolean);
  if (cleaned.length === 0) return "";
  if (cleaned.length === 1) return cleaned[0];
  if (cleaned.length === 2) {
    const [a, b] = cleaned;
    if (/[.!?]$/.test(a)) return `${a} ${b}`;
    return `${a} — ${b}`;
  }
  return `${cleaned[0]} — ${cleaned.slice(1).join(" ")}`;
}

/**
 * Local evaluation — client-side, zero latency.
 * Feedback aims for editorial precision: register, tone, nuance, proportion.
 */
export class LocalEvaluator implements EvaluationProvider {
  readonly name = "local" as const;

  async evaluate(request: EvaluationRequest): Promise<AIEvaluation> {
    const { word, userSentence, userSynonym, userAntonym } = request;

    return {
      sentence: userSentence.trim() ? this.evaluateSentence(word, userSentence) : null,
      synonym: userSynonym.trim() ? this.evaluateRelation(word, userSynonym.trim(), "synonym") : null,
      antonym: userAntonym.trim() ? this.evaluateRelation(word, userAntonym.trim(), "antonym") : null,
      provider: "local",
      timestamp: new Date().toISOString(),
    };
  }

  private evaluateSentence(word: VocabWord, sentence: string): SentenceEvaluation {
    const s = sentence.trim();
    const wordLower = word.word.toLowerCase();
    const sLower = s.toLowerCase();
    const wordUsed = sLower.includes(wordLower);

    let score = 0;
    const notes: string[] = [];
    const suggestions: string[] = [];

    if (!wordUsed) {
      return {
        score: 2,
        feedback: `The line never admits “${word.word}”; without the headword in view, one can only guess at intent.`,
        suggestions: [
          `Slip the word into the syntax where its force is visible — not as garnish, but as the hinge of the clause.`,
        ],
        confidence: "high",
      };
    }
    score += 3;

    const wordCount = s.split(/\s+/).length;
    if (wordCount >= 15) {
      score += 2;
    } else if (wordCount >= 8) {
      score += 1;
    } else {
      suggestions.push(
        "Lengthen the clause slightly; collocations and tone often declare themselves only when the sentence breathes."
      );
    }

    const startsCapital = /^[A-Z]/.test(s);
    const endsWithPunctuation = /[.!?]$/.test(s);
    if (startsCapital && endsWithPunctuation) {
      score += 1;
    } else {
      if (!startsCapital) suggestions.push("Open with a capital; the eye expects it before it weighs diction.");
      if (!endsWithPunctuation) suggestions.push("Let the sentence resolve with proper closure — period, question mark, or exclamation.");
    }

    const defWords = word.conciseDefinition
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 4);
    const contextOverlap = defWords.filter((dw) => sLower.includes(dw)).length;
    if (contextOverlap >= 2) {
      score += 2;
      notes.push(
        `Nearby diction echoes the lemma’s field (${word.semanticCategory}); the choice reads considered, not ornamental.`
      );
    } else if (contextOverlap >= 1) {
      score += 1;
      notes.push(
        "The sense is glanced at, not quite pinned; a sharper neighbor word would tether the meaning without a gloss."
      );
    } else {
      notes.push(
        "The headword sits in a frame that could host almost any abstract noun; the particular charge of this word still waits to be staged."
      );
      suggestions.push(
        "Let verbs and concrete nouns do the same work the dictionary does — scene, not summary."
      );
    }

    const hasComma = s.includes(",");
    const hasSemicolon = s.includes(";");
    const hasDash = s.includes("—") || s.includes("–");
    if (hasComma || hasSemicolon || hasDash) {
      score += 1;
    }

    const toneNote = this.checkTone(word, s);
    if (toneNote) {
      score = Math.max(score - 1, 3);
      notes.push(toneNote);
    }

    const registerNote = this.checkRegister(word, s);
    if (registerNote) {
      notes.push(registerNote);
      score = Math.min(score, 8);
    }

    const proportionNote = this.checkProportion(word, s);
    if (proportionNote) {
      notes.push(proportionNote);
    }

    const clusterNuance = this.clusterNuanceNote(word, s);
    if (clusterNuance) {
      notes.push(clusterNuance);
    }

    score = Math.min(Math.max(score, 1), 10);

    const confidence = wordCount >= 10 ? "high" : wordCount >= 6 ? "moderate" : "low";

    const feedback = this.composeEditorialFeedback(word, notes, wordUsed, contextOverlap);

    return {
      score,
      feedback,
      suggestions: suggestions.slice(0, 2),
      confidence,
    };
  }

  private checkTone(word: VocabWord, sentence: string): string | null {
    const s = sentence.toLowerCase();
    const tone = word.toneClassification.toLowerCase();

    if (tone.includes("formal") || tone.includes("literary") || tone.includes("elevated")) {
      const found = CASUAL_MARKERS.find((m) => s.includes(m));
      if (found) {
        return `“${found}” tugs the ear toward colloquy while “${word.word}” belongs to a ${word.toneClassification} band — the register slips, not the logic.`;
      }
    }

    if (tone.includes("neutral") || tone.includes("humorous")) {
      const found = ELEVATED_MARKERS.find((m) => s.includes(m));
      if (found) {
        return `The lemma wants a ${word.toneClassification} gait; “${found}” lifts the line toward parchment formality, where a lighter step would do.`;
      }
    }

    return null;
  }

  private checkRegister(word: VocabWord, sentence: string): string | null {
    const s = sentence.toLowerCase();
    const tone = word.toneClassification.toLowerCase();

    if (tone.includes("conversational") || tone.includes("neutral")) {
      if (ELEVATED_MARKERS.some((m) => s.includes(m))) {
        return "The proposition holds, yet the surrounding diction climbs a rung above the tone the word itself suggests — two registers in polite conversation.";
      }
    }
    return null;
  }

  private checkProportion(word: VocabWord, sentence: string): string | null {
    const s = sentence.toLowerCase();
    const w = word.word.toLowerCase();

    const hyper = HYPERBOLE_MARKERS.find((m) => s.includes(m));
    const under = UNDERSTATE_MARKERS.filter((m) => s.includes(m)).length >= 2;

    if (HARSH_JUDGMENT_WORDS.includes(w) && under) {
      return `“${word.word}” is a blade; doubled hedges may dull it on purpose — if not, trust the word or soften the hedges, not both.`;
    }
    if (hyper && (word.semanticCategory === "emotional restraint" || toneIsSubdued(word))) {
      return "The intensifiers outrun a word whose virtue is restraint; the music turns fortissimo where mezzo would persuade.";
    }
    return null;
  }

  private clusterNuanceNote(word: VocabWord, sentence: string): string | null {
    const s = sentence.toLowerCase();
    for (const edge of word.contrastEdges) {
      if (s.includes(edge.target.toLowerCase())) {
        return `“${edge.target}” appears beside “${word.word}” — a discriminating pairing: ${edge.tonalDistinction}`;
      }
    }
    return null;
  }

  private composeEditorialFeedback(
    word: VocabWord,
    notes: string[],
    wordUsed: boolean,
    contextOverlap: number
  ): string {
    if (!wordUsed) return notes[0] ?? "";

    if (notes.length === 0) {
      return `“${word.word}” sits at ease in the line; nothing in the surrounding fabric quarrels with its ${word.toneClassification} bearing.`;
    }

    if (contextOverlap >= 2 && notes.length === 1) {
      return joinFeedback(notes);
    }

    if (notes.length >= 2) {
      return joinFeedback([notes[0], notes[1]]);
    }

    return joinFeedback(notes);
  }

  private evaluateRelation(
    word: VocabWord,
    userWord: string,
    relationType: "synonym" | "antonym"
  ): WordRelationEvaluation {
    const userLower = userWord.toLowerCase().trim();

    const clusterOfType = word.semanticCluster.filter((r) => r.relation === relationType);
    const relatedWords = word.semanticCluster.filter((r) => r.relation === "related");

    const exactMatch = clusterOfType.find((r) => r.word.toLowerCase() === userLower);
    if (exactMatch) {
      return {
        valid: true,
        nuance:
          exactMatch.nuance ||
          (relationType === "synonym"
            ? `“${userWord}” is a true neighbor of “${word.word}” — deploy it where the same tonal tax is due.`
            : `“${userWord}” answers across the axis of meaning; keep the antonym’s own temperature in mind (cool scorn vs. blunt reversal).`),
      };
    }

    const fuzzyMatch = clusterOfType.find(
      (r) => r.word.toLowerCase().includes(userLower) || userLower.includes(r.word.toLowerCase())
    );
    if (fuzzyMatch) {
      return {
        valid: true,
        nuance: fuzzyMatch.nuance || `Near enough to “${fuzzyMatch.word}” to count as ${relationType} in this studio.`,
      };
    }

    const contrast = word.contrastEdges.find((e) => e.target.toLowerCase() === userLower);
    if (contrast && relationType === "synonym") {
      return {
        valid: false,
        nuance: `“${userWord}” shares sky with “${word.word}” but is not its twin — ${contrast.semanticOverlap} ${contrast.tonalDistinction} Try a nearer star from the synonym ring.`,
      };
    }

    const wrongType = word.semanticCluster.find(
      (r) => r.word.toLowerCase() === userLower && r.relation !== relationType
    );
    if (wrongType) {
      const rel =
        wrongType.relation === "synonym"
          ? "synonym"
          : wrongType.relation === "antonym"
            ? "antonym"
            : "related term";
      return {
        valid: false,
        nuance: `“${userWord}” is ${rel} here, not ${relationType} — the family resemblance fooled the eye; the ear still knows the difference.`,
      };
    }

    const relatedMatch = relatedWords.find((r) => r.word.toLowerCase() === userLower);
    if (relatedMatch) {
      return {
        valid: false,
        nuance: `“${userWord}” grazes the field but will not settle as ${relationType}. ${relatedMatch.nuance || ""}`.trim(),
      };
    }

    const examples = clusterOfType.slice(0, 2).map((r) => r.word).join(", ");
    return {
      valid: false,
      nuance: `“${userWord}” is not, for this headword, among the ${relationType}s we keep in view — weigh it against ${examples}.`,
    };
  }
}

function toneIsSubdued(word: VocabWord): boolean {
  const t = word.toneClassification.toLowerCase();
  return t.includes("restraint") || t.includes("neutral") || t.includes("academic");
}

export const localEvaluator = new LocalEvaluator();
