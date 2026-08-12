# Design system

## Intent

The portfolio is a warm editorial workspace for an AI/ML researcher. It should
feel human, rigorous, and quietly playful: oversized type and generous space do
most of the visual work, while computational diagrams explain real systems.
Coral is used as punctuation, never as decoration without purpose.

## Color tokens

The default theme is warm light and the dark theme is a direct tonal inversion.
Both themes use the same semantic tokens so pages, MDX components, and lab
controls remain coherent.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | `#f5f5f2` | `#111111` | Primary page field |
| `--background-elevated` | `#ecece7` | `#191919` | Figures and inset work areas |
| `--surface` | `#ffffff` | `#1f1f1f` | Interactive surfaces |
| `--surface-soft` | `#e7e7e2` | `#292929` | Quiet secondary states |
| `--foreground` | `#111111` | `#f5f5f2` | Primary text |
| `--foreground-muted` | `#555550` | `#b9b9b2` | Supporting copy |
| `--foreground-subtle` | `#777770` | `#8f8f89` | Metadata and annotations |
| `--accent` | `#ff5a36` | `#ff6b4a` | Focus, action, and sparing emphasis |
| `--border` | `rgba(17,17,17,.16)` | `rgba(245,245,242,.16)` | Quiet division |
| `--border-strong` | `rgba(17,17,17,.38)` | `rgba(245,245,242,.38)` | Structural boundaries |

All foreground and control combinations should retain comfortable WCAG AA
contrast. Never lower body-copy contrast to create atmosphere.

## Typography

Three roles are used:

- Manrope: body copy, interface text, and compact headings.
- Instrument Serif: oversized editorial statements and expressive display type.
- Geist Mono: equations, metadata, indexes, labels, and code.

Display headings use fluid `clamp()` scales, tight line height, and restrained
negative tracking. Article prose remains around 18px with a line height near
1.8 and a maximum line length around 72 characters. Labels may be small only
when they are supplementary and use increased spacing.

## Spacing and layout

- Desktop content max-width: `1360px`.
- Gutters scale fluidly from 20px on mobile to 56px on wide screens.
- Major sections use approximately 104–176px of vertical space.
- One-pixel rules, baseline alignment, and whitespace create hierarchy.
- Border radii are absent or minimal; circles are reserved for graph nodes.
- Desktop composition is asymmetric. Mobile recomposes diagrams and metadata
  rather than shrinking desktop layouts.

Cards are used only for functional groupings such as lab controls or technical
figures. Project and writing collections are editorial rows and spreads.

## Navigation

The header is sticky and compact. The wordmark combines `HOÀNG` with the role
label, while the primary routes are Work, Notes, Lab, About, and Now. A visible
theme control persists the visitor's choice. Mobile uses an intentional
full-screen navigation composition with large route labels, contact information,
body-scroll locking, and Escape-key support.

Every interactive element has a visible coral focus outline. The skip link
appears on keyboard focus.

## Motion

Motion communicates state or computation:

- the representation graph carries a signal through its active path;
- project pipelines show data moving in one direction;
- links and navigation use small line or arrow transitions;
- Viterbi controls update the dynamic-programming state;
- theme and mobile navigation transitions are brief and spatially consistent.

`prefers-reduced-motion` disables continuous movement and shortens transitions.
No information or interaction depends on animation.

## Content components

`Callout`, `Definition`, `Theorem`, `Proof`, `EquationNote`, `Algorithm`,
`Figure`, `Metric`, `CodeGroup`, and `References` share thin rules, monospace
labels, semantic theme tokens, and readable page-level composition. Code and
display equations scroll internally on narrow screens. Copy feedback uses
`aria-live`.

## Guardrails

Do not introduce blue-purple or rainbow gradients, glassmorphism, neon glow,
random particles, equal-card bento grids, dashboard decoration, skill bars,
framework logo clouds, fake terminal chrome, decorative 3D objects, or
scroll-jacking. Extend the existing editorial grammar with type, rule,
annotation, equation, system diagram, or evidence.
