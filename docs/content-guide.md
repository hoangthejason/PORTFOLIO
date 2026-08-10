# Content guide

## Blog frontmatter

Blog articles live in `src/content/blog/` and use `.mdx`.

```yaml
---
title: "Understanding Viterbi Decoding in Linear-Chain CRFs"
slug: "understanding-viterbi-decoding-in-linear-chain-crfs"
description: "A derivation of Viterbi decoding from dynamic programming principles."
date: "2026-07-28"
updated: "2026-07-28"
tags:
  - NLP
  - CRF
  - Dynamic Programming
series: "Structured Prediction"
category: "Structured prediction"
question: "How can a global sequence decision be solved by local recurrences?"
draft: false
featured: true
---
```

Required fields are `title`, `description`, `date`, and a non-empty `tags`
array. Dates use `YYYY-MM-DD`. `slug` is optional but recommended; if supplied,
it must be lowercase kebab-case. Drafts are excluded from public indexes.

Headings at levels two through four become the table of contents. Use one page
title from frontmatter; begin the article body with `##`.

After editing content, run:

```bash
npm run content:generate
```

The dev and build commands run this automatically.

## Project content

Projects are typed modules under `src/content/projects/`. Each project includes:

- title, summary, status, start/end or current date;
- technologies;
- research question;
- constraints;
- system architecture stages;
- current results;
- failed approaches;
- lessons;
- next experiments;
- related writing.

Never invent performance results. Use explicit labels such as “placeholder
metric” or “evaluation pending” until a value is verified.

## MDX components

### Callout

```mdx
<Callout title="Implementation note" tone="note">
  Mask padded positions before the maximization step.
</Callout>
```

Use `tone="note"`, `tone="warning"`, or `tone="insight"` only when the
distinction helps reading.

### Definition, theorem, and proof

```mdx
<Definition term="Backpointer">
  The maximizing predecessor stored for a dynamic-programming state.
</Definition>

<Theorem title="Optimal substructure">
  Every prefix of the optimal path is optimal for its ending state.
</Theorem>

<Proof>
  Replace a non-optimal prefix with a better prefix ending in the same state;
  the remaining suffix is unchanged, contradicting optimality.
</Proof>
```

### Equation note

```mdx
<EquationNote symbol={"A_{ij}"}>
  Transition score from label \(i\) to label \(j\).
</EquationNote>
```

### Algorithm and code group

```mdx
<Algorithm name="Viterbi decoding" complexity={"O(TK^2)"}>
  Initialize, recurse, terminate, then backtrack.
</Algorithm>
```

`CodeGroup` groups alternate implementations or languages; keep each example
short enough to compare meaningfully.

### Figure and metric

```mdx
<Figure number={1} caption="Dynamic-programming lattice for three tokens.">
  {/* semantic diagram or responsive image */}
</Figure>

<Metric label="Entity-linking top-1 accuracy" value="Evaluation pending" />
```

Figures need numbered captions and meaningful alternative text for images.
Metrics must state whether they are measured, estimated, or placeholders.

### References

```mdx
<References
  items={[
    {
      label: "Lafferty, McCallum, and Pereira (2001)",
      href: "https://doi.org/10.5555/645530.655813",
      detail: "Conditional Random Fields",
    },
  ]}
/>
```

Prefer stable paper or official documentation links.

## Mathematics

Inline notation:

```md
The label sequence is $y_{1:T}$.
```

Display notation:

```md
$$
\delta_t(j)
=
\max_i\left[
\delta_{t-1}(i) + A_{ij} + s_t(j,\mathbf{x})
\right]
$$
```

Aligned derivations:

```md
$$
\begin{aligned}
\hat{\mathbf y}
&= \arg\max_{\mathbf y} S(\mathbf x,\mathbf y) \\
&= \arg\max_{\mathbf y}
\left(
\sum_t s_t(y_t,\mathbf x)
+ \sum_{t=2}^{T} A_{y_{t-1},y_t}
\right).
\end{aligned}
$$
```

KaTeX supports matrices, cases, sums, products, integrals, derivatives,
probability, and optimization notation. Long equations scroll inside their
display container; do not add manual line breaks purely for one device width.

## Code blocks

Use a recognized Shiki language and a concise filename:

````md
```python title="viterbi.py" {6-10}
def viterbi(emissions, transitions):
    scores = emissions[0]
    backpointers = []
    for step in emissions[1:]:
        candidates = scores[:, None] + transitions
        backpointers.append(candidates.argmax(axis=0))
        scores = candidates.max(axis=0) + step
```
````

Highlighted line metadata is optional. Code blocks already include line
numbers, horizontal scrolling, contrast, and copy feedback. Avoid decorative
terminal chrome.

For pseudocode, use `text` with a descriptive title:

````md
```text title="Viterbi recurrence"
for t = 2..T
  for current label j
    score[t, j] = max_i(score[t-1, i] + transition[i, j]) + emission[t, j]
```
````

## Writing style

- State the technical question early.
- Derive symbols before relying on them.
- Separate measured evidence from intuition.
- Include failure modes and implementation details.
- Prefer modest, falsifiable claims.
- Do not add institutions, rankings, publications, or results that have not
  been provided and verified.
