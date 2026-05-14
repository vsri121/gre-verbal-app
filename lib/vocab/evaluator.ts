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

function joinFeedback(parts: string[]): string {
  const cleaned = parts.map((p) => p.trim()).filter(Boolean);
  if (cleaned.length === 0) return "";
  if (cleaned.length === 1) return cleaned[0];
  return cleaned[0] + " " + cleaned.slice(1).join(" ");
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
        feedback: `The sentence never quite brings "${word.word}" on stage; without it, the usage cannot be judged.`,
        suggestions: [`Work the lemma in naturally — syntax should show you command its range, not merely its spelling.`],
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
      suggestions.push("Give the word more syntactic room — a fuller clause often exposes tone and collocations.");
    }

    const startsCapital = /^[A-Z]/.test(s);
    const endsWithPunctuation = /[.!?]$/.test(s);
    if (startsCapital && endsWithPunctuation) {
      score += 1;
    } else {
      if (!startsCapital) suggestions.push("Capitalize the opening; small slips distract from diction.");
      if (!endsWithPunctuation) suggestions.push("Close with a full stop, question, or exclamation — let the sentence land.");
    }

    const defWords = word.conciseDefinition
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 4);
    const contextOverlap = defWords.filter((dw) => sLower.includes(dw)).length;
    if (contextOverlap >= 2) {
      score += 2;
      notes.push(
        `The context cues align with the word's core sense (${word.semanticCategory}), so the usage reads intentional rather than decorative.`
      );
    } else if (contextOverlap >= 1) {
      score += 1;
      notes.push("Meaning is partly inferable, though the surrounding diction could lock the sense more firmly.");
    } else {
      notes.push(
        "The word appears, yet the sentence does not yet tutor a reader in its precise charge; context feels neutral relative to the definition."
      );
      suggestions.push("Let neighboring verbs and nouns carry the same semantic load as the gloss — avoid generic frames.");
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
        return `"${word.word}" sits in a ${word.toneClassification} register; the surrounding "${found}" pulls toward chat, so the sentence's stylistic center of gravity wobbles.`;
      }
    }

    if (tone.includes("neutral") || tone.includes("humorous")) {
      const found = ELEVATED_MARKERS.find((m) => s.includes(m));
      if (found) {
        return `The headword leans ${word.toneClassification}, yet "${found}" lifts the diction toward chancery English — the stitch shows.`;
      }
    }

    return null;
  }

  private checkRegister(word: VocabWord, sentence: string): string | null {
    const s = sentence.toLowerCase();
    const tone = word.toneClassification.toLowerCase();

    if (tone.includes("conversational") || tone.includes("neutral")) {
      if (ELEVATED_MARKERS.some((m) => s.includes(m))) {
        return "The sentence is semantically workable, though the frame feels more elevated than the tone classification suggests — as if two registers were spliced.";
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
      return `"${word.word}" carries a sharp judgment; stacked hedges can read as understatement that dulls the word's edge — check whether the irony is intentional.`;
    }
    if (hyper && (word.semanticCategory === "emotional restraint" || toneIsSubdued(word))) {
      return "The rhetorical heat (absolute claims, intensifiers) may overshoot a word whose field is nuance and restraint — proportion may be slightly off.";
    }
    return null;
  }

  private clusterNuanceNote(word: VocabWord, sentence: string): string | null {
    const s = sentence.toLowerCase();
    for (const edge of word.contrastEdges) {
      if (s.includes(edge.target.toLowerCase())) {
        return `You have placed "${word.word}" near "${edge.target}" — fertile territory: ${edge.tonalDistinction}`;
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
      return `"${word.word}" is integrated cleanly; nothing in the diction obviously fights the ${word.toneClassification} cast of the lemma.`;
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
          `Yes — "${userWord}" belongs in this ${relationType} neighborhood; keep the cluster's tonal shading in mind when you deploy it.`,
      };
    }

    const fuzzyMatch = clusterOfType.find(
      (r) => r.word.toLowerCase().includes(userLower) || userLower.includes(r.word.toLowerCase())
    );
    if (fuzzyMatch) {
      return {
        valid: true,
        nuance: fuzzyMatch.nuance || `Close kin to "${fuzzyMatch.word}" — acceptable as ${relationType}.`,
      };
    }

    const contrast = word.contrastEdges.find((e) => e.target.toLowerCase() === userLower);
    if (contrast && relationType === "synonym") {
      return {
        valid: false,
        nuance: `"${userWord}" sits in the same semantic orbit as "${word.word}" but discriminates on nuance, not identity: ${contrast.contextualDifference} Consider a closer synonym from your map.`,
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
        nuance: `"${userWord}" is ${rel} to "${word.word}," not the ${relationType} you named — a common near-miss when families of words crowd together.`,
      };
    }

    const relatedMatch = relatedWords.find((r) => r.word.toLowerCase() === userLower);
    if (relatedMatch) {
      return {
        valid: false,
        nuance: `"${userWord}" shares ground but stops short of ${relationType} status. ${relatedMatch.nuance || ""}`.trim(),
      };
    }

    const examples = clusterOfType.slice(0, 2).map((r) => r.word).join(", ");
    return {
      valid: false,
      nuance: `"${userWord}" does not match the curated ${relationType} set for "${word.word}." Compare: ${examples}.`,
    };
  }
}

function toneIsSubdued(word: VocabWord): boolean {
  const t = word.toneClassification.toLowerCase();
  return t.includes("restraint") || t.includes("neutral") || t.includes("academic");
}

export const localEvaluator = new LocalEvaluator();
