"use client";

import {
  useEffect,
  useMemo,
  useState,
  type KeyboardEvent,
} from "react";
import styles from "./viterbi-visualizer.module.css";

const TOKENS = ["Aspirin", "relieves", "pain"] as const;

const LABELS = [
  { code: "B-DRUG", name: "drug" },
  { code: "O", name: "outside" },
  { code: "B-SYM", name: "symptom" },
] as const;

const TRANSITIONS = [
  [-0.6, 0.8, 0.1],
  [0.2, 0.5, 0.7],
  [-0.5, 0.4, -0.2],
] as const;

const PRESETS = {
  clear: {
    name: "Clear entities",
    description: "Strong local evidence makes the best path easy to read.",
    emissions: [
      [2.7, 0.1, -0.8],
      [-1.0, 1.5, -0.8],
      [-0.7, 0.3, 2.4],
    ],
  },
  ambiguous: {
    name: "Ambiguous context",
    description: "Transitions must resolve weaker token-level evidence.",
    emissions: [
      [1.4, 1.1, -0.7],
      [-0.4, 0.8, 0.2],
      [-0.8, 1.4, 1.1],
    ],
  },
  competing: {
    name: "Competing paths",
    description: "Several local choices look plausible until backtracking.",
    emissions: [
      [0.9, 1.0, -0.3],
      [-0.2, 0.7, 0.6],
      [-0.7, 1.0, 1.3],
    ],
  },
} as const;

type PresetKey = keyof typeof PRESETS;
type EmissionInputs = string[][];

type DecodeResult = {
  scores: number[][];
  backpointers: Array<Array<number | null>>;
  path: number[];
  finalScore: number;
};

const MAX_STEP = TOKENS.length + 1;

function formatInputs(emissions: readonly (readonly number[])[]): EmissionInputs {
  return emissions.map((row) => row.map((score) => score.toFixed(1)));
}

function parseInputs(inputs: EmissionInputs): number[][] {
  return inputs.map((row) =>
    row.map((value) => {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : 0;
    }),
  );
}

function decode(emissions: number[][]): DecodeResult {
  const scores = Array.from({ length: TOKENS.length }, () =>
    Array(LABELS.length).fill(Number.NEGATIVE_INFINITY),
  );
  const backpointers: Array<Array<number | null>> = Array.from(
    { length: TOKENS.length },
    () => Array(LABELS.length).fill(null),
  );

  for (let label = 0; label < LABELS.length; label += 1) {
    scores[0][label] = emissions[0][label];
  }

  for (let token = 1; token < TOKENS.length; token += 1) {
    for (let current = 0; current < LABELS.length; current += 1) {
      let bestPrevious = 0;
      let bestCandidate =
        scores[token - 1][0] + TRANSITIONS[0][current];

      for (let previous = 1; previous < LABELS.length; previous += 1) {
        const candidate =
          scores[token - 1][previous] + TRANSITIONS[previous][current];

        if (candidate > bestCandidate) {
          bestCandidate = candidate;
          bestPrevious = previous;
        }
      }

      scores[token][current] = bestCandidate + emissions[token][current];
      backpointers[token][current] = bestPrevious;
    }
  }

  const lastToken = TOKENS.length - 1;
  let finalLabel = 0;

  for (let label = 1; label < LABELS.length; label += 1) {
    if (scores[lastToken][label] > scores[lastToken][finalLabel]) {
      finalLabel = label;
    }
  }

  const path = Array(TOKENS.length).fill(0);
  path[lastToken] = finalLabel;

  for (let token = lastToken; token > 0; token -= 1) {
    path[token - 1] = backpointers[token][path[token]] ?? 0;
  }

  return {
    scores,
    backpointers,
    path,
    finalScore: scores[lastToken][finalLabel],
  };
}

function scoreText(score: number) {
  return score.toFixed(1);
}

