# DESIGN.md

> Single source of truth for UI aesthetics, tokens, and component-by-component design provenance for the `design-languages` showcase webpage (`web/`). Read this file before modifying any UI code.

## 1. Visual Direction & Component Provenance

- **Product & audience:** Minimal open-source showcase and interactive explorer for the `design-languages` multi-agent skill (designers, frontend engineers, and AI-agent builders).
- **Primary archetype:** **Swiss / Monochrome Minimal** (paired deliberately with specialized archetype patterns at the component level).
- **Primary mode:** Balanced light/dark (`#FAFAFA` near-white light default, `#0A0A0A` near-black dark mode honoring `prefers-color-scheme`).
- **Core thesis:** Single-family Swiss neo-grotesque typography (`Geist` + `Geist Mono`), hairline framing, and tonal ink hierarchy let the 10 diverse archetype specimens carry all color and visual character.

### Component-by-Component Researched Provenance

| Atom / Component | Archetype Strategy | Reference Systems | Design Decision |
|---|---|---|---|
| **Grid, Borders & Surfaces** | Swiss / Monochrome Minimal | [Vercel Geist](https://vercel.com/geist/introduction), [IBM Carbon](https://www.carbondesignsystem.com), [Radix Themes](https://www.radix-ui.com/themes) | Strict `4px` base grid, stepped neutral surfaces (`--bg` → `--surface-1` → `--surface-2`), `1px` hairlines, surgical Geist blue accent. |
| **Masthead & Asymmetric Hero** | Swiss Neo-Grotesque | [Vercel Geist](https://vercel.com/geist/introduction), [Uber Base](https://base.uber.com) | Translucent sticky top bar with blur fallback; upright `Geist` headline (`-0.045em`) with tonal ink contrast and zero eyebrow filler. |
| **Install Snippet & Code Blocks** | Swiss / Monochrome + Developer | [Vercel Geist](https://vercel.com/geist/introduction), [shadcn/ui](https://ui.shadcn.com) | Strict 2-band Geist/shadcn snippet (borderless underline tabs + fixed `30×30px` icon-only copy button + pure command line); zero window dots, zero prose inside the box, quiet 1-line caption outside below. |
| **KPI Metric Ribbon** | High-Density Enterprise | [Tremor](https://www.tremor.so), [JPMorgan Salt](https://www.saltdesignsystem.com/) | `tabular-nums` figures, uppercase monospace labels, crisp proportion bars visualizing verified corpus coverage. |
| **Archetype Specimen Studio** | Expressive + Industrial Precision | [Radix Themes](https://www.radix-ui.com/themes), [Material 3](https://m3.material.io), [Porsche DS](https://designsystem.porsche.com) | Live mini-UI preview cards rendered in each archetype's real tokens, plus an interactive Light/Dark sandbox and inline color-dot CSS tokens. |
| **137-System Data Explorer** | High-Density Enterprise | [AWS Cloudscape](https://cloudscape.design/), [Shopify Polaris](https://shopify.dev/docs/api/polaris), [Elastic EUI](https://eui.elastic.co/) | Unified search toolbar, `Comfortable` / `Compact` density toggle, sortable headers (`aria-sort`), capability chips, and contained overflow. |
| **Slide-Over Detail Drawer** | Platform / OS Native + Headless | [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Stripe Apps UI](https://docs.stripe.com/stripe-apps), [Base UI](https://base-ui.com) | Blurred backdrop, concentric radii, `← Prev` / `Next →` keyboard stepping, copyable `query.py` command, and focus restoration. |
| **Focus, Keyboard & States** | Civic / Ultra-Accessible | [GOV.UK](https://design-system.service.gov.uk), [USWDS](https://designsystem.digital.gov), [React Aria](https://react-aria.adobe.com) | Double-ring `:focus-visible` indicator, `>= 4.5:1` contrast, `/`, `Esc`, `←`/`→` shortcuts, `prefers-reduced-motion`, and `prefers-contrast: more`. |

## 2. Color Tokens (Light & Dark)

```css
:root {
  --bg: #F4F4F5;
  --surface-1: #FFFFFF;
  --surface-2: #EAEAEF;
  --surface-terminal: #111113;
  --terminal-ink: #EDEDED;
  --terminal-muted: #A1A1A1;
  --terminal-border: #262626;
  --border-subtle: #E8E8EC;
  --border: #DCDCE1;
  --border-strong: #171717;
  --ink: #171717;
  --ink-muted: #595960;
  --accent: #0058CC;
  --accent-ink: #FFFFFF;
  --accent-soft: #E8F0FC;
  --success: #0E7A46;
  --warning: #9A5B00;
  --danger: #C92A2A;
  --info: #0058CC;
  --focus-ring: #0058CC;
  --focus-outer: rgba(0, 88, 204, 0.24);
}

[data-theme="dark"] {
  --bg: #0A0A0A;
  --surface-1: #111111;
  --surface-2: #1A1A1A;
  --surface-terminal: #0A0A0A;
  --terminal-ink: #EDEDED;
  --terminal-muted: #A1A1A1;
  --terminal-border: #262626;
  --border-subtle: #1F1F1F;
  --border: #262626;
  --border-strong: #EDEDED;
  --ink: #EDEDED;
  --ink-muted: #A1A1A1;
  --accent: #3291FF;
  --accent-ink: #0A0A0A;
  --accent-soft: rgba(50, 145, 255, 0.14);
  --success: #3ECF8E;
  --warning: #FBBF24;
  --danger: #F87171;
  --info: #3291FF;
  --focus-ring: #3291FF;
  --focus-outer: rgba(50, 145, 255, 0.28);
}
```

## 3. Typography

- **Display / Headings:** `"Geist", -apple-system, BlinkMacSystemFont, system-ui, sans-serif` — upright `600`, tight `-0.045em` hero tracking, tonal ink hierarchy (`--ink` + `--ink-muted`).
- **Body / UI:** `"Geist", -apple-system, BlinkMacSystemFont, system-ui, sans-serif` — base `15px`, crisp `1.55` line-height.
- **Mono / Commands / Numbers:** `"Geist Mono", ui-monospace, monospace` — `tabular-nums` for counts, row indices (`001`–`137`), shortcuts, and CSS token blocks.

## 4. Spacing, Grid & Concentric Radii

- **Base unit:** `4px` (`4, 8, 12, 16, 20, 24, 32, 48, 64, 72`).
- **Container max width:** `1240px`, centered with `24px` horizontal gutters.
- **Radii (concentric):** `--radius-xs: 3px`, `--radius-sm: 4px`, `--radius-md: 8px`, `--radius-lg: 12px`, `--radius-pill: 9999px`.
- **Density modes (catalog table):** Comfortable (`52px+` rows with 1-line summary preview) and Compact (`36px` dense scanning rows).

## 5. Motion & Reduced Motion

- **Easing:** `cubic-bezier(0.2, 0.8, 0.2, 1)` (`--ease`), fast `130ms`, base `220ms`, slow `340ms`.
- **Choreography:** Single restrained hero staggered reveal; damped slide-in on the detail drawer.
- **Accessibility override:** `@media (prefers-reduced-motion: reduce)` disables all transitions, animations, and smooth scrolling.

## 6. Accessibility & Verification Bar

- **WCAG 2.1 AA minimum:** `>= 4.5:1` for body/muted text and buttons; `>= 3:1` for UI boundaries and large headings.
- **Double-ring focus:** `outline: 2px solid var(--focus-ring); outline-offset: 2px; box-shadow: 0 0 0 4px var(--focus-outer);` on `:focus-visible`.
- **Keyboard map:** `/` focuses search, `Esc` closes drawer, `←` / `→` steps systems when drawer is open, `Enter` / `Space` opens table rows.
- **Hard guarantee:** `[hidden] { display: none !important; }` ensures hidden overlays never occlude interactive controls.
