import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HeroComputation } from "@/components/home/hero-computation";
import { getAllBlogPostSummaries } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "AI, mathematics, and systems",
  description:
    "Hoàng is a computer science student studying intelligence through mathematical foundations, careful implementations, and technical experiments.",
  path: "/",
});

const focusAreas = [
  {
    index: "01",
    title: "Biomedical NLP",
    note: "Structured extraction from noisy clinical language",
    axis: "language × medicine",
  },
  {
    index: "02",
    title: "Representation Learning",
    note: "Useful geometry for retrieval and prediction",
    axis: "semantics × vectors",
  },
  {
    index: "03",
    title: "Information Retrieval",
    note: "Lexical, dense, and reranked search systems",
    axis: "recall × precision",
  },
  {
    index: "04",
    title: "Video Understanding",
    note: "Temporal structure in first-person footage",
    axis: "frames × events",
  },
  {
    index: "05",
    title: "Mathematical Foundations",
    note: "Probability, optimization, and linear algebra",
    axis: "theory × intuition",
  },
  {
    index: "06",
    title: "Algorithms from First Principles",
    note: "Derive, implement, test, explain",
    axis: "proof × program",
  },
];

const workstreams = [
  {
    id: "W-01",
    title: "Biomedical NLP competition pipeline",
    stage: "integration",
    milestone: "Unified assertion-aware entity candidates across three ontologies.",
    next: "Can reranking use assertion and section context without reducing recall?",
  },
  {
    id: "W-02",
    title: "POV video understanding",
    stage: "evaluation",
    milestone: "Shot-aware frame sampling now preserves short visual events.",
    next: "Which embedding distance best separates redundancy from semantic change?",
  },
  {
    id: "W-03",
    title: "2026 Student AI Olympiad",
    stage: "foundations",
    milestone: "Reimplemented sequence decoding and core optimization routines.",
    next: "How should proof work and implementation drills share one curriculum?",
  },
];

