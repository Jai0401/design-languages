# Swiss / Monochrome Minimal

> Stark architectural clarity where hairline rules, tight geometric typography, and disciplined negative space carry all hierarchy.
> **Best fit:** Developer platforms, SaaS dashboards, design tools, fintech exchanges, galleries, and documentation portals.

## Flagship Reference Systems

- **[Vercel Geist](https://vercel.com/geist/introduction)** — Near-white/near-black contrast anchored by Geist Sans, Geist Mono, and surgical single-accent restraint.
- **[IBM Carbon Design System](https://www.carbondesignsystem.com)** — Mathematical 2x grid discipline, sharp corners, and crisp monochrome gray scales paired with IBM Plex.
- **[Uber Base](https://base.uber.com)** — High-contrast black-and-white utility punctuated by decisive blue states and brisk motion curves.
- **[Coinbase Design System (CDS)](https://cds.coinbase.com/)** — Light/dark token parity and crisp geometric type tailored for high-trust financial data.
- **[shadcn/ui](https://ui.shadcn.com)** — Composable zinc/slate hairline primitives with zero decorative bloat.
- **[Radix Themes](https://www.radix-ui.com/themes)** — Harmonious 12-step neutral/accent color scales ensuring legible hover, active, and subtle surfaces.
- **[Artsy Palette](https://palette.artsy.net)** — Gallery-white restraint designed to frame content without UI competition.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #FAFAFA;
  --surface: #FFFFFF;
  --surface-subtle: #F2F2F0;
  --border: #E5E5E3;
  --border-strong: #171717;
  --ink: #171717;
  --ink-muted: #525252;
  --accent: #0070F3;
  --accent-ink: #FFFFFF;
  --accent-soft: #EBF4FF;
  --success: #0E7A46;
  --warning: #9A5B00;
  --danger: #C92A2A;
  --info: #0066CC;
  --focus-ring: #0070F3;

  --font-display: "Geist", "IBM Plex Sans", system-ui, sans-serif;
  --font-body: "Geist", "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "Geist Mono", "IBM Plex Mono", ui-monospace, monospace;

  --space-unit: 4px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 10px;
  --radius-pill: 9999px;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.06);
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
}

[data-theme="dark"] {
  --bg: #0A0A0A;
  --surface: #111111;
  --surface-subtle: #1A1A1A;
  --border: #262626;
  --border-strong: #EDEDED;
  --ink: #EDEDED;
  --ink-muted: #A1A1A1;
  --accent: #3291FF;
  --accent-ink: #0A0A0A;
  --accent-soft: rgba(50, 145, 255, 0.14);
  --focus-ring: #3291FF;
}
```

## Layout & Component Grammar

- **Grid & spacing:** Align to a strict `4px` base grid inside a centered `1200px–1280px` container. Separate sections with full-bleed `1px solid var(--border)` rules rather than heavy shaded bands.
- **Navigation:** Single-row `56px–64px` top bar with hairline bottom border, minimal wordmark, 3–5 concise links, and one high-contrast action button.
- **Typography:** Tighten tracking on display headings (`-0.03em` to `-0.04em`), pair with `14px–15px` crisp body copy, and reserve monospace for metadata, badges, shortcuts, and tabular figures.
- **Cards:** Flat `--surface` blocks framed by `1px solid var(--border)` with sharp-to-subtle corners (`4px–10px`). Convey hover by darkening the border to `--border-strong` instead of lifting with large shadows.
- **Buttons:** Solid monochrome ink (`--ink` background with `--bg` text) for primary actions; hairline outline for secondary; reserve `--accent` for links, focus rings, and key active states.
- **Tables & lists:** Crisp row hairlines, zero zebra striping, generous horizontal cell padding, and right-aligned `tabular-nums` columns.
- **Install & code snippets:** Keep code surfaces strictly pure code — two bands only (a compact `40px` borderless underline-tab header with a fixed-width icon-only copy button, plus the horizontally scrollable command line). Place any short 1-line helper caption outside below the border, and skip decorative macOS window dots or inner footers.

## Accessibility & Quality Guardrails

- Maintain at least `4.5:1` contrast on `--ink-muted` against both `--bg` and `--surface` (avoid washed-out `#A3A3A3` body text on light backgrounds).
- Apply `2px solid var(--focus-ring)` with `2px` offset on `:focus-visible` so hairline monochrome controls remain unmistakable during keyboard navigation.
- Replace stacked shadows and gradients with decisive typography scale, whitespace, and hairline alignment.
- Honor `prefers-reduced-motion: reduce` by removing transitions and keeping hover shifts instant.
