import type { Project } from "./types";

export const aiAlgorithmsLearningLab: Project = {
  slug: "ai-algorithms-learning-lab",
  index: "P–03",
  title: "AI Algorithms Learning Laboratory",
  shortTitle: "Algorithms Laboratory",
  summary:
    "A structured learning program that moves from mathematical derivation to implementation, tiny verification cases, and visual explanation while preparing for the 2026 Vietnamese Student AI Olympiad.",
  status: "Ongoing",
  statusNote: "Ongoing learning program",
  started: "2026-07",
  updated: "2026-07-28",
  technologies: ["Python", "TypeScript", "NumPy", "Dynamic programming", "Linear algebra"],
  researchQuestion:
    "Which small implementations and visual tests reveal the assumptions of an AI algorithm more clearly than using a high-level library alone?",
  constraints: [
    "The scope must stay narrow enough for each algorithm to be derived and tested from first principles.",
    "Reference implementations should favor clarity before vectorized performance.",
    "Visual explanations must correspond to actual intermediate states, not decorative animations.",
  ],
  architecture: [
    {
      index: "01",
      title: "Derive",
      description: "Write the objective, state variables, recurrence, and complexity bounds.",
      input: "algorithm",
      output: "mathematical note",
    },
    {
      index: "02",
      title: "Implement",
      description: "Translate the derivation into a minimal dependency-light reference implementation.",
      input: "equations",
      output: "executable code",
    },
    {
      index: "03",
      title: "Interrogate",
      description: "Expose intermediate tables, vectors, or decisions through a focused visual explanation.",
      input: "execution trace",
      output: "inspectable states",
    },
    {
      index: "04",
      title: "Verify",
      description: "Use tiny hand-computable cases, invariants, and comparisons with trusted implementations.",
      input: "reference output",
      output: "test ledger",
    },
  ],
  results: [
    {
      measure: "Modules completed",
      value: "Not reported",
      state: "Placeholder",
      note: "The public log will count only modules with derivation, implementation, and verification.",
    },
    {
      measure: "Verification coverage",
      value: "Not reported",
      state: "Placeholder",
      note: "A rubric is being defined before reporting a percentage.",
    },
  ],
  failedApproaches: [
    {
      approach: "Collecting disconnected notebooks",
      observation:
        "Code accumulates, but assumptions and failure cases are hard to recover later.",
      response: "Require the same derive–implement–interrogate–verify structure for every module.",
    },
    {
      approach: "Starting with optimized vectorized code",
      observation: "Compact implementations can conceal the state transitions being learned.",
      response: "Keep a slow reference version beside any optimized variant.",
    },
  ],
  lessons: [
    "A hand-computable example is often the fastest way to find an indexing error.",
    "Visualization is most useful when it exposes the exact state used by the implementation.",
    "Complexity analysis belongs before optimization.",
  ],
  nextExperiments: [
    "Complete the Viterbi module with brute-force agreement tests.",
    "Add stable softmax, log-sum-exp, and numerical gradient-checking notes.",
    "Build a small retrieval module comparing sparse and dense similarity.",
  ],
  relatedWriting: [
    {
      label: "Understanding Viterbi Decoding in Linear-Chain CRFs",
      href: "/blog/understanding-viterbi-decoding-in-linear-chain-crfs",
      note: "A complete derivation and compact reference implementation.",
    },
  ],
};
