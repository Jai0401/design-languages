# High-Density Enterprise

> Structured, calm operational power built for dense tables, multi-step workflows, role-based dashboards, and reliable decision-making.
> **Best fit:** B2B SaaS consoles, CRMs, ERPs, cloud admin portals, institutional finance, analytics, and commerce back-offices.

## Flagship Reference Systems

- **[AWS Cloudscape](https://cloudscape.design/)** — Predictable table, filter-bar, wizard, and split-panel floorplans optimized for complex cloud operations.
- **[JPMorgan Chase Salt](https://www.saltdesignsystem.com/)** — Industry-leading 4-density-mode scaling grid implemented in zero-runtime CSS custom properties.
- **[Shopify Polaris](https://shopify.dev/docs/api/polaris)** — Uncluttered merchant-admin hierarchy balancing crisp white cards, muted gray frames, and plain-language microcopy.
- **[Atlassian Design System](https://atlassian.design/)** — Mature semantic elevation, color, and motion tokens unifying dense collaboration tools.
- **[Adobe Spectrum](https://spectrum.adobe.com)** — Neutral, precision-calibrated chrome supporting multi-scale density and strict accessibility across pro workflows.
- **[Twilio Paste](https://paste.twilio.design/)** — Exemplary accessibility guarantees paired with crisp enterprise readability and content standards.
- **[Elastic UI (EUI)](https://eui.elastic.co/)** — High-throughput search bars, query filters, and analytical workspaces with dependable dark-mode parity.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #F3F5F8;
  --surface: #FFFFFF;
  --surface-subtle: #EAEFF5;
  --border: #D5DCE6;
  --border-strong: #8D9BB0;
  --ink: #172133;
  --ink-muted: #50607A;
  --accent: #0B5FFF;
  --accent-ink: #FFFFFF;
  --accent-soft: #EBF2FF;
  --success: #0C7A4B;
  --warning: #9C5D00;
  --danger: #C52828;
  --info: #0B5FFF;
  --focus-ring: #0B5FFF;

  --font-display: "IBM Plex Sans", "Plus Jakarta Sans", system-ui, sans-serif;
  --font-body: "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", "JetBrains Mono", ui-monospace, monospace;

  --space-unit: 4px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-pill: 9999px;
  --shadow-sm: 0 1px 2px rgba(23, 33, 51, 0.06);
  --shadow-md: 0 6px 18px rgba(23, 33, 51, 0.1);
  --ease: cubic-bezier(0.2, 0.0, 0.2, 1);
}

[data-theme="dark"] {
  --bg: #0F141D;
  --surface: #161D29;
  --surface-subtle: #1F2838;
  --border: #2B364A;
  --border-strong: #556682;
  --ink: #E8EEF7;
  --ink-muted: #9BAAC2;
  --accent: #4D8DFF;
  --accent-ink: #081224;
  --accent-soft: rgba(77, 141, 255, 0.16);
  --success: #34D399;
  --warning: #FBBF24;
  --danger: #F87171;
  --info: #60A5FA;
  --focus-ring: #6BA1FF;
}
```

## Layout & Component Grammar

- **Standardized shell:** Fixed top utility bar (`48px–56px`), collapsible left navigation rail (`220px–256px`), breadcrumb/page-header band with clear primary + secondary actions, and scrollable fluid main canvas.
- **Density modes:** Support comfortable (`44px` rows) and compact (`32px–36px` rows) table densities via a single spacing token multiplier rather than ad-hoc overrides.
- **Data tables first:** Sticky column headers, sortable columns, inline filter chips, bulk-selection action bar, right-aligned `tabular-nums` financials, and helpful empty/error states with recovery actions.
- **Cards as functional containers:** Group related controls inside bordered white `--surface` cards over a softly tinted `--bg` canvas; include clear card headers with optional contextual action menus.
- **Forms & validation:** Top-aligned concise labels, optional helper text, inline field-level error messages linked with `aria-describedby`, and explicit destructive confirmation modals naming the affected record.

## Accessibility & Quality Guardrails

- Keep text hierarchy predictable (`12px` metadata, `13px–14px` table/body, `20px–24px` page title) so users scan dense screens effortlessly without zooming.
- Preserve `>= 4.5:1` contrast across table cells, badges, disabled-vs-muted states, and active nav indicators.
- Ensure horizontal table overflow stays contained inside a scrollable wrapper with sticky primary identifier columns — prevent whole-page horizontal scrolling.
- Maintain clear keyboard traversal across data grids, filter dropdowns, pagination, and modals; return focus to the trigger when drawers close.
