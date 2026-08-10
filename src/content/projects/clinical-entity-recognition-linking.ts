import type { Project } from "./types";

export const clinicalEntityRecognitionLinking: Project = {
  slug: "clinical-entity-recognition-linking",
  index: "P–01",
  title: "Clinical Entity Recognition and Linking Pipeline",
  shortTitle: "Clinical NER + Linking",
  summary:
    "A Vietnamese clinical NLP pipeline that separates span detection, assertion handling, candidate retrieval, and ontology linking so each source of error can be inspected independently.",
  status: "Active research",
  statusNote: "Active research and competition system",
  started: "2026-06",
  updated: "2026-07-28",
  technologies: [
    "XLM-R",
    "Linear-chain CRF",
    "PyTorch",
    "BM25",
    "Dense retrieval",
    "Cross-encoder reranking",
    "RxNorm",
    "ICD",
  ],
  researchQuestion:
    "How can a Vietnamese clinical system preserve precise entity boundaries and assertion context while linking noisy surface forms to controlled medical vocabularies with limited annotated data?",
  constraints: [
    "Clinical abbreviations, spelling variation, and mixed Vietnamese–English terminology make exact lexical matching brittle.",
    "The annotation budget is limited, so the pipeline must make useful progress before a large task-specific corpus exists.",
    "Negation, hypothetical mentions, and family-history context must remain attached to an entity after recognition.",
    "RxNorm and ICD candidate spaces differ in granularity; a shared retrieval score is not automatically comparable.",
    "Competition-time inference needs bounded candidate sets and reproducible preprocessing.",
  ],
  architecture: [
    {
      index: "01",
      title: "Clinical text normalization",
      description:
        "Preserve medically meaningful punctuation while standardizing whitespace and known abbreviation variants.",
      input: "note text",
      output: "token sequence",
    },
    {
      index: "02",
      title: "Span recognition",
      description:
        "XLM-R contextual representations feed a CRF so adjacent BIO decisions are decoded as a valid sequence.",
      input: "tokens",
      output: "typed spans",
    },
    {
      index: "03",
      title: "Assertion layer",
      description:
        "A separate contextual classifier assigns present, absent, possible, or historical status without changing span boundaries.",
      input: "span + context",
      output: "asserted entity",
    },
    {
      index: "04A",
      title: "Lexical candidate retrieval",
      description:
        "Normalized aliases and character-aware lexical search recover terminology with strong surface overlap.",
      input: "entity mention",
      output: "top-k lexical IDs",
    },
    {
      index: "04B",
      title: "Dense candidate retrieval",
      description:
        "Multilingual mention and concept embeddings recover semantic candidates missed by exact terminology.",
      input: "entity + context",
      output: "top-k semantic IDs",
    },
    {
      index: "05",
      title: "Candidate fusion and reranking",
      description:
        "Deduplicated candidates are calibrated and reranked with the local sentence before an ontology ID is selected.",
      input: "candidate union",
      output: "RxNorm / ICD link",
    },
  ],
  results: [
    {
      measure: "Entity span F1",
      value: "Not reported",
      state: "Placeholder",
      note: "Reserved for a held-out, versioned evaluation set; no score is claimed yet.",
    },
    {
      measure: "Assertion macro F1",
      value: "Not reported",
      state: "Placeholder",
      note: "Will be split by present, absent, possible, and historical classes.",
    },
    {
      measure: "Linking recall@20",
      value: "Not reported",
      state: "Placeholder",
      note: "The first retrieval measure to report, before reranking accuracy.",
    },
    {
      measure: "End-to-end linked entity F1",
      value: "Not reported",
      state: "Placeholder",
      note: "Requires the span, assertion, and ontology versions to be frozen together.",
    },
  ],
  failedApproaches: [
    {
      approach: "Single-stage exact alias matching",
      observation:
        "Useful as a precision-oriented baseline, but it cannot resolve abbreviations, inflections, or context-dependent concepts.",
      response:
        "Keep exact matches as a retrieval feature and add lexical plus dense candidate generation.",
    },
    {
      approach: "Linking every raw model span immediately",
      observation:
        "Boundary errors become opaque linking errors, which makes evaluation difficult to interpret.",
      response:
        "Evaluate span detection, candidate recall, and reranking separately before measuring the end-to-end path.",
    },
    {
      approach: "One similarity threshold for every ontology",
      observation:
        "Scores are not calibrated across concept families or between RxNorm and ICD inventories.",
      response:
        "Calibrate by ontology and entity type, and retain an explicit abstention option.",
    },
    {
      approach: "Dropping assertion context after NER",
      observation:
        "A correctly linked medication can still be clinically misleading when the note says it was discontinued or denied.",
      response:
        "Treat assertion as part of the entity record and carry it through serialization and evaluation.",
    },
  ],
  lessons: [
    "Candidate recall is the ceiling for a reranker; retrieval diagnostics should come before model complexity.",
    "Span-boundary and ontology-link errors need separate labels in the error ledger.",
    "Character-aware lexical signals remain valuable beside multilingual embeddings.",
    "Abstention is a meaningful prediction when the terminology does not support a defensible link.",
    "Dataset, ontology, and normalization versions belong in every experiment record.",
  ],
  nextExperiments: [
    "Compare reciprocal-rank fusion with a learned lexical–dense score calibration layer.",
    "Measure candidate recall by entity type and by normalized mention frequency.",
    "Test whether assertion-aware context improves linking for medication and diagnosis mentions.",
    "Build a small adjudicated challenge slice containing abbreviations and overlapping spans.",
    "Profile the accuracy–latency trade-off for cross-encoder reranking at different candidate depths.",
  ],
  relatedWriting: [
    {
      label: "Practical Error Analysis for Biomedical Named Entity Recognition",
      href: "/blog/practical-error-analysis-for-biomedical-named-entity-recognition",
      note: "A taxonomy for turning span errors into tractable experiments.",
    },
    {
      label: "Dense Retrieval Versus Lexical Retrieval for Medical Entity Linking",
      href: "/blog/dense-retrieval-versus-lexical-retrieval-for-medical-entity-linking",
      note: "Where the two candidate generators fail, and why a hybrid remains useful.",
    },
    {
      label: "Understanding Viterbi Decoding in Linear-Chain CRFs",
      href: "/blog/understanding-viterbi-decoding-in-linear-chain-crfs",
      note: "The dynamic program behind constrained sequence decoding.",
    },
  ],
};
