# Editorial / Publishing

> Reading-first authority built on expressive serif/sans contrast, warm paper surfaces, broadsheet column rhythm, and disciplined typographic craft.
> **Best fit:** Newsrooms, essays, magazines, research reports, financial briefings, documentation hubs, and content-rich product launches.

## Flagship Reference Systems

- **[Financial Times Origami](https://origami.ft.com)** — Unmistakable warm newsprint paper tint paired with authoritative serif journalism and crisp data visuals.
- **[The Guardian Source](https://theguardian.design)** — Bold editorial blue, punchy highlight accents, and distinct broadsheet headline-to-body pacing.
- **[The Washington Post WPDS](https://build.washingtonpost.com)** — Ink-black editorial precision modernized with accessible Radix primitives and clean UI tokens.
- **[BBC GEL](https://bbc.github.io/gel/)** — Benchmark broadcast typography, resilient responsive article grids, and rigorous WCAG accessibility.
- **[Mozilla Protocol](https://protocol.mozilla.org)** — High-contrast editorial web storytelling with flexible multi-brand theme tokens.
- **[Morningstar Design System (MDS)](https://designsystem.morningstar.com/)** — Research-driven financial readability uniting editorial type with clean charting components.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #FBF8F3;
  --surface: #FFFFFF;
  --surface-subtle: #F2ECE1;
  --border: #DDD5C7;
  --border-strong: #1B1A17;
  --ink: #1B1A17;
  --ink-muted: #575248;
  --accent: #B42318;
  --accent-ink: #FFFFFF;
  --accent-soft: #FDF2F1;
  --success: #1B6B46;
  --warning: #8C5000;
  --danger: #B42318;
  --info: #184E77;
  --focus-ring: #184E77;

  --font-display: "Instrument Serif", "Newsreader", Georgia, serif;
  --font-body: "Source Serif 4", "Newsreader", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --space-unit: 8px;
  --radius-sm: 0px;
  --radius-md: 2px;
  --radius-lg: 4px;
  --radius-pill: 9999px;
  --shadow-sm: none;
  --shadow-md: 0 8px 24px rgba(27, 26, 23, 0.08);
  --ease: cubic-bezier(0.2, 0.6, 0.2, 1);
}

[data-theme="dark"] {
  --bg: #12110F;
  --surface: #1A1916;
  --surface-subtle: #24221E;
  --border: #33302A;
  --border-strong: #ECE7DC;
  --ink: #F2ECE1;
  --ink-muted: #B8B0A0;
  --accent: #F06454;
  --accent-ink: #12110F;
  --accent-soft: rgba(240, 100, 84, 0.14);
  --focus-ring: #6BA4D4;
}
```

## Layout & Component Grammar

- **Measure & reading comfort:** Constrain prose columns to `60ch–68ch` with generous line-height (`1.6–1.72`) and clear paragraph rhythm (`1.1em–1.25em` spacing).
- **Typographic hierarchy over boxes:** Use sharp horizontal rules (`1px` and `2px solid var(--border-strong)`), uppercase sans-serif eyebrows (`0.7rem`, `+0.1em` tracking), drop caps or pull quotes, and large serif headlines instead of rounded card soup.
- **Role-separated font pairing:** Reserve display serif for titles and pull quotes, crisp body serif (or clean humanist sans) for long-form prose, geometric sans for nav/buttons/captions, and monospace for dates, issue numbers, and footnotes.
- **Asymmetric broadsheet grids:** Combine a dominant lead story (`7–8` columns) with hairline-divided secondary columns (`4–5` columns) separated by thin vertical rules on desktop.
- **Sharp geometry:** Keep corners crisp (`0px–2px`) with zero decorative shadows; rely on paper-tint shifts (`--bg` vs `--surface-subtle`) for callouts and sidebars.

## Accessibility & Quality Guardrails

- Preserve crisp print-inspired contrast (`>= 7:1` for primary reading prose wherever practical; minimum `4.5:1` for eyebrows, captions, and bylaws).
- Provide unmistakable underlined links with `text-underline-offset: 0.2em` and visible `:focus-visible` outlines.
- Use proper semantic document structure (`article`, `header`, `figure`, `figcaption`, `blockquote`, `time`, sequential `h1–h4`).
- Include skip-to-content links and uncluttered reading margins free of sticky popups or competing animations.
