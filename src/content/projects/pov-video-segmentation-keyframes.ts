import type { Project } from "./types";

export const povVideoSegmentationKeyframes: Project = {
  slug: "pov-video-segmentation-keyframes",
  index: "P–02",
  title: "POV Video Segmentation and Keyframe Selection",
  shortTitle: "POV Video Understanding",
  summary:
    "A shot-aware preprocessing pipeline for long first-person video: locate visual boundaries, sample representative frames, embed them, and remove near-duplicates without erasing meaningful transitions.",
  status: "Experimental",
  statusNote: "Experimental pipeline",
  started: "2026-07",
  updated: "2026-07-28",
  technologies: ["TransNetV2", "FFmpeg", "SigLIP2", "Python", "Cosine similarity"],
  researchQuestion:
    "Can shot boundaries and semantic frame embeddings produce a compact keyframe sequence that preserves the events of long, motion-heavy POV video?",
  constraints: [
    "Camera motion and abrupt head turns can resemble hard cuts.",
    "Long recordings make uniform dense sampling expensive.",
    "Adjacent frames may be visually redundant while encoding a brief but meaningful action.",
    "Frame timestamps must remain traceable to the original media.",
  ],
  architecture: [
    {
      index: "01",
      title: "Decode and probe",
      description: "FFmpeg exposes stable timestamps, frame rate, and a low-resolution analysis stream.",
      input: "POV video",
      output: "timestamped frames",
    },
    {
      index: "02",
      title: "Boundary inference",
      description: "TransNetV2 proposes hard and gradual shot transitions on the analysis stream.",
      input: "frame window",
      output: "shot intervals",
    },
    {
      index: "03",
      title: "Candidate sampling",
      description: "Frames are sampled within each shot, with extra coverage near uncertain boundaries.",
      input: "shot interval",
      output: "candidate frames",
    },
    {
      index: "04",
      title: "Semantic embedding",
      description: "SigLIP2 maps candidates into a common visual representation.",
      input: "candidate image",
      output: "normalized vector",
    },
    {
      index: "05",
      title: "Temporal deduplication",
      description: "Cosine similarity removes redundant neighbors while retaining timestamps and shot identity.",
      input: "ordered vectors",
      output: "keyframe sequence",
    },
  ],
  results: [
    {
      measure: "Boundary F1",
      value: "Not reported",
      state: "Placeholder",
      note: "Requires a manually checked POV boundary slice.",
    },
    {
      measure: "Keyframe reduction ratio",
      value: "Not reported",
      state: "Placeholder",
      note: "Will be reported together with event-retention review, not in isolation.",
    },
    {
      measure: "Processing rate",
      value: "Not reported",
      state: "Placeholder",
      note: "Hardware, decode resolution, and sampling policy will accompany the measurement.",
    },
  ],
  failedApproaches: [
    {
      approach: "Uniform sampling alone",
      observation:
        "It spends frames on static intervals and can miss brief transitions between sampling points.",
      response: "Use shot intervals to allocate samples and preserve boundary-adjacent evidence.",
    },
    {
      approach: "Global similarity deduplication",
      observation:
        "Visually similar scenes far apart in time can represent distinct visits or events.",
      response: "Deduplicate locally and retain temporal and shot constraints.",
    },
  ],
  lessons: [
    "A compact summary needs both visual diversity and temporal coverage.",
    "Boundary confidence is more useful when preserved than when immediately thresholded away.",
    "Timestamp provenance should survive every transformation.",
  ],
  nextExperiments: [
    "Create a small hand-labelled POV set containing motion blur and gradual transitions.",
    "Compare local greedy deduplication with diversity-aware subset selection.",
    "Test whether boundary confidence should control per-shot sampling density.",
  ],
  relatedWriting: [
    {
      label: "How TransNetV2 Detects Shot Boundaries",
      href: "/blog/how-transnetv2-detects-shot-boundaries",
      note: "A model-level reading of local and long-range temporal evidence.",
    },
  ],
};
