# Civic / Ultra-Accessible

> Zero-ambiguity public utility built for everyone — maximum legibility, plain language, forgiving forms, and unwavering WCAG compliance.
> **Best fit:** Government portals, healthcare patient services, banking/insurance onboarding, legal/compliance tools, encyclopedias, and high-trust public apps.

## Flagship Reference Systems

- **[GOV.UK Design System](https://design-system.service.gov.uk)** — Gold standard for plain-language forms, one-thing-per-page flows, and unmistakable black/yellow focus indicators.
- **[U.S. Web Design System (USWDS)](https://designsystem.digital.gov)** — Authoritative federal blue palette, Public Sans/Merriweather type, and rigorous token-based accessibility.
- **[NHS Digital Service Manual](https://service-manual.nhs.uk/design-system)** — Calm, reassuring healthcare clarity engineered for stressed or vulnerable patients.
- **[Système de Design de l'État (DSFR)](https://www.systeme-de-design.gouv.fr)** — Crisp institutional identity balancing editorial clarity with strict RGAA accessibility.
- **[Canada.ca Design System](https://design.canada.ca)** — Bilingual top-task patterns built for high-trust citizen self-service.
- **[Wikimedia Codex](https://doc.wikimedia.org/codex/)** — Global LTR/RTL readiness, neutral readability, and accessible translatable components.
- **[Westpac GEL](https://gel.westpacgroup.com.au/)** — Multi-brand banking system proving strict WCAG AA accessibility scales cleanly across themes.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #FFFFFF;
  --surface: #FFFFFF;
  --surface-subtle: #F3F2F1;
  --border: #B1B4B6;
  --border-strong: #0B0C0C;
  --ink: #0B0C0C;
  --ink-muted: #505A5F;
  --accent: #1D70B8;
  --accent-ink: #FFFFFF;
  --accent-soft: #E8F1F8;
  --success: #00703C;
  --warning: #B54708;
  --danger: #D4351C;
  --info: #1D70B8;
  --focus-ring: #FFDD00;
  --focus-ink: #0B0C0C;

  --font-display: "Public Sans", "Atkinson Hyperlegible", system-ui, sans-serif;
  --font-body: "Public Sans", "Atkinson Hyperlegible", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  --space-unit: 4px;
  --radius-sm: 0px;
  --radius-md: 2px;
  --radius-lg: 4px;
  --radius-pill: 9999px;
  --shadow-sm: none;
  --shadow-md: 0 2px 0 #0B0C0C;
  --ease: linear;
}

[data-theme="dark"] {
  --bg: #111417;
  --surface: #1A1F24;
  --surface-subtle: #242B31;
  --border: #5E6A73;
  --border-strong: #FFFFFF;
  --ink: #FFFFFF;
  --ink-muted: #CBD2D8;
  --accent: #6BB4F5;
  --accent-ink: #0B0C0C;
  --accent-soft: rgba(107, 180, 245, 0.16);
  --focus-ring: #FFDD00;
  --focus-ink: #0B0C0C;
}
```

## Layout & Component Grammar

- **High-visibility double focus state:** Pair a solid yellow highlight (`--focus-ring: #FFDD00`) with a crisp black bottom border/outline so focused links, buttons, and inputs are impossible to miss on any background.
- **Forgiving, single-column forms:** Stack inputs vertically with clear `16px–19px` body text, `2px solid var(--border-strong)` field borders, explicit hint text above the field, and an **Error Summary** box at the top of the page linking directly to each invalid field.
- **Plain language first:** Prefer short sentences, active verbs ("Check your answers", "Apply for a permit"), and clear consequence wording instead of clever copy or unexplained acronyms.
- **Explicit status & banners:** Use left-bordered callouts (`border-left: 6px solid var(--accent)`) for warnings, confirmations, and inset notes so meaning persists without color alone.
- **Progressive task completion:** Show clear step headers, summary lists with inline **Change** links, and unmistakable confirmation panels with reference numbers.

## Accessibility & Quality Guardrails

- Target **WCAG 2.1 AA minimum (AAA where possible)**: body copy at `>= 16px`, line-height `1.5`, crisp `>= 7:1` ink contrast on primary content, and `>= 3:1` on form input boundaries.
- Never disable buttons to hide validation rules — keep primary actions enabled, validate on submit, and explain clearly how to fix each issue.
- Support `400%` browser zoom, keyboard-only navigation, screen-reader live regions (`aria-live="polite"`), and complete RTL mirroring when localized.
- Minimize decorative motion (`transition: none` or instant state swaps) so interfaces stay predictable and calm for vestibular-sensitive users.
