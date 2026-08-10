import type { Metadata } from "next";
import { ViterbiVisualizer } from "@/components/lab/ViterbiVisualizer";
import styles from "./lab.module.css";

export const metadata: Metadata = {
  title: "Interactive Lab",
  description:
    "Compact visual experiments for structured prediction, retrieval, and video understanding.",
  alternates: {
    canonical: "/lab",
  },
};

const plannedInstruments = [
  {
    index: "02",
    status: "Designing",
    title: "CRF Transition Matrix Explorer",
    question:
      "When does a sequence prior outweigh strong token-level evidence?",
    instrument: "Matrix perturbation · path sensitivity",
  },
  {
    index: "03",
    status: "Planned",
    title: "Biomedical Entity Linking Retrieval Explorer",
    question:
      "How do lexical and dense retrieval fail on different clinical mentions?",
    instrument: "Candidate ranks · score decomposition",
  },
  {
    index: "04",
    status: "Prototyping",
    title: "Shot Boundary Timeline",
    question:
      "Which temporal signals separate a hard cut from rapid camera motion?",
    instrument: "Frame strip · boundary confidence",
  },
  {
    index: "05",
    status: "Planned",
    title: "Keyframe Similarity Explorer",
    question:
      "How much visual redundancy remains after shot-aware sampling?",
    instrument: "Embedding distance · threshold sweep",
  },
  {
    index: "06",
    status: "Research note",
    title: "Attention Map Viewer",
    question:
      "What changes when attention is compared across heads and layers?",
    instrument: "Token matrix · head comparison",
  },
] as const;

export default function LabPage() {
  return (
    <div className={`${styles.page} lab-page`}>
      <header className={styles.hero}>
        <div className={styles.heroPrimary}>
          <p className={styles.eyebrow}>
            Computational notebook <span>·</span> Lab 01—06
          </p>
          <h1>Inspect the decision, not only the output.</h1>
        </div>
        <div className={styles.heroNote}>
          <p>
            Small, inspectable instruments for reasoning about structured
            prediction, retrieval, and video understanding.
          </p>
          <div className={styles.heroMeta}>
            <span>1 runnable study</span>
            <span>5 instrument notes</span>
          </div>
        </div>
      </header>

      <nav className={styles.indexNav} aria-label="Lab notebook index">
        <a href="#viterbi">
          <span>01</span> Viterbi
        </a>
        {plannedInstruments.map((item) => (
          <a href={`#instrument-${item.index}`} key={item.index}>
            <span>{item.index}</span> {item.title.split(" ")[0]}
          </a>
        ))}
      </nav>

      <section className={styles.activeStudy} id="viterbi">
        <div className={styles.sectionLead}>
          <div>
            <p className={styles.sectionIndex}>Current instrument / 01</p>
            <h2>A decoding trace you can interrupt.</h2>
          </div>
          <p>
            Adjust the local evidence, then watch dynamic programming preserve
            only the best partial sequence for each label. The last step follows
            those saved decisions backward.
          </p>
        </div>

        <ViterbiVisualizer />

        <div className={styles.readingNotes} aria-label="Reading notes">
          <p className={styles.readingLabel}>How to read it</p>
          <div>
            <strong>Scores accumulate left to right.</strong>
            <p>
              Each table cell combines one emission with the best incoming
              transition.
            </p>
          </div>
          <div>
            <strong>Arrows preserve argmax choices.</strong>
            <p>
              They are backpointers, not attention weights or probabilities.
            </p>
          </div>
          <div>
            <strong>Backtracking is delayed.</strong>
            <p>
              The optimal labels become known only after the final column is
              scored.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.queue} aria-labelledby="queue-title">
        <div className={styles.queueHeading}>
          <p className={styles.sectionIndex}>Notebook queue / 02—06</p>
          <h2 id="queue-title">Instruments being shaped</h2>
          <p>
            Each entry begins with one technical question and one inspectable
            artifact. These are design notes, not finished demos.
          </p>
        </div>

        <div className={styles.instrumentLedger}>
          {plannedInstruments.map((item) => (
            <article
              className={styles.instrument}
              id={`instrument-${item.index}`}
              key={item.index}
            >
              <div className={styles.instrumentIndex}>{item.index}</div>
              <div className={styles.instrumentTitle}>
                <span>{item.status}</span>
                <h3>{item.title}</h3>
              </div>
              <p className={styles.instrumentQuestion}>{item.question}</p>
              <p className={styles.instrumentType}>{item.instrument}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
