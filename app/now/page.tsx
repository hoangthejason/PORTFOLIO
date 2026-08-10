import type { Metadata } from "next";
import Link from "next/link";

import styles from "./now.module.css";

export const metadata: Metadata = {
  title: "Now",
  description:
    "A July 2026 research log: biomedical NLP, POV video understanding, and preparation for the 2026 Student AI Olympiad.",
  alternates: {
    canonical: "/now",
  },
  openGraph: {
    title: "Now · Hoàng",
    description: "The questions, workstreams, and study queue currently in progress.",
    type: "website",
  },
};

const workstreams = [
  {
    index: "01",
    title: "Biomedical NLP competition pipeline",
    stage: "Pipeline decomposition and evaluation design",
    milestone:
      "Separated span recognition, assertion handling, candidate retrieval, and reranking into independently inspectable stages.",
    question:
      "How much linking error comes from candidate recall, and how much remains after a correct concept enters the top-k set?",
    href: "/projects/clinical-entity-recognition-linking",
  },
  {
    index: "02",
    title: "POV video understanding",
    stage: "Boundary-aware preprocessing",
    milestone:
      "Defined a timestamp-preserving path from FFmpeg decoding through TransNetV2 boundaries to SigLIP2 keyframe deduplication.",
    question:
      "Can local similarity filtering remove redundant frames without discarding brief actions near uncertain shot boundaries?",
    href: "/projects/pov-video-segmentation-keyframes",
  },
  {
    index: "03",
    title: "2026 Student AI Olympiad preparation",
    stage: "Mathematics and reference implementations",
    milestone:
      "Established a repeatable derive–implement–interrogate–verify format for each algorithm module.",
    question:
      "Which small examples best expose the difference between max-product decoding and sum-product inference?",
    href: "/projects/ai-algorithms-learning-lab",
  },
];

const studyQueue = [
  ["Structured prediction", "Viterbi, forward algorithm, CRF gradients"],
  ["Retrieval systems", "BM25, bi-encoders, score fusion, reranking"],
  ["Numerical foundations", "log-sum-exp, stable softmax, gradient checks"],
  ["Video representation", "shot transitions, temporal sampling, frame diversity"],
];

export default function NowPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Now · Hoàng",
    description:
      "A current work log covering biomedical NLP, POV video understanding, and algorithms from first principles.",
    dateModified: "2026-07-28",
    author: {
      "@type": "Person",
      name: "Hoàng",
    },
  };

  return (
    <div className={styles.nowPage}>
      <header className={styles.nowHeader}>
        <div className={styles.nowDateline}>
          <span>N–07</span>
          <time dateTime="2026-07-28">28 July 2026</time>
        </div>
        <div className={styles.nowTitle}>
          <p>Current research log</p>
          <h1>Now is a small set of questions under active pressure.</h1>
        </div>
        <div className={styles.nowPreface}>
          <p>
            This is a snapshot, not a list of achievements. It records what is taking most of my
            attention, the latest concrete change to each system, and the question that should shape
            the next experiment.
          </p>
          <dl>
            <div>
              <dt>Cadence</dt>
              <dd>Updated when the work changes</dd>
            </div>
            <div>
              <dt>Current cycle</dt>
              <dd>July 2026</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className={styles.workstreamsSection} aria-labelledby="workstreams-heading">
        <header className={styles.nowSectionHeader}>
          <span>01</span>
          <div>
            <p>Three workstreams</p>
            <h2 id="workstreams-heading">Closest to the keyboard</h2>
          </div>
        </header>

        <ol className={styles.workstreamLedger}>
          {workstreams.map((workstream) => (
            <li key={workstream.index}>
              <div className={styles.workstreamIndex}>
                <span>{workstream.index}</span>
                <i aria-hidden="true" />
              </div>
              <article>
                <header>
                  <h3>{workstream.title}</h3>
                  <Link href={workstream.href} aria-label={`Open project: ${workstream.title}`}>
                    case study <span aria-hidden="true">↗</span>
                  </Link>
                </header>
                <dl>
                  <div>
                    <dt>Current stage</dt>
                    <dd>{workstream.stage}</dd>
                  </div>
                  <div>
                    <dt>Most recent milestone</dt>
                    <dd>{workstream.milestone}</dd>
                  </div>
                  <div className={styles.nextQuestion}>
                    <dt>Next technical question</dt>
                    <dd>{workstream.question}</dd>
                  </div>
                </dl>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.nowLowerGrid}>
        <section className={styles.studySection} aria-labelledby="study-heading">
          <header className={styles.nowSectionHeader}>
            <span>02</span>
            <div>
              <p>Study queue</p>
              <h2 id="study-heading">Foundations in rotation</h2>
            </div>
          </header>
          <ol className={styles.studyLedger}>
            {studyQueue.map(([title, topics], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{topics}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <aside className={styles.attentionNote} aria-labelledby="attention-heading">
          <span>Constraint note</span>
          <h2 id="attention-heading">Fewer threads, better evidence.</h2>
          <p>
            The practical constraint this month is attention. New tools enter the stack only when
            they answer a named question or remove a measured bottleneck.
          </p>
          <p>
            That means prioritizing clean baselines, reproducible inputs, and small evaluation
            slices over broad feature work.
          </p>
        </aside>
      </div>

      <section className={styles.nextUpdate} aria-labelledby="next-update-heading">
        <div>
          <span>03 / NEXT REVISION</span>
          <h2 id="next-update-heading">What would make this page change?</h2>
        </div>
        <div>
          <p>
            A retrieval recall study, a reviewed POV boundary slice, or a verified algorithm module
            would each replace an intention above with evidence. Until then, the open questions stay
            visible.
          </p>
          <nav aria-label="Continue from Now">
            <Link href="/lab">Open the algorithm lab <span aria-hidden="true">↗</span></Link>
            <Link href="/blog">Read the technical notes <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
