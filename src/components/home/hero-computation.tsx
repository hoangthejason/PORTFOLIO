"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const verticals = Array.from({ length: 9 }, (_, index) => 22 + index * 44);
const horizontals = Array.from({ length: 6 }, (_, index) => 20 + index * 44);

const nodes = [
  { id: "x₁", x: 54, y: 70, kind: "input" },
  { id: "x₂", x: 54, y: 162, kind: "input" },
  { id: "x₃", x: 54, y: 254, kind: "input" },
  { id: "h₁", x: 194, y: 48, kind: "hidden" },
  { id: "h₂", x: 194, y: 117, kind: "hidden" },
  { id: "h₃", x: 194, y: 186, kind: "hidden" },
  { id: "h₄", x: 194, y: 255, kind: "hidden" },
  { id: "ŷ", x: 342, y: 151, kind: "output" },
] as const;

const edges = [
  [54, 70, 194, 48],
  [54, 70, 194, 117],
  [54, 70, 194, 186],
  [54, 162, 194, 48],
  [54, 162, 194, 117],
  [54, 162, 194, 186],
  [54, 162, 194, 255],
  [54, 254, 194, 117],
  [54, 254, 194, 186],
  [54, 254, 194, 255],
  [194, 48, 342, 151],
  [194, 117, 342, 151],
  [194, 186, 342, 151],
  [194, 255, 342, 151],
] as const;

export function HeroComputation() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(true);

  useEffect(() => {
    const onVisibility = () => setActive(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    ref.current.style.setProperty("--graph-x", `${x * 7}px`);
    ref.current.style.setProperty("--graph-y", `${y * 7}px`);
  }

  function resetPointer() {
    ref.current?.style.setProperty("--graph-x", "0px");
    ref.current?.style.setProperty("--graph-y", "0px");
  }

  return (
    <motion.div
      ref={ref}
      className={`hero-computation ${active ? "hero-computation--active" : ""}`}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label="Animated neural computation graph with three inputs, four hidden representations, and one output"
      role="img"
    >
      <div className="hero-computation__chrome">
        <span>COMPUTATION / 01</span>
        <span className="hero-computation__live">
          <i aria-hidden="true" />
          forward pass
        </span>
      </div>

      <div className="hero-computation__stage">
        <svg
          viewBox="0 0 396 302"
          aria-hidden="true"
          focusable="false"
          preserveAspectRatio="xMidYMid meet"
        >
          <g className="graph-grid">
            {verticals.map((x) => (
              <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="302" />
            ))}
            {horizontals.map((y) => (
              <line key={`h-${y}`} x1="0" y1={y} x2="396" y2={y} />
            ))}
          </g>

          <g className="graph-edges">
            {edges.map(([x1, y1, x2, y2], index) => (
              <line
                key={`${x1}-${y1}-${x2}-${y2}`}
                className="graph-edge"
                style={{ "--edge-delay": `${(index % 7) * 0.18}s` } as React.CSSProperties}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
              />
            ))}
          </g>
        </svg>

        <div className="graph-nodes" aria-hidden="true">
          {nodes.map((node, index) => (
            <span
              key={node.id}
              className={`graph-node graph-node--${node.kind}`}
              style={
                {
                  left: `${(node.x / 396) * 100}%`,
                  top: `${(node.y / 302) * 100}%`,
                  "--node-delay": `${index * 0.12}s`,
                } as React.CSSProperties
              }
            >
              {node.id}
            </span>
          ))}
        </div>

        <div className="graph-axis graph-axis--input">INPUT</div>
        <div className="graph-axis graph-axis--latent">REPRESENTATION</div>
        <div className="graph-axis graph-axis--output">PREDICTION</div>
      </div>

      <div className="hero-computation__readout" aria-hidden="true">
        <span>
          <i>z</i> = σ(W<i>x</i> + <i>b</i>)
        </span>
        <span>
          W ∈ ℝ<sup>4×3</sup>
        </span>
        <span>confidence&nbsp; 0.873</span>
      </div>
    </motion.div>
  );
}
