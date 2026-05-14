import type { VocabWord } from "../types";

/** Curated lexicon — part 2 (v31–v52). */
export const lexiconPart2: VocabWord[] = [
  {
    id: "v31",
    word: "Diffident",
    pronunciation: "/ˈdɪf.ɪ.dənt/",
    partOfSpeech: "adjective",
    conciseDefinition: "Modest or shy because of a lack of self-confidence.",
    definition:
      "Hesitant in self-assertion — not the same as reticent (which targets disclosure) but often co-occurring.",
    toneClassification: "neutral · literary",
    semanticCategory: "emotional restraint",
    lexicalDifficulty: "demanding",
    etymology: "Latin diffīdere, to mistrust — dis- + fidere (to trust).",
    roots: [
      { root: "dis-", meaning: "apart, away", origin: "Latin" },
      { root: "fid-", meaning: "trust", origin: "Latin" },
    ],
    usageContexts: ["coming-of-age", "public speaking anxiety", "mentorship", "autobiography"],
    contrastEdges: [
      {
        target: "reticent",
        semanticOverlap: "Both can correlate with quiet demeanor.",
        tonalDistinction: "Diffident stresses self-doubt; reticent stresses unwillingness to speak on a matter.",
        contextualDifference: "Diffident suits auditions; reticent suits interviews about family.",
        intensityDifference: "Diffident is more inward; reticent more boundary-setting.",
      },
    ],
    semanticCluster: [
      { word: "timid", relation: "synonym", nuance: "Timid is fear-forward; diffident is self-effacement." },
      { word: "bashful", relation: "synonym", nuance: "Bashful is sweeter and younger in tone." },
      { word: "assertive", relation: "antonym", nuance: "Confidence voiced outwardly." },
    ],
    exampleSentence:
      "Diffident at the podium, she nonetheless read the dissent with a clarity that silenced the room.",
    exampleSource: "Courtroom sketch",
  },
  {
    id: "v32",
    word: "Austere",
    pronunciation: "/ɒˈstɪər/",
    partOfSpeech: "adjective",
    conciseDefinition: "Severe or strict in manner, attitude, or appearance; without ornament.",
    definition:
      "Sternly simple — morally, aesthetically, or materially spare. Can praise discipline or imply bleakness.",
    toneClassification: "formal · critical",
    semanticCategory: "emotional restraint",
    lexicalDifficulty: "demanding",
    etymology: "Greek austēros, harsh, rough — austerus in Latin.",
    roots: [{ root: "austēr-", meaning: "harsh, severe", origin: "Greek" }],
    usageContexts: ["architecture", "monastic life", "fiscal policy", "parenting styles"],
    contrastEdges: [
      {
        target: "ascetic",
        semanticOverlap: "Both renounce comfort.",
        tonalDistinction: "Ascetic is religious self-denial; austere can be merely stylistic severity.",
        contextualDifference: "Ascetic suits cells and fasts; austere suits concrete and budgets.",
        intensityDifference: "Ascetic is narrower and more devotional.",
      },
    ],
    semanticCluster: [
      { word: "spartan", relation: "synonym", nuance: "Spartan is martial minimalism; austere is broader severity." },
      { word: "severe", relation: "synonym", nuance: "Severe can judge persons; austere often judges environments." },
      { word: "opulent", relation: "antonym", nuance: "Rich ornament versus disciplined plainness." },
    ],
    exampleSentence:
      "The apartment stayed deliberately austere: white walls, three chairs, and shelves of nothing but dictionaries.",
    exampleSource: "Character interior",
  },
  {
    id: "v33",
    word: "Magnanimous",
    pronunciation: "/mæɡˈnæn.ɪ.məs/",
    partOfSpeech: "adjective",
    conciseDefinition: "Generous in forgiving insult or injury; noble-hearted.",
    definition:
      "Rising above pettiness — largeness of spirit, especially toward a defeated rival.",
    toneClassification: "literary · elevated",
    semanticCategory: "praise",
    lexicalDifficulty: "exceptional",
    etymology: "Latin magnanimus, great soul — magnus + animus.",
    roots: [
      { root: "magn-", meaning: "great", origin: "Latin" },
      { root: "anim-", meaning: "spirit", origin: "Latin" },
    ],
    usageContexts: ["sportsmanship", "political transitions", "historical eulogy", "reconciliation plots"],
    contrastEdges: [
      {
        target: "altruistic",
        semanticOverlap: "Both can involve giving.",
        tonalDistinction: "Altruistic stresses selfless benefit; magnanimous stresses loftiness over slight.",
        contextualDifference: "Magnanimous suits victors sparing the vanquished; altruistic suits charity drives.",
        intensityDifference: "Magnanimous carries classical heroism.",
      },
    ],
    semanticCluster: [
      { word: "big-hearted", relation: "synonym", nuance: "Big-hearted is colloquial warmth; magnanimous is formal nobility." },
      { word: "chivalrous", relation: "related", nuance: "Chivalrous adds gendered codes; magnanimous is broader." },
      { word: "vindictive", relation: "antonym", nuance: "Petty revenge versus elevated forgiveness." },
    ],
    exampleSentence:
      "Magnanimous in victory, she praised her opponent's research even while dismantling its conclusion.",
    exampleSource: "Debate narrative",
  },
  {
    id: "v34",
    word: "Ignominious",
    pronunciation: "/ˌɪɡ.nəˈmɪn.i.əs/",
    partOfSpeech: "adjective",
    conciseDefinition: "Deserving or causing public disgrace or shame.",
    definition:
      "Shameful in a public, often dramatic way — stronger than 'unfortunate.'",
    toneClassification: "formal · critical",
    semanticCategory: "shame",
    lexicalDifficulty: "exceptional",
    etymology: "Latin ignōminia, loss of a good name — in- (not) + nōmen (name).",
    roots: [
      { root: "in-", meaning: "not", origin: "Latin" },
      { root: "nomin-", meaning: "name", origin: "Latin" },
    ],
    usageContexts: ["defeats", "scandals", "treaty collapses", "tabloid moralism"],
    contrastEdges: [
      {
        target: "notorious",
        semanticOverlap: "Both involve reputation.",
        tonalDistinction: "Notorious can be fame without honor; ignominious is specifically shame.",
        contextualDifference: "Notorious suits gangsters known widely; ignominious suits routed armies.",
        intensityDifference: "Ignominious stresses humiliation, not mere visibility.",
      },
    ],
    semanticCluster: [
      { word: "disgraceful", relation: "synonym", nuance: "Disgraceful is blunt; ignominious is literary and public." },
      { word: "humiliating", relation: "synonym", nuance: "Humiliating centers felt shame; ignominious centers reputation's fall." },
      { word: "honorable", relation: "antonym", nuance: "Conduct that preserves or elevates name." },
    ],
    exampleSentence:
      "The retreat became an ignominious slog through mud, televised in slow, punitive detail.",
    exampleSource: "War correspondence tone",
  },
  {
    id: "v35",
    word: "Approbation",
    pronunciation: "/ˌæp.rəˈbeɪ.ʃən/",
    partOfSpeech: "noun",
    conciseDefinition: "Approval or praise; official sanction (milder than applause).",
    definition:
      "Formal approval — can be social, moral, or institutional. Cooler than 'ovation.'",
    toneClassification: "formal · approving",
    semanticCategory: "praise",
    lexicalDifficulty: "demanding",
    etymology: "Latin approbāre, to approve — ad- + probāre (to test, prove good).",
    roots: [
      { root: "ap-/ad-", meaning: "toward", origin: "Latin" },
      { root: "prob-", meaning: "test, prove", origin: "Latin" },
    ],
    usageContexts: ["academia", "ecclesiastical settings", "peer review", "Victorian novels"],
    contrastEdges: [
      {
        target: "opprobrium",
        semanticOverlap: "Both are verdicts of communal judgment.",
        tonalDistinction: "Approbation warms; opprobrium scalds.",
        contextualDifference: "Approbation suits prizes; opprobrium suits pillories.",
        intensityDifference: "Moral polarity, same courtroom of reputation.",
      },
    ],
    semanticCluster: [
      { word: "commendation", relation: "synonym", nuance: "Commendation is more concrete award; approbation is aura of approval." },
      { word: "acclaim", relation: "synonym", nuance: "Acclaim is louder; approbation can be quiet nod of institutions." },
      { word: "opprobrium", relation: "antonym", nuance: "Public disapproval versus approval." },
    ],
    exampleSentence:
      "The dissertation passed, but the true approbation arrived in a handwritten note from a scholar she feared.",
    exampleSource: "Campus fiction",
  },
  {
    id: "v36",
    word: "Opprobrium",
    pronunciation: "/əˈprəʊ.bri.əm/",
    partOfSpeech: "noun",
    conciseDefinition: "Harsh public criticism or shame attached to an act or person.",
    definition:
      "The state of being held in contempt — stronger than disapproval, weaker than exile but pointed.",
    toneClassification: "formal · critical",
    semanticCategory: "skepticism",
    lexicalDifficulty: "exceptional",
    etymology: "Latin opprobrium, reproach — ob- (against) + probrum (shameful act).",
    roots: [
      { root: "ob-", meaning: "against", origin: "Latin" },
      { root: "probr-", meaning: "disgrace", origin: "Latin" },
    ],
    usageContexts: ["editorials", "ethics committees", "historical verdicts", "social media pile-ons"],
    contrastEdges: [
      {
        target: "approbation",
        semanticOverlap: "Both name collective judgment.",
        tonalDistinction: "Opposite valence in the economy of reputation.",
        contextualDifference: "Opprobrium suits leaked tapes; approbation suits medals.",
        intensityDifference: "Opprobrium is socially hotter and more dangerous.",
      },
    ],
    semanticCluster: [
      { word: "infamy", relation: "synonym", nuance: "Infamy is durable stain; opprobrium can flare and fade." },
      { word: "odium", relation: "synonym", nuance: "Odium is hatred; opprobrium is public contempt." },
      { word: "approbation", relation: "antonym", nuance: "Praise versus public censure." },
    ],
    exampleSentence:
      "He wore the opprobrium of the scandal like a second skin, unshaken and strangely proud.",
    exampleSource: "Political novel",
  },
  {
    id: "v37",
    word: "Disparage",
    pronunciation: "/dɪˈspær.ɪdʒ/",
    partOfSpeech: "verb",
    conciseDefinition: "Regard or represent as being of little worth; belittle.",
    definition:
      "To lower in esteem by slighting words — can be casual condescension or targeted diminishment.",
    toneClassification: "formal · critical",
    semanticCategory: "skepticism",
    lexicalDifficulty: "demanding",
    etymology: "Old French desparagier, to marry unequally — reduce in rank.",
    roots: [
      { root: "dis-", meaning: "apart", origin: "Latin/French" },
      { root: "par", meaning: "equal, rank", origin: "Latin" },
    ],
    usageContexts: ["critics' columns", "family wounds", "debate stages", "anonymous comments"],
    contrastEdges: [
      {
        target: "laud",
        semanticOverlap: "Both verbs of public valuation.",
        tonalDistinction: "Laud elevates; disparage drags down.",
        contextualDifference: "Laud suits citations; disparage suits asides.",
        intensityDifference: "Laud can be ceremonial; disparage is always cutting.",
      },
    ],
    semanticCluster: [
      { word: "denigrate", relation: "synonym", nuance: "Denigrate stresses staining reputation; disparage stresses relative worth." },
      { word: "belittle", relation: "synonym", nuance: "Belittle is everyday; disparage is graver register." },
      { word: "extol", relation: "antonym", nuance: "To praise highly — opposite motion of esteem." },
    ],
    exampleSentence:
      "Reviewers disparaged the novel's plot while quietly stealing its metaphors for their own lectures.",
    exampleSource: "Literary gossip",
  },
  {
    id: "v38",
    word: "Laud",
    pronunciation: "/lɔːd/",
    partOfSpeech: "verb",
    conciseDefinition: "Praise (a person or achievement) highly — especially in public.",
    definition: "Formal, often ceremonial praise — compact verb with liturgical echoes.",
    toneClassification: "literary · elevated",
    semanticCategory: "praise",
    lexicalDifficulty: "demanding",
    etymology: "Latin laudāre, to praise — source of laudatory, applaud.",
    roots: [{ root: "laud-", meaning: "praise", origin: "Latin" }],
    usageContexts: ["prize citations", "hagiography", "corporate announcements", "poetry"],
    contrastEdges: [
      {
        target: "disparage",
        semanticOverlap: "Both reposition a subject in the public eye.",
        tonalDistinction: "Laud crowns; disparage demotes.",
        contextualDifference: "Laud suits medals; disparage suits poison pens.",
        intensityDifference: "Equal rhetorical force, opposite direction.",
      },
    ],
    semanticCluster: [
      { word: "extol", relation: "synonym", nuance: "Extol stresses enthusiastic height; laud can be cooler ceremony." },
      { word: "acclaim", relation: "synonym", nuance: "Acclaim is crowd noise; laud is formal voice." },
      { word: "disparage", relation: "antonym", nuance: "Elevation versus diminishment." },
    ],
    exampleSentence:
      "Editorials lauded the whistleblower's nerve while prosecutors quietly built their file.",
    exampleSource: "Newsroom drama",
  },
  {
    id: "v39",
    word: "Ephemeral",
    pronunciation: "/ɪˈfem.ər.əl/",
    partOfSpeech: "adjective",
    conciseDefinition: "Lasting for a very short time; transient.",
    definition:
      "Brief by nature — insects, fashions, reputations online. Not merely 'short' but inherently fleeting.",
    toneClassification: "neutral · academic",
    semanticCategory: "transience",
    lexicalDifficulty: "demanding",
    etymology: "Greek ephēmeros, lasting a day — epi- (on) + hēmera (day).",
    roots: [
      { root: "epi-", meaning: "on, for", origin: "Greek" },
      { root: "hēmer-", meaning: "day", origin: "Greek" },
    ],
    usageContexts: ["social media", "spring blossoms", "fame", "insect life"],
    contrastEdges: [
      {
        target: "evanescent",
        semanticOverlap: "Both name quick disappearance.",
        tonalDistinction: "Evanescent is more poetic vanishing; ephemeral is more analytical.",
        contextualDifference: "Evanescent suits dew; ephemeral suits trends.",
        intensityDifference: "Evanescent can sound more beautiful; ephemeral more clinical.",
      },
    ],
    semanticCluster: [
      { word: "fleeting", relation: "synonym", nuance: "Fleeting is plain; ephemeral is learned." },
      { word: "transient", relation: "synonym", nuance: "Transient stresses passage through a place or state." },
      { word: "enduring", relation: "antonym", nuance: "What resists time's erasure." },
    ],
    exampleSentence:
      "The viral moment proved ephemeral; by Tuesday the meme read like archaeology.",
    exampleSource: "Tech culture essay",
  },
  {
    id: "v40",
    word: "Myriad",
    pronunciation: "/ˈmɪr.i.əd/",
    partOfSpeech: "noun/adjective",
    conciseDefinition: "Countless or extremely great in number; (classically) ten thousand.",
    definition:
      "Immense multiplicity — adjective use ('myriad options') competes with noun ('a myriad of'). Both register as literary.",
    toneClassification: "literary · elevated",
    semanticCategory: "abundance",
    lexicalDifficulty: "foundational",
    etymology: "Greek mūrias, ten thousand — scale turned metaphor for innumerability.",
    roots: [{ root: "myri-", meaning: "countless / ten thousand", origin: "Greek" }],
    usageContexts: ["nature writing", "data rhetoric", "Homeric lists", "cosmos metaphors"],
    contrastEdges: [
      {
        target: "paucity",
        semanticOverlap: "Same axis of quantity, opposite poles.",
        tonalDistinction: "Myriad suggests generous profusion; paucity suggests painful thinness.",
        contextualDifference: "Myriad suits stars; paucity suits excuses.",
        intensityDifference: "Perfect quantitative counterweight in prose.",
      },
    ],
    semanticCluster: [
      { word: "multitude", relation: "synonym", nuance: "Multitude can be concrete crowd; myriad stresses uncountability." },
      { word: "innumerable", relation: "synonym", nuance: "Innumerable is adjective only; myriad can shimmer as noun." },
      { word: "paucity", relation: "antonym", nuance: "Fewness versus teeming plenty." },
    ],
    exampleSentence:
      "Myriad small failures — a missed bolt, a skipped test — aligned into catastrophe.",
    exampleSource: "Engineering postmortem tone",
  },
  {
    id: "v41",
    word: "Paucity",
    pronunciation: "/ˈpɔː.sɪ.ti/",
    partOfSpeech: "noun",
    conciseDefinition: "Smallness of number or quantity; scarcity.",
    definition:
      "The presence of too little — often of evidence, funds, or mercy. Stronger than 'lack' in formal prose.",
    toneClassification: "formal · academic",
    semanticCategory: "skepticism",
    lexicalDifficulty: "demanding",
    etymology: "Latin paucitās, paucus (few).",
    roots: [{ root: "pauc-", meaning: "few", origin: "Latin" }],
    usageContexts: ["legal briefs", "grant writing", "diplomatic complaints", "scholarly gaps"],
    contrastEdges: [
      {
        target: "myriad",
        semanticOverlap: "Quantity contrast pair.",
        tonalDistinction: "Paucity sounds like indictment of supply; myriad like abundance almost overwhelming.",
        contextualDifference: "Paucity suits footnotes admitting gaps; myriad suits catalogues.",
        intensityDifference: "Paucity often hurts an argument; myriad can rescue or overwhelm it.",
      },
    ],
    semanticCluster: [
      { word: "dearth", relation: "synonym", nuance: "Dearth is archaic scarcity; paucity is cooler and more analytic." },
      { word: "scarcity", relation: "synonym", nuance: "Scarcity can be economic neutral; paucity often implies insufficiency." },
      { word: "abundance", relation: "antonym", nuance: "Plenty that answers need or desire." },
    ],
    exampleSentence:
      "The paucity of witnesses left the theory elegant yet untethered to fact.",
    exampleSource: "Historiography",
  },
  {
    id: "v42",
    word: "Corroborate",
    pronunciation: "/kəˈrɒb.ə.reɪt/",
    partOfSpeech: "verb",
    conciseDefinition: "Confirm or give support to (a statement, theory, or finding).",
    definition:
      "To strengthen with independent evidence — legal and scientific backbone verb.",
    toneClassification: "neutral · academic",
    semanticCategory: "intelligence",
    lexicalDifficulty: "foundational",
    etymology: "Latin corrōborāre, to strengthen — com- + rōbor (oak, strength).",
    roots: [
      { root: "cor-", meaning: "together", origin: "Latin" },
      { root: "robor-", meaning: "oak, strength", origin: "Latin" },
    ],
    usageContexts: ["trials", "labs", "journalism", "historical method"],
    contrastEdges: [
      {
        target: "substantiate",
        semanticOverlap: "Both make a claim weightier.",
        tonalDistinction: "Corroborate stresses independent witness; substantiate stresses material bulk of support.",
        contextualDifference: "Corroborate suits alibis; substantiate suits white papers.",
        intensityDifference: "Corroborate implies convergence of separate lines.",
      },
    ],
    semanticCluster: [
      { word: "confirm", relation: "synonym", nuance: "Confirm is broader; corroborate implies external agreement." },
      { word: "verify", relation: "synonym", nuance: "Verify can be procedural check; corroborate suggests evidentiary reinforcement." },
      { word: "contradict", relation: "antonym", nuance: "Evidence that pulls the other way." },
    ],
    exampleSentence:
      "Cell-tower logs corroborated her account, though motive remained a separate puzzle.",
    exampleSource: "Detective procedural",
  },
  {
    id: "v43",
    word: "Substantiate",
    pronunciation: "/səbˈstæn.ʃi.eɪt/",
    partOfSpeech: "verb",
    conciseDefinition: "Provide evidence to support or prove the truth of.",
    definition:
      "To give substance to a claim — overlaps corroborate but centers on making a case solid, not merely echoed.",
    toneClassification: "neutral · academic",
    semanticCategory: "intelligence",
    lexicalDifficulty: "demanding",
    etymology: "Latin substantia, substance — sub- + stare (to stand).",
    roots: [
      { root: "sub-", meaning: "under", origin: "Latin" },
      { root: "stan-", meaning: "stand", origin: "Latin" },
    ],
    usageContexts: ["policy memos", "scientific papers", "defamation defense", "grant reviews"],
    contrastEdges: [
      {
        target: "corroborate",
        semanticOverlap: "Both strengthen truth claims.",
        tonalDistinction: "Substantiate builds mass; corroborate builds convergence.",
        contextualDifference: "Substantiate suits argument scaffolding; corroborate suits matching testimonies.",
        intensityDifference: "Substantiate can be solo author work; corroborate wants a chorus.",
      },
    ],
    semanticCluster: [
      { word: "validate", relation: "synonym", nuance: "Validate can be bureaucratic stamp; substantiate is evidentiary." },
      { word: "prove", relation: "synonym", nuance: "Prove is blunt; substantiate is academic process." },
      { word: "refute", relation: "antonym", nuance: "To take substance away from a claim." },
    ],
    exampleSentence:
      "The historian substantiated each accusation with letters the family had hoped were lost.",
    exampleSource: "Archival thriller tone",
  },
  {
    id: "v44",
    word: "Aberration",
    pronunciation: "/ˌæb.əˈreɪ.ʃən/",
    partOfSpeech: "noun",
    conciseDefinition: "A departure from what is normal, usual, or expected — often unwelcome.",
    definition:
      "Deviation from a standard — optical, moral, or statistical. Implies the norm is known.",
    toneClassification: "neutral · academic",
    semanticCategory: "ambiguity",
    lexicalDifficulty: "demanding",
    etymology: "Latin aberrāre, to wander away — ab- + errare (to stray).",
    roots: [
      { root: "ab-", meaning: "away", origin: "Latin" },
      { root: "err-", meaning: "wander", origin: "Latin" },
    ],
    usageContexts: ["optics", "psychology", "political apologies", "sports slumps"],
    contrastEdges: [
      {
        target: "anomaly",
        semanticOverlap: "Both name departures from expectation.",
        tonalDistinction: "Anomaly can be neutral curiosity; aberration often moralizes the deviation.",
        contextualDifference: "Anomaly suits datasets; aberration suits conduct apologies.",
        intensityDifference: "Aberration is the harsher, more judgmental noun.",
      },
    ],
    semanticCluster: [
      { word: "deviation", relation: "synonym", nuance: "Deviation is statistical; aberration is human and moral shading." },
      { word: "anomaly", relation: "related", nuance: "Anomaly can intrigue scientists; aberration can incense moralists." },
      { word: "norm", relation: "antonym", nuance: "The baseline from which one departs." },
    ],
    exampleSentence:
      "The outburst was treated as an aberration, though employees remembered a pattern.",
    exampleSource: "Workplace investigation tone",
  },
  {
    id: "v45",
    word: "Anomaly",
    pronunciation: "/əˈnɒm.ə.li/",
    partOfSpeech: "noun",
    conciseDefinition: "Something that deviates from what is standard, normal, or expected.",
    definition:
      "A puzzling departure — not always bad, often a clue that the model is wrong.",
    toneClassification: "neutral · academic",
    semanticCategory: "ambiguity",
    lexicalDifficulty: "foundational",
    etymology: "Greek anōmalos, uneven — an- (not) + homalos (even).",
    roots: [
      { root: "an-", meaning: "not", origin: "Greek" },
      { root: "homal-", meaning: "even", origin: "Greek" },
    ],
    usageContexts: ["data science", "medicine", "space missions", "grammar exceptions"],
    contrastEdges: [
      {
        target: "aberration",
        semanticOverlap: "Both flag deviation.",
        tonalDistinction: "Anomaly invites curiosity; aberration invites condemnation.",
        contextualDifference: "Anomaly suits orbits; aberration suits scandals.",
        intensityDifference: "Aberration carries stronger moral stain.",
      },
    ],
    semanticCluster: [
      { word: "oddity", relation: "synonym", nuance: "Oddity can charm; anomaly sounds technical." },
      { word: "irregularity", relation: "synonym", nuance: "Irregularity is milder bureaucratic language." },
      { word: "pattern", relation: "antonym", nuance: "Expected recurrence versus break." },
    ],
    exampleSentence:
      "The anomaly in the spectrum hinted at a planet, not noise — if they dared believe it.",
    exampleSource: "Science memoir",
  },
  {
    id: "v46",
    word: "Dichotomy",
    pronunciation: "/daɪˈkɒt.ə.mi/",
    partOfSpeech: "noun",
    conciseDefinition: "A division into two contrasted parts or sharply opposed groups.",
    definition:
      "A split — often oversimplified in rhetoric but precise in logic and botany.",
    toneClassification: "neutral · academic",
    semanticCategory: "ambiguity",
    lexicalDifficulty: "demanding",
    etymology: "Greek dichotomia, a cutting in two — dicha + temnein.",
    roots: [
      { root: "dicha-", meaning: "in two", origin: "Greek" },
      { root: "tom-", meaning: "cut", origin: "Greek" },
    ],
    usageContexts: ["philosophy", "political framing", "gender studies", "style guides"],
    contrastEdges: [
      {
        target: "spectrum",
        semanticOverlap: "Both structure how we talk about difference.",
        tonalDistinction: "Dichotomy forces two boxes; spectrum stresses continuity.",
        contextualDifference: "Dichotomy suits ballot choices; spectrum suits mood scales.",
        intensityDifference: "Dichotomy is cognitively cleaner, often falsely so.",
      },
    ],
    semanticCluster: [
      { word: "polarity", relation: "synonym", nuance: "Polarity stresses opposed charges; dichotomy stresses conceptual fork." },
      { word: "binary", relation: "related", nuance: "Binary is technical; dichotomy is rhetorical and philosophical." },
      { word: "continuum", relation: "antonym", nuance: "Gradation versus clean split." },
    ],
    exampleSentence:
      "The essay refused the easy dichotomy of art versus market, tracing messy dependencies instead.",
    exampleSource: "Cultural theory tone",
  },
  {
    id: "v47",
    word: "Platitude",
    pronunciation: "/ˈplæt.ɪ.tjuːd/",
    partOfSpeech: "noun",
    conciseDefinition: "A flat, dull remark — especially one uttered as if it were fresh.",
    definition:
      "A trite or banal statement presented as insight — social grease that can iritate precise minds.",
    toneClassification: "neutral · critical",
    semanticCategory: "verbosity",
    lexicalDifficulty: "demanding",
    etymology: "French platitude, flatness — plat (flat).",
    roots: [{ root: "plat-", meaning: "flat", origin: "French" }],
    usageContexts: ["commencement speeches", "therapy speak", "corporate values posters", "satire"],
    contrastEdges: [
      {
        target: "aphorism",
        semanticOverlap: "Both can be short sayings.",
        tonalDistinction: "Aphorism aims at compressed truth; platitude recycles emptiness.",
        contextualDifference: "Aphorism suits La Rochefoucauld; platitude suits greeting cards.",
        intensityDifference: "Platitude is dismissive judgment; aphorism is often praise.",
      },
    ],
    semanticCluster: [
      { word: "cliché", relation: "synonym", nuance: "Cliché targets worn phrases; platitude targets moral vapidity." },
      { word: "bromide", relation: "synonym", nuance: "Bromide is soothing false comfort; platitude is flat wisdom." },
      { word: "insight", relation: "antonym", nuance: "Genuine penetration versus hollow repetition." },
    ],
    exampleSentence:
      "After the third platitude about resilience, the audience's eyes glazed in unison.",
    exampleSource: "Conference satire",
  },
  {
    id: "v48",
    word: "Cacophony",
    pronunciation: "/kəˈkɒf.ə.ni/",
    partOfSpeech: "noun",
    conciseDefinition: "A harsh, discordant mixture of sounds.",
    definition:
      "Unpleasant noise — metaphor extends to conflicting policies or fonts.",
    toneClassification: "literary · elevated",
    semanticCategory: "verbosity",
    lexicalDifficulty: "demanding",
    etymology: "Greek kakophōnia, bad sound — kakos (bad) + phōnē (sound).",
    roots: [
      { root: "kako-", meaning: "bad", origin: "Greek" },
      { root: "phon-", meaning: "sound", origin: "Greek" },
    ],
    usageContexts: ["cityscapes", "orchestral tuning jokes", "Twitter threads", "construction sites"],
    contrastEdges: [
      {
        target: "euphony",
        semanticOverlap: "Same sensory dimension, opposite valence.",
        tonalDistinction: "Cacophony jars; euphony smooths the ear.",
        contextualDifference: "Cacophony suits traffic; euphony suits vowel harmony.",
        intensityDifference: "Perfect antonym pair for prose stylists.",
      },
    ],
    semanticCluster: [
      { word: "din", relation: "synonym", nuance: "Din is blunt noise; cacophony is literary discord." },
      { word: "dissonance", relation: "synonym", nuance: "Dissonance can be musical-theoretical; cacophony is uglier." },
      { word: "euphony", relation: "antonym", nuance: "Pleasing sound versus hostile mixture." },
    ],
    exampleSentence:
      "The market at noon was a cacophony of bells, arguments, and radios arguing with one another.",
    exampleSource: "Travel essay",
  },
  {
    id: "v49",
    word: "Euphony",
    pronunciation: "/ˈjuː.fə.ni/",
    partOfSpeech: "noun",
    conciseDefinition: "Pleasantness of sound; agreeable acoustic quality.",
    definition:
      "Beautiful sound — poets and copyeditors chase it; can critique prose rhythm as well as phonetics.",
    toneClassification: "literary · elevated",
    semanticCategory: "praise",
    lexicalDifficulty: "exceptional",
    etymology: "Greek euphōnia, eu- (well) + phōnē (sound).",
    roots: [
      { root: "eu-", meaning: "good", origin: "Greek" },
      { root: "phon-", meaning: "sound", origin: "Greek" },
    ],
    usageContexts: ["poetry workshops", "brand naming", "liturgy", "translation"],
    contrastEdges: [
      {
        target: "cacophony",
        semanticOverlap: "Sound texture in language and world.",
        tonalDistinction: "Euphony flatters the ear; cacophony assaults it.",
        contextualDifference: "Euphony suits vows; cacophony suits traffic jams.",
        intensityDifference: "Antonym pair with high literary utility.",
      },
    ],
    semanticCluster: [
      { word: "mellifluousness", relation: "synonym", nuance: "Mellifluousness is honeyed flow; euphony is broader pleasantness." },
      { word: "sonority", relation: "related", nuance: "Sonority can be neutral resonance; euphony is positively pleasing." },
      { word: "cacophony", relation: "antonym", nuance: "Discord versus concord." },
    ],
    exampleSentence:
      "Translators sacrificed literalness for euphony, trusting the ear where the dictionary failed.",
    exampleSource: "Translation afterword",
  },
  {
    id: "v50",
    word: "Sanction",
    pronunciation: "/ˈsæŋk.ʃən/",
    partOfSpeech: "verb/noun",
    conciseDefinition: "(Verb) give official permission; (noun) penalty for violation — a notorious contronym context.",
    definition:
      "GRE favorite contronym: to sanction can mean approve OR to penalize (sanctions). Context is sovereign.",
    toneClassification: "formal · political",
    semanticCategory: "ambiguity",
    lexicalDifficulty: "exceptional",
    etymology: "Latin sancīre, to decree as sacred — hence both permission and binding punishment.",
    roots: [{ root: "sanc-", meaning: "sacred, binding", origin: "Latin" }],
    usageContexts: ["UN resolutions", "NCAA rules", "ethical boards", "contracts"],
    contrastEdges: [
      {
        target: "veto",
        semanticOverlap: "Both are acts of institutional power on actions.",
        tonalDistinction: "Veto blocks; sanction (verb, approve) enables — sanction (penalty) punishes.",
        contextualDifference: "Contronym alert: pair veto with the 'approve' sense of sanction for contrast drills.",
        intensityDifference: "Sanction's dual life makes it more treacherous than veto.",
      },
    ],
    semanticCluster: [
      { word: "authorize", relation: "synonym", nuance: "Authorize aligns with the positive verb sense of sanction." },
      { word: "embargo", relation: "related", nuance: "Embargo is a type of punitive sanction (noun sense cluster)." },
      { word: "prohibit", relation: "antonym", nuance: "Against the approving verb sense — aligns with blocking." },
    ],
    exampleSentence:
      "The committee declined to sanction the experiment until ethics review caught up with ambition.",
    exampleSource: "Lab drama",
  },
  {
    id: "v51",
    word: "Heterodox",
    pronunciation: "/ˈhet.ər.ə.dɒks/",
    partOfSpeech: "adjective",
    conciseDefinition: "Not conforming with orthodox doctrines or opinions; unorthodox.",
    definition:
      "Holding divergent views from established doctrine — intellectual, religious, or disciplinary.",
    toneClassification: "neutral · academic",
    semanticCategory: "skepticism",
    lexicalDifficulty: "exceptional",
    etymology: "Greek heterodoxos, other opinion — heteros + doxa.",
    roots: [
      { root: "hetero-", meaning: "other", origin: "Greek" },
      { root: "dox-", meaning: "opinion", origin: "Greek" },
    ],
    usageContexts: ["theology", "economics schools", "scientific revolutions", "tenure fights"],
    contrastEdges: [
      {
        target: "iconoclastic",
        semanticOverlap: "Both challenge established norms.",
        tonalDistinction: "Iconoclastic smashes idols; heterodox merely disagrees with doctrine.",
        contextualDifference: "Iconoclastic suits manifestos; heterodox suits footnotes and dissents.",
        intensityDifference: "Iconoclastic is more aggressive and theatrical.",
      },
    ],
    semanticCluster: [
      { word: "unorthodox", relation: "synonym", nuance: "Unorthodox is plain English; heterodox is scholarly." },
      { word: "dissident", relation: "related", nuance: "Dissident is political body-risk; heterodox can be academic." },
      { word: "orthodox", relation: "antonym", nuance: "Accepted doctrine versus deviation." },
    ],
    exampleSentence:
      "Heterodox readings flourished in the margins until the margins became the center.",
    exampleSource: "Intellectual history tone",
  },
  {
    id: "v52",
    word: "Iconoclastic",
    pronunciation: "/ˌaɪ.kɒn.əˈklæs.tɪk/",
    partOfSpeech: "adjective",
    conciseDefinition: "Criticizing or attacking cherished beliefs or institutions.",
    definition:
      "From smashing idols — now metaphorical assault on received ideas; admiring or alarming by context.",
    toneClassification: "literary · critical",
    semanticCategory: "skepticism",
    lexicalDifficulty: "exceptional",
    etymology: "Greek eikōn (image) + klān (to break) — Byzantine image-smashers.",
    roots: [
      { root: "eikon-", meaning: "image", origin: "Greek" },
      { root: "klas-", meaning: "break", origin: "Greek" },
    ],
    usageContexts: ["art criticism", "startup manifestos", "satire", "theology"],
    contrastEdges: [
      {
        target: "heterodox",
        semanticOverlap: "Both unsettle tradition.",
        tonalDistinction: "Iconoclastic performs rupture; heterodox can be quiet divergence.",
        contextualDifference: "Iconoclastic suits punk slogans; heterodox suits footnotes.",
        intensityDifference: "Iconoclastic is louder and more confrontational.",
      },
    ],
    semanticCluster: [
      { word: "subversive", relation: "synonym", nuance: "Subversive is covert; iconoclastic is brazen." },
      { word: "radical", relation: "related", nuance: "Radical can be political breadth; iconoclastic targets symbols." },
      { word: "conventional", relation: "antonym", nuance: "Reverence for forms iconoclasts break." },
    ],
    exampleSentence:
      "Iconoclastic in layout and argument, the magazine treated every sacred cow as provisional.",
    exampleSource: "Media profile",
  },
];
