# Design system

## Intent

The interface combines an AI research portfolio, mathematical notebook,
technical journal, and small computational laboratory. Its character comes from
composition, typography, rules, indexes, and meaningful technical diagrams—not
decorative effects.

## Color tokens

| Token | Value | Use |
| --- | --- | --- |
| `--background` | `#06111f` | Primary page field |
| `--background-elevated` | `#0b1828` | Article tools and diagrams |
| `--surface` | `#102033` | Selected interactive states |
| `--surface-soft` | `#14263a` | Secondary controls |
| `--foreground` | `#f7f8f2` | Primary text |
| `--foreground-warm` | `#f1f0e8` | Editorial emphasis |
| `--foreground-muted` | `#b3bfce` | Supporting copy |
| `--foreground-subtle` | `#8190a3` | Metadata and annotations |
| `--accent` | `#f3df8b` | Focus, active state, and sparing emphasis |
| `--accent-strong` | `#ffe69a` | Keyboard focus |
| `--border` | `rgba(255,255,255,.10)` | Quiet division |
| `--border-strong` | `rgba(255,255,255,.18)` | Structural boundaries |

Muted text is intentionally lighter than the initial palette suggestion to
keep body and metadata contrast comfortable against deep navy.

## Typography

Three roles are used:

- Space Grotesk: headings and large editorial statements.
- Geist: body copy and interface text.
- Geist Mono: equations metadata, indexes, labels, and code.

Article prose is approximately 18px with a line height near 1.8 and a maximum
line length around 72 characters. Headings use restrained negative tracking;
metadata uses uppercase monospace with extra tracking. Body copy is never set in
tiny type.

## Spacing and layout

- Desktop content max-width: `1280px`.
- Primary desktop gutters: 24–48px, increasing naturally on wide displays.
- Article prose is narrower than page chrome.
- Major sections use 92–168px vertical space, separated by one-pixel rules.
- Internal spacing follows an approximate 4/8px rhythm.
- Border radii are absent or minimal. Circles are reserved for nodes and status.

Desktop composition is intentionally asymmetric. Mobile does not merely stack
desktop cards: metadata moves below titles, project architecture becomes a
vertical pipeline, workstreams become records, and publication entries expose
their key metadata in a second row.

## Navigation

The header is sticky, 72px on desktop and 66px on compact screens. It includes:

- the H mark and name;
- current-status signal;
- indexed route labels;
- an accent rule for the active route;
- a keyboard-operable mobile menu with Escape support.

Every interactive element has a visible pale-yellow focus outline. The
skip-to-content link appears on keyboard focus.

## Motion

Motion communicates state or computation:

- computation graph edges pulse in sequence;
- project pipeline signals move in the direction of data flow;
- active navigation and links use small line/arrow transitions;
- Viterbi steps update the dynamic-programming state;
- hero parallax is limited to seven pixels.

Decorative animation pauses when the tab is hidden where practical.
`prefers-reduced-motion` reduces transitions and disables continuous movement.
No content depends on motion for meaning.

## Article components

`Callout`, `Definition`, `Theorem`, `Proof`, `EquationNote`, `Algorithm`,
`Figure`, `Metric`, `CodeGroup`, and `References` share:

- square, thin boundaries;
- monospace labels;
- accent only for hierarchy;
- readable copy on the page background;
- no giant enclosing article card.

Code and display equations scroll internally on narrow screens. Copy feedback
uses `aria-live`.

## Forbidden patterns

Do not introduce:

- blue-purple or rainbow gradients;
- glassmorphism as a general surface treatment;
- neon glow or random particle fields;
- generic equal-card bento layouts;
- dashboard charts, skill bars, or KPI decoration;
- framework logo clouds;
- fake terminal windows or macOS traffic lights;
- decorative 3D spheres or “AI brain” imagery;
- pill badges for ordinary metadata;
- scroll-jacking or paragraph-by-paragraph reveal animation;
- low-contrast gray or body copy below a comfortable reading size.

New work should extend the publication grammar: index, rule, annotation,
equation, system diagram, or evidence.
