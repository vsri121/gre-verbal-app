import type { VocabWord } from "./types";
import { lexiconPart1 } from "./lexicon/part1";
import { lexiconPart2 } from "./lexicon/part2";

/**
 * Curated foundational lexicon — semantic objects, not flashcards.
 * Data lives in `lexicon/part1.ts` and `lexicon/part2.ts` for modularity.
 */
export const vocabularyWords: VocabWord[] = [...lexiconPart1, ...lexiconPart2];
