# Hoàng — AI portfolio and technical notebook

A multi-route personal portfolio for a Computer Science student focused on
artificial intelligence, biomedical NLP, information retrieval, video
understanding, mathematical foundations, and algorithms implemented from first
principles.

The site is designed as a technical publication and computational notebook—not
a résumé dashboard. It includes long-form MDX articles, mathematical typesetting,
syntax-highlighted code, project case studies, and a functional Viterbi decoder
lab.

## Technology

- Next.js App Router, React Server Components, and TypeScript
- Vinext/Vite for the Cloudflare Workers-compatible Sites build
- Tailwind CSS 4 plus authored editorial CSS and CSS Modules
- Local MDX content with validated frontmatter
- `next-mdx-remote`, `remark-gfm`, `remark-math`, and `rehype-katex`
- `rehype-pretty-code` and Shiki for code rendering
- Motion React for selected interactions
- Playwright for smoke tests and responsive screenshots

No database, authentication, CMS, analytics, or client state framework is
required.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Portfolio overview, research index, selected projects, writing, and current focus |
| `/projects` | Hierarchical project index |
| `/projects/[slug]` | Technical project case study |
| `/blog` | Searchable and tag-filterable publication index |
| `/blog/[slug]` | Technical article with math, code, TOC, and related reading |
| `/lab` | Interactive Viterbi visualizer and visualization roadmap |
| `/about` | Working principles and technical background |
| `/now` | Current research log |
| `/rss.xml` | RSS feed |
| `/sitemap.xml` | Generated sitemap |

## Run locally

Prerequisite: Node.js `>=22.13.0`.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

The development command regenerates the static blog source manifest before
starting. That manifest allows local MDX to be bundled into a serverless worker
without runtime filesystem access.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

`npm test` runs the Playwright smoke suite. The production build uses Vinext and
emits the Cloudflare Workers-compatible output consumed by Sites.

## Add a blog article

1. Add a `.mdx` file to `src/content/blog/`.
2. Include the frontmatter documented in
   [`docs/content-guide.md`](docs/content-guide.md).
3. Write with Markdown, MDX components, LaTeX math, and fenced code blocks.
4. Run `npm run content:generate` (development and production builds do this
   automatically).
5. Run `npm run typecheck` and preview the article.

The content loader validates required fields, calculates reading time, extracts
the table of contents, excludes drafts, sorts by date, and builds adjacent and
related-article relationships.

## Add a project

1. Create a typed project module in `src/content/projects/`.
2. Export it from `src/content/projects/index.ts`.
3. Provide the research question, constraints, architecture, current results,
   failed approaches, lessons, next experiments, technologies, and related
   writing.
4. Keep unverified results explicitly labeled as placeholders.

Static params and project metadata are derived from the local project index.

## Mathematics

Inline math uses `$...$`; display math uses `$$...$$`. `remark-math` parses the
source and `rehype-katex` renders accessible KaTeX markup. Display equations are
contained in horizontally scrollable regions on narrow screens so they never
create page-level overflow.

See [`docs/content-guide.md`](docs/content-guide.md) for matrices, aligned
equations, cases, and notation examples.

## Code highlighting

Fenced code blocks are rendered through `rehype-pretty-code` and Shiki. They
support language grammars, file titles, line numbers, highlighted lines,
internal horizontal scrolling, and an accessible copy action. Example:

````md
```python title="viterbi.py" {8-12}
def decode(emissions, transitions):
    ...
```
````

## Update personal information

All user-replaceable values are centralized in
`src/lib/site-config.ts`:

- production domain: `https://2teachis2learn.io.vn`
- email: `minhhoang2712006@gmail.com`
- GitHub: `https://github.com/hoangthejason/PORTFOLIO`
- CV path: `/cv` (a public CV and achievements page)
- status, last-updated date, and version

The CV route deliberately keeps formal achievements unclaimed until they can be
added with verifiable details. Set `NEXT_PUBLIC_SITE_URL` only when the
deployment environment uses a different production origin.

## Deploy

### Sites (primary)

The repository includes `.openai/hosting.json` and the Sites-compatible Vinext
build. Run `npm run build`; the validated `dist/` output can then be saved and
deployed through Sites.

### Vercel

1. Import the repository into Vercel.
2. Select the Next.js framework preset and Node.js 22 or newer.
3. Set the build command to `npm run build:next`.
4. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin.
5. Deploy, then verify article, math, code, and dynamic project routes.

The checked-in application uses standard App Router APIs. The alternate
`build:next` command regenerates local content and invokes the native Next.js
builder rather than the Sites/Vinext builder.

## Architecture decisions

- The starter’s root `app/` directory is retained because Vinext’s route
  discovery currently expects it; reusable code and content live under `src/`.
- Server Components are the default. Client boundaries are limited to
  navigation, filtering, copying, motion, and the Viterbi visualizer.
- MDX remains the source of truth. A generated TypeScript manifest removes
  runtime filesystem access without introducing a CMS.
- Technical diagrams are DOM/CSS or small semantic SVGs; no WebGL or heavy
  visualization runtime is used.
- The visual system uses square edges, thin rules, indexes, annotations, and
  asymmetric hierarchy to preserve an editorial rather than SaaS character.

Detailed visual and content rules are in
[`docs/design-system.md`](docs/design-system.md) and
[`docs/content-guide.md`](docs/content-guide.md).
