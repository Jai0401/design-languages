# Developer / Dark-First Technical

> Precision dark-native canvases engineered for long sessions, code, logs, observability, and keyboard-first speed.
> **Best fit:** IDEs, observability consoles, API platforms, databases, CI/CD pipelines, AI infrastructure, and CLI web companions.

## Flagship Reference Systems

- **[GitHub Primer](https://primer.style/)** — Exemplar semantic diff, status, and neutral token layers with rock-solid light/dark parity and Octicons.
- **[Supabase Design System](https://supabase.com/design-system)** — Dark-slate surfaces, crisp hairline frames, monospace cues, and restrained emerald brand accents.
- **[Grafana Saga](https://grafana.com/developers/saga/)** — Layered elevation through subtle dark luminance steps paired with signal-clear health semantics.
- **[MongoDB LeafyGreen](https://www.mongodb.design/)** — Technical slate neutrality anchored by botanical green accents and crisp documentation typography.
- **[Palantir Blueprint](https://blueprintjs.com/)** — Desktop-caliber dark theme supporting ultra-dense analytical tables, popovers, and compact controls.
- **[NVIDIA Elements](https://nvidia.github.io/elements/)** — Operational AI/robotics UI precision complete with a native MCP server and portable `DESIGN.md` spec.
- **[Razorpay Blade](https://blade.razorpay.com/)** — Developer-grade fintech clarity with hierarchical semantic tokens across web and React Native.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #0D1117;
  --surface: #141922;
  --surface-subtle: #1B222E;
  --border: #262E3D;
  --border-strong: #3E4C63;
  --ink: #E6EDF3;
  --ink-muted: #9BA7B8;
  --accent: #3ECF8E;
  --accent-ink: #071A11;
  --accent-soft: rgba(62, 207, 142, 0.14);
  --success: #3FB950;
  --warning: #D29922;
  --danger: #F85149;
  --info: #58A6FF;
  --focus-ring: #58A6FF;

  --font-display: "Plus Jakarta Sans", "IBM Plex Sans", system-ui, sans-serif;
  --font-body: "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Fira Code", ui-monospace, monospace;

  --space-unit: 4px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-pill: 9999px;
  --shadow-sm: 0 1px 0 rgba(0, 0, 0, 0.4);
  --shadow-md: 0 12px 32px rgba(0, 0, 0, 0.45);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
}

[data-theme="light"] {
  --bg: #F6F8FA;
  --surface: #FFFFFF;
  --surface-subtle: #EFF2F6;
  --border: #D0D7DE;
  --border-strong: #8C959F;
  --ink: #1F2328;
  --ink-muted: #59636E;
  --accent: #0F8A56;
  --accent-ink: #FFFFFF;
  --accent-soft: rgba(15, 138, 86, 0.1);
  --focus-ring: #0969DA;
}
```

## Layout & Component Grammar

- **Elevation by surface luminance:** Express depth by stepping background lightness (`--bg` → `--surface` → `--surface-subtle`) with `1px solid var(--border)` edges rather than heavy drop shadows on dark canvases.
- **Command-first navigation:** Pair a slim persistent sidebar (`220px–240px`) or minimal top bar with a visible `Cmd+K` / `/` quick-jump trigger styled as a monospace `<kbd>` chip.
- **Code & telemetry styling:** Use `--font-mono` with `tabular-nums` for IDs, hashes, latency values, JSON payloads, API keys, and timestamps; add one-click icon copy buttons that swap to a checkmark with zero layout shift.
- **Install & code snippets:** Keep code surfaces strictly pure code (two bands: compact tab-and-copy-icon header + scrollable command line). Keep explanatory prose, notes, and footnotes outside below the snippet border, and avoid decorative window chrome dots or rainbow syntax clutter on single-line shell commands.
- **Semantic status discipline:** Reserve green/amber/red strictly for live operational status (healthy, degraded, failing) and diffs — keep chrome neutral.
- **Forms & compact inputs:** Slightly tighter `32px–36px` control heights with clear focus borders and inline error descriptions directly beneath the field.

## Accessibility & Quality Guardrails

- Avoid pure `#000000` background paired with pure `#FFFFFF` text to minimize halation on OLED/high-DPI screens; use deep slate-charcoal (`#0D1117`) and soft crisp ink (`#E6EDF3`).
- Keep muted labels at `>= 4.5:1` contrast (dark UIs frequently regress by using dim `#555` captions).
- Pair every status color with an icon or explicit text label so logs, diffs, and alerts remain readable under color-vision deficiency.
- Guarantee full keyboard operability (`Tab`, arrow keys in command palettes/tabs, `Esc` to dismiss drawers/modals) with high-visibility `--focus-ring`.
