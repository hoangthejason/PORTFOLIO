import type { Project } from "@/content/projects";

import styles from "./projects.module.css";

type ProjectArchitectureProps = {
  project: Project;
  compact?: boolean;
};

function ClinicalPipeline({ compact = false }: { compact?: boolean }) {
  return (
    <figure
      className={`${styles.architectureFigure} ${compact ? styles.architectureFigureCompact : ""}`}
      aria-labelledby="clinical-pipeline-caption"
    >
      <div className={styles.figureKicker}>Entity path · deterministic interfaces</div>
      <div className={styles.clinicalPipeline}>
        <div className={styles.pipelineNode}>
          <span>01</span>
          <strong>Note text</strong>
          <small>normalized tokens</small>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">
          →
        </span>
        <div className={styles.pipelineNode}>
          <span>02</span>
          <strong>XLM-R + CRF</strong>
          <small>typed spans</small>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">
          →
        </span>
        <div className={styles.pipelineNode}>
          <span>03</span>
          <strong>Assertion</strong>
          <small>context state</small>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">
          →
        </span>
        <div className={styles.retrievalFork}>
          <div className={styles.pipelineNode}>
            <span>04A</span>
            <strong>Lexical</strong>
            <small>alias overlap</small>
          </div>
          <div className={styles.pipelineNode}>
            <span>04B</span>
            <strong>Dense</strong>
            <small>semantic context</small>
          </div>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">
          →
        </span>
        <div className={`${styles.pipelineNode} ${styles.pipelineNodeAccent}`}>
          <span>05</span>
          <strong>Rerank + link</strong>
          <small>RxNorm / ICD</small>
        </div>
      </div>
      <figcaption id="clinical-pipeline-caption" className={styles.figureCaption}>
        <span>Fig. 01</span>
        Recognition and assertion stay observable before two retrieval paths merge.
      </figcaption>
    </figure>
  );
}

function VideoTimeline({ compact = false }: { compact?: boolean }) {
  return (
    <figure
      className={`${styles.architectureFigure} ${compact ? styles.architectureFigureCompact : ""}`}
      aria-labelledby="video-timeline-caption"
    >
      <div className={styles.figureKicker}>Temporal trace · boundary-aware sampling</div>
      <svg
        className={styles.videoTimeline}
        viewBox="0 0 760 230"
        role="img"
        aria-labelledby="video-timeline-title video-timeline-description"
      >
        <title id="video-timeline-title">Shot segmentation and keyframe selection timeline</title>
        <desc id="video-timeline-description">
          A video is divided at two inferred shot boundaries. Candidate frames are embedded, and
          three representative frames remain after local similarity filtering.
        </desc>
        <line x1="48" y1="62" x2="712" y2="62" className={styles.timelineBase} />
        <line x1="266" y1="34" x2="266" y2="91" className={styles.timelineBoundary} />
        <line x1="525" y1="34" x2="525" y2="91" className={styles.timelineBoundary} />
        <text x="48" y="27" className={styles.timelineLabel}>
          SHOT 01
        </text>
        <text x="286" y="27" className={styles.timelineLabel}>
          SHOT 02
        </text>
        <text x="545" y="27" className={styles.timelineLabel}>
          SHOT 03
        </text>
        {[82, 126, 170, 214, 302, 346, 390, 434, 478, 560, 604, 648, 692].map(
          (position, index) => (
            <circle
              key={position}
              cx={position}
              cy="62"
              r={index === 2 || index === 7 || index === 11 ? "8" : "4"}
              className={
                index === 2 || index === 7 || index === 11
                  ? styles.timelineSelected
                  : styles.timelineCandidate
              }
            />
          ),
        )}
        <path d="M170 88 C170 120 170 120 170 145" className={styles.timelineGuide} />
        <path d="M434 88 C434 120 434 120 434 145" className={styles.timelineGuide} />
        <path d="M648 88 C648 120 648 120 648 145" className={styles.timelineGuide} />
        <rect x="92" y="145" width="156" height="46" rx="2" className={styles.timelineOutput} />
        <rect x="356" y="145" width="156" height="46" rx="2" className={styles.timelineOutput} />
        <rect x="570" y="145" width="142" height="46" rx="2" className={styles.timelineOutput} />
        <text x="112" y="174" className={styles.timelineOutputText}>
          keyframe · 01
        </text>
        <text x="376" y="174" className={styles.timelineOutputText}>
          keyframe · 02
        </text>
        <text x="590" y="174" className={styles.timelineOutputText}>
          keyframe · 03
        </text>
      </svg>
      <figcaption id="video-timeline-caption" className={styles.figureCaption}>
        <span>Fig. 02</span>
        Large points survive local cosine filtering; shot identity and timestamps remain attached.
      </figcaption>
    </figure>
  );
}

function LearningLoop({ compact = false }: { compact?: boolean }) {
  const stages = [
    ["01", "Derive", "objective + recurrence"],
    ["02", "Implement", "clear reference code"],
    ["03", "Interrogate", "visible intermediate state"],
    ["04", "Verify", "tiny cases + invariants"],
  ];

  return (
    <figure
      className={`${styles.architectureFigure} ${compact ? styles.architectureFigureCompact : ""}`}
      aria-labelledby="learning-loop-caption"
    >
      <div className={styles.figureKicker}>Learning loop · one auditable artifact</div>
      <ol className={styles.learningLoop}>
        {stages.map(([index, title, note], stageIndex) => (
          <li key={index}>
            <span>{index}</span>
            <strong>{title}</strong>
            <small>{note}</small>
            {stageIndex < stages.length - 1 ? <b aria-hidden="true">↗</b> : null}
          </li>
        ))}
      </ol>
      <div className={styles.learningFeedback}>
        <span aria-hidden="true">↶</span>
        A failed check returns to the derivation, not just the code.
      </div>
      <figcaption id="learning-loop-caption" className={styles.figureCaption}>
        <span>Fig. 03</span>
        Every module ends with an explanation that can be checked against the implementation.
      </figcaption>
    </figure>
  );
}

export function ProjectArchitecture({ project, compact = false }: ProjectArchitectureProps) {
  if (project.slug === "clinical-entity-recognition-linking") {
    return <ClinicalPipeline compact={compact} />;
  }

  if (project.slug === "pov-video-segmentation-keyframes") {
    return <VideoTimeline compact={compact} />;
  }

  return <LearningLoop compact={compact} />;
}