function stepTitle(step: number) {
  if (step === 0) return "Set the evidence";
  if (step === 1) return "Initialize";
  if (step === MAX_STEP) return "Backtrack";
  return `Score token ${step}`;
}

export function ViterbiVisualizer() {
  const [preset, setPreset] = useState<PresetKey>("clear");
  const [emissionInputs, setEmissionInputs] = useState<EmissionInputs>(() =>
    formatInputs(PRESETS.clear.emissions),
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const emissions = useMemo(
    () => parseInputs(emissionInputs),
    [emissionInputs],
  );
  const decoded = useMemo(() => decode(emissions), [emissions]);
  const visibleTokens = Math.min(currentStep, TOKENS.length);
  const showOptimalPath = currentStep === MAX_STEP;
  const pathText = decoded.path
    .map((labelIndex) => LABELS[labelIndex].code)
    .join(" → ");

  useEffect(() => {
    if (!isPlaying || currentStep >= MAX_STEP) return;

    const timer = window.setTimeout(() => {
      const nextStep = Math.min(currentStep + 1, MAX_STEP);
      setCurrentStep(nextStep);

      if (nextStep === MAX_STEP) {
        setIsPlaying(false);
      }
    }, 1250);

    return () => window.clearTimeout(timer);
  }, [currentStep, isPlaying]);

  function choosePreset(nextPreset: PresetKey) {
    setPreset(nextPreset);
    setEmissionInputs(formatInputs(PRESETS[nextPreset].emissions));
    setCurrentStep(0);
    setIsPlaying(false);
  }

  function editEmission(tokenIndex: number, labelIndex: number, value: string) {
    setEmissionInputs((current) =>
      current.map((row, rowIndex) =>
        rowIndex === tokenIndex
          ? row.map((score, columnIndex) =>
              columnIndex === labelIndex ? value : score,
            )
          : row,
      ),
    );
    setCurrentStep(0);
    setIsPlaying(false);
  }

  function normalizeEmission(tokenIndex: number, labelIndex: number) {
    const value = Number(emissionInputs[tokenIndex][labelIndex]);
    editEmission(
      tokenIndex,
      labelIndex,
      Number.isFinite(value) ? value.toFixed(1) : "0.0",
    );
  }

  function previousStep() {
    setIsPlaying(false);
    setCurrentStep((step) => Math.max(0, step - 1));
  }

  function nextStep() {
    setIsPlaying(false);
    setCurrentStep((step) => Math.min(MAX_STEP, step + 1));
  }

  function resetRun() {
    setIsPlaying(false);
    setCurrentStep(0);
  }

  function toggleAutoplay() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }

    if (currentStep === MAX_STEP) {
      setCurrentStep(0);
    }
    setIsPlaying(true);
  }

  function handleKeyboard(event: KeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("button, input, select")) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextStep();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousStep();
    } else if (event.key.toLowerCase() === "r") {
      event.preventDefault();
      resetRun();
    } else if (event.key === " ") {
      event.preventDefault();
      toggleAutoplay();
    }
  }

  let explanation =
    "Choose a preset or edit an emission. Then advance to calculate one token at a time.";

  if (currentStep === 1) {
    explanation =
      "Initialization copies the emission evidence for “Aspirin” into the first column. There is no previous label yet.";
  } else if (currentStep > 1 && currentStep < MAX_STEP) {
    const token = TOKENS[currentStep - 1];
    explanation = `For “${token}”, each state tests all three incoming paths. The score keeps the maximum; the arrow records which previous label produced it.`;
  } else if (showOptimalPath) {
    explanation = `The largest final score is ${scoreText(decoded.finalScore)}. Following the stored arrows backward recovers ${pathText}.`;
  }

  return (
    <section
      className={`${styles.root} lab-viterbi`}
      aria-labelledby="viterbi-title"
      aria-describedby="viterbi-keyboard-help"
      onKeyDown={handleKeyboard}
      tabIndex={0}
    >
      <header className={styles.header}>
        <div>
          <p className={styles.kicker}>Interactive notebook · 01</p>
          <h2 id="viterbi-title">Viterbi decoder</h2>
          <p className={styles.introduction}>
            Find the highest-scoring label sequence without enumerating every
            possible path.
          </p>
        </div>
        <div className={styles.runState} aria-label="Decoder progress">
          <span>
            Step {currentStep} / {MAX_STEP}
          </span>
          <strong>{stepTitle(currentStep)}</strong>
        </div>
      </header>

      <div className={styles.sequence} aria-label="Input token sequence">
        <span className={styles.sequenceLabel}>x</span>
        {TOKENS.map((token, index) => (
          <span className={styles.token} key={token}>
            <span>{token}</span>
            <small>t{index + 1}</small>
          </span>
        ))}
      </div>

      <div className={styles.progress} aria-hidden="true">
        {Array.from({ length: MAX_STEP + 1 }, (_, step) => (
          <span
            className={
              step === currentStep
                ? styles.progressCurrent
                : step < currentStep
                  ? styles.progressComplete
                  : undefined
            }
            key={step}
          />
        ))}
      </div>

      <div className={styles.workbench}>
        <section className={styles.scorePanel} aria-labelledby="emission-title">
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.panelIndex}>A · local evidence</p>
              <h3 id="emission-title">Emission scores</h3>
            </div>
            <label className={styles.presetControl}>
              <span>Preset</span>
              <select
                value={preset}
                onChange={(event) =>
                  choosePreset(event.target.value as PresetKey)
                }
              >
                {Object.entries(PRESETS).map(([key, value]) => (
                  <option value={key} key={key}>
                    {value.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className={styles.presetNote}>{PRESETS[preset].description}</p>

          <div className={styles.tableViewport}>
            <table className={styles.scoreTable}>
              <caption className={styles.srOnly}>
                Editable emission scores for each token and label
              </caption>
              <thead>
                <tr>
                  <th scope="col">Token</th>
                  {LABELS.map((label) => (
                    <th scope="col" key={label.code}>
                      {label.code}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TOKENS.map((token, tokenIndex) => (
                  <tr key={token}>
                    <th scope="row">{token}</th>
                    {LABELS.map((label, labelIndex) => (
                      <td key={label.code}>
                        <input
                          aria-label={`Emission for ${token}, ${label.code}`}
                          inputMode="decimal"
                          step="0.1"
                          type="number"
                          value={emissionInputs[tokenIndex][labelIndex]}
                          onBlur={() =>
                            normalizeEmission(tokenIndex, labelIndex)
                          }
                          onChange={(event) =>
                            editEmission(
                              tokenIndex,
                              labelIndex,
                              event.target.value,
                            )
                          }
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          className={styles.transitionPanel}
          aria-labelledby="transition-title"
        >
          <div className={styles.panelHeading}>
            <div>
              <p className={styles.panelIndex}>B · sequence prior</p>
              <h3 id="transition-title">Transitions</h3>
            </div>
            <span className={styles.axisNote}>from ↓ · to →</span>
          </div>

          <div className={styles.tableViewport}>
            <table
              className={`${styles.scoreTable} ${styles.transitionTable}`}
            >
              <caption className={styles.srOnly}>
                Transition scores from the row label to the column label
              </caption>
              <thead>
                <tr>
                  <th scope="col">Aᵢⱼ</th>
                  {LABELS.map((label) => (
                    <th scope="col" key={label.code}>
                      {label.code}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LABELS.map((fromLabel, fromIndex) => (
                  <tr key={fromLabel.code}>
                    <th scope="row">{fromLabel.code}</th>
                    {LABELS.map((toLabel, toIndex) => (
                      <td key={toLabel.code}>
                        <span className={styles.fixedScore}>
                          {scoreText(TRANSITIONS[fromIndex][toIndex])}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className={styles.decoder} aria-labelledby="decoder-title">
        <div className={styles.decoderHeading}>
          <div>
            <p className={styles.panelIndex}>C · dynamic program</p>
            <h3 id="decoder-title">Score table + backpointers</h3>
          </div>
          <code>
            δ<sub>t</sub>(j) = e<sub>t</sub>(j) + max
            <sub>i</sub>[δ<sub>t−1</sub>(i) + A<sub>ij</sub>]
          </code>
        </div>

        <div
          className={styles.dpViewport}
          id="viterbi-dp-table"
          tabIndex={0}
          aria-label="Viterbi dynamic programming table; scroll horizontally if needed"
        >
          <table className={styles.dpTable}>
            <caption className={styles.srOnly}>
              Viterbi scores and selected previous labels by token
            </caption>
            <thead>
              <tr>
                <th scope="col">State</th>
                {TOKENS.map((token, tokenIndex) => (
                  <th
                    scope="col"
                    className={
                      tokenIndex === visibleTokens - 1 && !showOptimalPath
                        ? styles.activeColumn
                        : undefined
                    }
                    key={token}
                  >
                    <span>{token}</span>
                    <small>t{tokenIndex + 1}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LABELS.map((label, labelIndex) => (
                <tr key={label.code}>
                  <th scope="row">
                    <span>{label.code}</span>
                    <small>{label.name}</small>
                  </th>
                  {TOKENS.map((token, tokenIndex) => {
                    const isComputed = tokenIndex < visibleTokens;
                    const isCurrent =
                      tokenIndex === visibleTokens - 1 && !showOptimalPath;
                    const isOptimal =
                      showOptimalPath &&
                      decoded.path[tokenIndex] === labelIndex;
                    const previous =
                      decoded.backpointers[tokenIndex][labelIndex];

                    return (
                      <td
                        className={[
                          isComputed ? styles.computedCell : styles.pendingCell,
                          isCurrent ? styles.currentCell : "",
                          isOptimal ? styles.optimalCell : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        key={token}
                      >
                        {isComputed ? (
                          <div className={styles.cellContent}>
                            <strong>
                              {scoreText(decoded.scores[tokenIndex][labelIndex])}
                            </strong>
                            {previous !== null ? (
                              <span className={styles.backpointer}>
                                ← {LABELS[previous].code}
                              </span>
                            ) : (
                              <span className={styles.backpointer}>start</span>
                            )}
                            {isOptimal ? (
                              <span className={styles.pathMarker}>path</span>
                            ) : null}
                          </div>
                        ) : (
                          <span className={styles.pendingMark}>—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className={styles.explanation}>
        <div className={styles.explanationIndex} aria-hidden="true">
          {String(currentStep).padStart(2, "0")}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <strong>{stepTitle(currentStep)}</strong>
          <p>{explanation}</p>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlGroup}>
          <button
            type="button"
            onClick={previousStep}
            disabled={currentStep === 0}
            aria-controls="viterbi-dp-table"
            aria-keyshortcuts="ArrowLeft"
          >
            <span aria-hidden="true">←</span> Previous
          </button>
          <button
            type="button"
            className={styles.primaryControl}
            onClick={nextStep}
            disabled={currentStep === MAX_STEP}
            aria-controls="viterbi-dp-table"
            aria-keyshortcuts="ArrowRight"
          >
            Next <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            onClick={toggleAutoplay}
            aria-pressed={isPlaying}
            aria-controls="viterbi-dp-table"
            aria-keyshortcuts="Space"
          >
            {isPlaying ? "Pause" : "Autoplay"}
          </button>
          <button
            type="button"
            className={styles.resetControl}
            onClick={resetRun}
            aria-keyshortcuts="R"
          >
            Reset
          </button>
        </div>
        <p id="viterbi-keyboard-help">
          Focus this panel: use ←/→ to step, space to play, and R to reset.
        </p>
      </div>
    </section>
  );
}
