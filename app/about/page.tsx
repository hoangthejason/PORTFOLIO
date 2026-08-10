import type { Metadata } from "next";
import Link from "next/link";

import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hoàng is a Computer Science student studying artificial intelligence through mathematics, implementation, and careful experiments.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About · Hoàng",
    description:
      "An approach to learning AI through derivation, small implementations, visual explanation, and error analysis.",
    type: "profile",
  },
};

const focusAreas = [
  {
    index: "01",
    title: "Language as structured data",
    description:
      "Biomedical NLP is the current center of gravity: sequence labelling, assertion context, retrieval, and linking mentions to controlled vocabularies.",
  },
  {
    index: "02",
    title: "Models as mathematical objects",
    description:
      "I want to understand an objective well enough to derive its recurrence, identify its assumptions, and explain its failure modes without hiding behind an API.",
  },
  {
    index: "03",
    title: "Experiments as evidence",
    description:
      "Small baselines, fixed evaluation slices, and error ledgers come before impressive demos. An unreported result is better than an untraceable one.",
  },
];

const workingPrinciples = [
  ["Derive before optimizing", "Write down the state, objective, and complexity before reaching for a faster implementation."],
  ["Keep interfaces inspectable", "Separate recognition, retrieval, and ranking so a failure can be assigned to the stage that produced it."],
  ["Prefer tiny decisive tests", "Use hand-computable examples, invariants, and adversarial cases to expose implementation mistakes early."],
  ["Publish the unfinished edge", "Record failed approaches and next questions alongside what currently works."],
];

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hoàng",
    description:
      "Computer Science student focused on artificial intelligence, natural language processing, machine learning, and mathematical foundations.",
    knowsAbout: [
      "Artificial intelligence",
      "Natural language processing",
      "Machine learning",
      "Mathematical foundations",
      "Algorithms",
    ],
  };

  return (
    <div className={styles.aboutPage}>
      <header className={styles.aboutHero}>
        <div className={styles.aboutHeroIndex}>
          <span>A–01</span>
          <span>ABOUT / POSITION</span>
        </div>
        <div className={styles.aboutHeroBody}>
          <p className={styles.aboutEyebrow}>Computer Science · AI · mathematical practice</p>
          <h1>I study intelligent systems by making their intermediate steps visible.</h1>
          <div className={styles.aboutIntroduction}>
            <p>
              I’m Hoàng, a Computer Science student focused on artificial intelligence, natural
              language processing, machine learning, and the mathematics underneath them.
            </p>
            <p>
              This site is part portfolio and part working notebook. It holds systems I am building,
              explanations I needed in order to understand them, and experiments whose conclusions
              are still allowed to change.
            </p>
          </div>
        </div>
        <div className={styles.marginFormula} aria-label="Working method">
          <span>question</span>
          <i aria-hidden="true">→</i>
          <span>model</span>
          <i aria-hidden="true">→</i>
          <span>test</span>
          <i aria-hidden="true">→</i>
          <span>revision</span>
        </div>
      </header>

      <section className={styles.focusSection} aria-labelledby="focus-heading">
        <header className={styles.editorialSectionHeader}>
          <span>01</span>
          <div>
            <p>Current orientation</p>
            <h2 id="focus-heading">What I am trying to understand</h2>
          </div>
        </header>
        <ol className={styles.focusIndex}>
          {focusAreas.map((area) => (
            <li key={area.index}>
              <span>{area.index}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.methodSection} aria-labelledby="method-heading">
        <div className={styles.methodStatement}>
          <span className={styles.sectionCode}>02 / METHOD</span>
          <h2 id="method-heading">
            Understanding should survive the move from paper to code.
          </h2>
          <p>
            My preferred unit of work is a small, auditable artifact: a derivation, a reference
            implementation, a visual trace of the internal state, and tests that can be checked by
            hand.
          </p>
        </div>

        <figure className={styles.methodFigure} aria-labelledby="method-figure-caption">
          <div className={styles.methodAxes} aria-hidden="true">
            <span className={styles.axisHorizontal}>implementation fidelity →</span>
            <span className={styles.axisVertical}>conceptual clarity →</span>
            <i className={styles.methodPointOne} />
            <i className={styles.methodPointTwo} />
            <i className={styles.methodPointThree} />
            <b>reference artifact</b>
          </div>
          <figcaption id="method-figure-caption">
            <span>Fig. A</span>
            A useful learning artifact must be both explainable and faithful to the algorithm it
            claims to show.
          </figcaption>
        </figure>
      </section>

      <section className={styles.principlesSection} aria-labelledby="principles-heading">
        <header className={styles.editorialSectionHeader}>
          <span>03</span>
          <div>
            <p>Operating principles</p>
            <h2 id="principles-heading">How I work</h2>
          </div>
        </header>
        <dl className={styles.principlesLedger}>
          {workingPrinciples.map(([title, description], index) => (
            <div key={title}>
              <dt>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {title}
              </dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.aboutClosing} aria-labelledby="closing-heading">
        <div>
          <span className={styles.sectionCode}>04 / OPEN NOTEBOOK</span>
          <h2 id="closing-heading">The useful parts are still moving.</h2>
        </div>
        <div>
          <p>
            The project pages document architecture and negative evidence. The writing archive
            develops the mathematics and implementation details. The Now page records the questions
            currently closest to the keyboard.
          </p>
          <nav aria-label="Continue exploring">
            <Link href="/projects">Read the project case studies <span aria-hidden="true">↗</span></Link>
            <Link href="/blog">Browse technical writing <span aria-hidden="true">↗</span></Link>
            <Link href="/now">See what I’m working on now <span aria-hidden="true">↗</span></Link>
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
