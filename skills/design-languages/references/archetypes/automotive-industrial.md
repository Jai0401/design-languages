# Automotive / Industrial Precision

> Machined, high-contrast engineering clarity built to stay crisp at a glance — from dark cockpits and control rooms to daylight transit signage.
> **Best fit:** Automotive configurators, mobility/transit systems, hardware companions, CAD/robotics dashboards, manufacturing SCADA, and luxury engineering brands.

## Flagship Reference Systems

- **[Porsche Design System](https://designsystem.porsche.com)** — Razor-sharp monochrome restraint, bespoke geometric typography, and calibrated motion engineering.
- **[Volvo Cars Web Design System](https://designsystem.volvocars.com)** — Scandinavian calm combining generous negative space, crisp CSS primitives, and quiet confidence.
- **[Audi UI](https://styleguide.audi.com)** — Disciplined monochrome grids punctuated by sparing signal-red states across web and MMI screens.
- **[Deutsche Bahn DB UX](https://design-system.deutschebahn.com)** — High-contrast outdoor legibility, DB Red anchors, and tabular transit precision.
- **[Siemens Industrial Experience (iX)](https://ix.siemens.io)** — Dark-capable industrial UI with tight operational layouts and 500+ engineering icons.
- **[Škoda Flow Design System](https://flow.skoda-brand.com)** — Unified modern emerald-and-dark identity bridging customer apps and infotainment interfaces.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #F4F5F6;
  --surface: #FFFFFF;
  --surface-subtle: #E7E9EC;
  --border: #CFD4DA;
  --border-strong: #141618;
  --ink: #0E1012;
  --ink-muted: #4A5158;
  --accent: #D5001C;
  --accent-ink: #FFFFFF;
  --accent-soft: #FCE8EB;
  --success: #007A4D;
  --warning: #B86100;
  --danger: #D5001C;
  --info: #005EB8;
  --focus-ring: #005EB8;

  --font-display: "Space Grotesk", "IBM Plex Sans", system-ui, sans-serif;
  --font-body: "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --space-unit: 4px;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 4px;
  --radius-pill: 9999px;
  --shadow-sm: none;
  --shadow-md: 0 12px 28px rgba(14, 16, 18, 0.14);
  --ease: cubic-bezier(0.25, 0.1, 0.25, 1);
}

[data-theme="dark"] {
  --bg: #0E1012;
  --surface: #161A1E;
  --surface-subtle: #20262C;
  --border: #2F373F;
  --border-strong: #E9ECEF;
  --ink: #F2F4F6;
  --ink-muted: #A3ADB8;
  --accent: #FF3B50;
  --accent-ink: #0E1012;
  --accent-soft: rgba(255, 59, 80, 0.14);
  --focus-ring: #4DA3FF;
}
```

## Layout & Component Grammar

- **Rigid geometric precision:** Sharp corners (`2px–4px`), exact `4px` grid alignment, crisp borders, and zero whimsical gradients or bouncy shadows.
- **Glanceable telemetry:** Display key specifications, speeds, ETAs, pricing, and status metrics using large `tabular-nums` figures paired with compact uppercase unit labels (`kWh`, `ms`, `km/h`, `°C`).
- **Dual-environment readiness:** Design cleanly for both high-luminance daylight readability (high-contrast monochrome + signal accent) and glare-free low-light cockpit/control-room dark themes.
- **Disciplined signal accent:** Keep 92%+ of the interface monochrome; deploy the single signal hue (e.g. signal red, electric cyan, or emerald) exclusively for critical alerts, active route lines, or primary CTAs.
- **Deliberate, damped motion:** Use swift linear-deceleration curves (`cubic-bezier(0.25, 0.1, 0.25, 1)`, `180ms–260ms`) evoking mechanical precision without overshoot.

## Accessibility & Quality Guardrails

- Target generous contrast (`>= 7:1` on primary telemetry and controls when practical) for outdoor glare and low-light environments.
- Never convey fault, brake, or safety status by color alone — pair signal red/amber/green with geometric icons (`triangle`, `square`, `circle`) and explicit labels.
- Keep touch controls large (`>= 48×48px`) on vehicle, kiosk, and industrial HMI viewports to minimize error rates.
- Preserve strict keyboard focus visibility and honor `prefers-reduced-motion: reduce`.