export default function HomePage() {
  const writing = getAllBlogPostSummaries().slice(0, 4);

  return (
    <>
      <section className="home-hero section-shell" aria-labelledby="hero-heading">
        <div className="home-hero__copy">
          <div className="eyebrow">
            <span>CS / AI RESEARCH NOTEBOOK</span>
            <span>HCMC · 2026</span>
          </div>
          <h1 id="hero-heading">
            Studying intelligence through{" "}
            <em>mathematics, code,</em> and experiments.
          </h1>
          <p className="home-hero__lede">
            I&apos;m Hoàng, a Computer Science student working across natural
            language processing, machine learning, and the mathematical
            foundations beneath them. I build systems to understand how they
            work—and write down what survives contact with data.
          </p>
          <div className="home-hero__focus">
            <span>Current focus</span>
            <p>
              Assertion-aware clinical entity linking for Vietnamese medical
              text.
            </p>
          </div>
          <div className="home-hero__actions">
            <Link className="text-link text-link--accent" href="/projects">
              View projects <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/blog">
              Read the notebook <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link
              className="text-link"
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="text-link" href={siteConfig.cv}>
              CV <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <HeroComputation />
        <div className="hero-scroll-note" aria-hidden="true">
          <span>SCROLL TO INDEX</span>
          <i />
        </div>
      </section>

      <section className="research-index section-shell" aria-labelledby="research-heading">
        <header className="section-heading">
          <span className="section-heading__index">I.</span>
          <div>
            <p className="section-kicker">Research index</p>
            <h2 id="research-heading">Questions I keep returning to.</h2>
          </div>
          <p>
            A working map rather than a claim of mastery—subjects connected by
            representation, inference, and careful evaluation.
          </p>
        </header>

        <div className="research-index__list">
          {focusAreas.map((area) => (
            <article className="research-row" key={area.title}>
              <span className="research-row__index">{area.index}</span>
              <h3>{area.title}</h3>
              <p>{area.note}</p>
              <span className="research-row__axis">{area.axis}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="selected-work section-shell" aria-labelledby="projects-heading">
        <header className="section-heading">
          <span className="section-heading__index">II.</span>
          <div>
            <p className="section-kicker">Selected projects</p>
            <h2 id="projects-heading">Systems under active examination.</h2>
          </div>
          <Link className="section-heading__link" href="/projects">
            Full project index <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </header>

        <article className="project-feature">
          <div className="project-feature__copy">
            <div className="project-meta">
              <span>01 / PRIMARY STUDY</span>
              <span className="status-mark">ACTIVE RESEARCH</span>
            </div>
            <h3>Clinical Entity Recognition and Linking Pipeline</h3>
            <p className="project-feature__summary">
              A Vietnamese clinical NLP pipeline combining named entity
              recognition, assertion handling, and zero-shot linking to RxNorm
              and ICD—designed as a sequence of inspectable decisions.
            </p>
            <ul className="tech-line" aria-label="Technologies">
              <li>XLM-R</li>
              <li>CRF</li>
              <li>BM25</li>
              <li>dense retrieval</li>
              <li>reranking</li>
            </ul>
            <Link
              className="text-link text-link--accent"
              href="/projects/clinical-entity-recognition-linking"
            >
              Examine the system <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="pipeline-diagram" role="img" aria-label="Clinical NLP pipeline architecture">
            <div className="pipeline-diagram__label">
              <span>FIG. 01</span>
              <span>ENTITY RESOLUTION PIPELINE</span>
            </div>
            <div className="pipeline-track">
              <div className="pipeline-node pipeline-node--source">
                <span>01</span>
                <strong>Clinical text</strong>
                <small>vi / unstructured</small>
              </div>
              <div className="pipeline-edge" aria-hidden="true">
                <i />
              </div>
              <div className="pipeline-node">
                <span>02</span>
                <strong>XLM-R + CRF</strong>
                <small>span extraction</small>
              </div>
              <div className="pipeline-edge" aria-hidden="true">
                <i />
              </div>
              <div className="pipeline-node pipeline-node--split">
                <span>03</span>
                <strong>Hybrid recall</strong>
                <small>lexical ∪ dense</small>
              </div>
              <div className="pipeline-edge" aria-hidden="true">
                <i />
              </div>
              <div className="pipeline-node pipeline-node--result">
                <span>04</span>
                <strong>Ontology ID</strong>
                <small>RxNorm / ICD</small>
              </div>
            </div>
            <div className="pipeline-formula">
              <span>c* = arg max</span>
              <span>λ₁s<sub>lex</sub> + λ₂s<sub>dense</sub> + λ₃s<sub>cross</sub></span>
            </div>
          </div>
        </article>

        <div className="project-secondary-grid">
          <article className="project-secondary">
            <div className="project-meta">
              <span>02 / EXPERIMENT</span>
              <span>VIDEO UNDERSTANDING</span>
            </div>
            <div className="shot-timeline" aria-hidden="true">
              <div className="shot-timeline__scale">
                <span>00:00</span>
                <span>04:12</span>
                <span>09:46</span>
              </div>
              <div className="shot-timeline__frames">
                {[34, 18, 42, 27, 51, 23, 38, 16].map((height, index) => (
                  <i key={index} style={{ height: `${height}px` }} />
                ))}
              </div>
              <div className="shot-timeline__cuts">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <h3>POV Video Segmentation and Keyframe Selection</h3>
            <p>
              Shot-aware processing with TransNetV2, FFmpeg, SigLIP2
              embeddings, and cosine-based frame deduplication.
            </p>
            <Link className="text-link" href="/projects/pov-video-segmentation-keyframes">
              View experiment <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>

          <article className="project-log">
            <div className="project-meta">
              <span>03 / RESEARCH LOG</span>
              <span>ONGOING</span>
            </div>
            <h3>AI Algorithms Learning Laboratory</h3>
            <p>
              Mathematical derivations, implementations from scratch, visual
              explanations, and training toward the Vietnamese Student AI
              Olympiad.
            </p>
            <ol>
              <li>
                <span>completed</span>
                <strong>Linear models &amp; optimization</strong>
              </li>
              <li>
                <span>in review</span>
                <strong>Sequence models &amp; decoding</strong>
              </li>
              <li>
                <span>next</span>
                <strong>Attention from matrix operations</strong>
              </li>
            </ol>
            <Link className="text-link" href="/projects/ai-algorithms-learning-lab">
              Open learning log <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      <section className="writing-index section-shell" aria-labelledby="writing-heading">
        <header className="section-heading">
          <span className="section-heading__index">III.</span>
          <div>
            <p className="section-kicker">Recent technical writing</p>
            <h2 id="writing-heading">Derivations, failures, and field notes.</h2>
          </div>
          <Link className="section-heading__link" href="/blog">
            Browse all notes <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </header>

        <div className="writing-list">
          {writing.map((post, index) => (
            <Link className="writing-entry" href={`/blog/${post.slug}`} key={post.slug}>
              <span className="writing-entry__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="writing-entry__main">
                <h3>{post.title}</h3>
                <p>{post.question}</p>
              </div>
              <div className="writing-entry__meta">
                <span>{post.category}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>{post.readingTime.text}</span>
              </div>
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="current-focus section-shell" aria-labelledby="focus-heading">
        <header className="section-heading">
          <span className="section-heading__index">IV.</span>
          <div>
            <p className="section-kicker">Current focus</p>
            <h2 id="focus-heading">The workbench, July 2026.</h2>
          </div>
          <p>
            Small enough to be honest, current enough to be useful. See the
            complete record on the Now page.
          </p>
        </header>

        <div className="workstream-list">
          {workstreams.map((item) => (
            <article className="workstream" key={item.id}>
              <div className="workstream__head">
                <span>{item.id}</span>
                <span>{item.stage}</span>
              </div>
              <h3>{item.title}</h3>
              <dl>
                <div>
                  <dt>Latest milestone</dt>
                  <dd>{item.milestone}</dd>
                </div>
                <div>
                  <dt>Next question</dt>
                  <dd>{item.next}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <Link className="text-link text-link--accent current-focus__link" href="/now">
          Read the full update <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
