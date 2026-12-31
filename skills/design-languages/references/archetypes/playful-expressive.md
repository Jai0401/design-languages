# Playful / Expressive Brand

> Energetic, unmistakably memorable interfaces powered by bold brand color, rounded geometry, tactile depth, and joyful motion physics.
> **Best fit:** EdTech, consumer brands, gaming companions, creative marketing sites, community platforms, and lifestyle apps.

## Flagship Reference Systems

- **[Google Material Design 3](https://m3.material.io)** — Dynamic tonal color palettes, generous pill shapes, and expressive spring-based motion physics.
- **[Duolingo Design Guidelines](https://design.duolingo.com)** — Chunky, tactile controls, vivid Feather Green identity, mascot art direction, and joyful voice rules.
- **[monday.com Vibe Design System](https://vibe.monday.com/)** — Energetic color-coded work states paired with approachable rounded components.
- **[HeroUI](https://heroui.com)** — Luminous rounded components built on Tailwind v4 and React Aria with smooth interactive transitions.
- **[daisyUI](https://daisyui.com)** — Rich semantic theme presets ranging from soft pastels to high-energy brand palettes.
- **[Orange Design System (ODS)](https://system.design.orange.com)** — Bold high-contrast black, white, and vivid orange accents engineered for accessible consumer reach.
- **[JD.com NutUI](https://nutui.jd.com/)** — High-energy mobile retail cards and touch-friendly components designed for playful shopping flows.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #FFFDF7;
  --surface: #FFFFFF;
  --surface-subtle: #F7F2FF;
  --border: #E5DCF5;
  --border-strong: #231838;
  --ink: #1B1429;
  --ink-muted: #5A4E73;
  --accent: #6D28D9;
  --accent-ink: #FFFFFF;
  --accent-soft: #EFE8FF;
  --success: #16A34A;
  --warning: #D97706;
  --danger: #E11D48;
  --info: #0284C7;
  --focus-ring: #6D28D9;

  --font-display: "Bricolage Grotesque", "Plus Jakarta Sans", system-ui, sans-serif;
  --font-body: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --space-unit: 8px;
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-pill: 9999px;
  --shadow-sm: 0 3px 0 rgba(27, 20, 41, 0.14);
  --shadow-md: 0 6px 0 rgba(27, 20, 41, 0.14);
  --ease: cubic-bezier(0.34, 1.56, 0.64, 1);
}

[data-theme="dark"] {
  --bg: #141020;
  --surface: #1D1730;
  --surface-subtle: #282040;
  --border: #3A2F5C;
  --border-strong: #F2ECFF;
  --ink: #F5F1FF;
  --ink-muted: #B9ACD4;
  --accent: #A78BFA;
  --accent-ink: #141020;
  --accent-soft: rgba(167, 139, 250, 0.18);
  --focus-ring: #C4B5FD;
}
```

## Layout & Component Grammar

- **Tactile controls:** Pair rounded buttons (`14px–9999px`) with crisp bottom depth ledges (`0 3px 0`) that press down on `:active` for gratifying physical feedback.
- **One hero hue + disciplined companions:** Let one bold signature accent dominate CTAs and progress markers while limiting supporting hues to semantic badges, illustrations, and celebration moments.
- **Expressive typography:** Give headlines personality with slightly heavier weights (`700–800`), tight leading (`1.05–1.15`), and generous scale jumps over calm, readable body copy.
- **Chunky visual progress:** Favor clear milestone bars, streaks, pill chips, and celebratory empty states with succinct, witty encouragement.
- **Staggered choreography:** Use brisk spring easing (`cubic-bezier(0.34, 1.56, 0.64, 1)`) for entrance pops, tab pills, and reward confirmations — keep durations short (`180ms–320ms`).

## Accessibility & Quality Guardrails

- Pair playful color surfaces with dark crisp ink (`>= 4.5:1`); verify bright yellows, limes, and oranges always carry dark text rather than white.
- Keep motion delight optional: disable bounce/scale springs under `@media (prefers-reduced-motion: reduce)` and provide clean instant opacity/color swaps.
- Prevent decorative stickers, blobs, or mascots from overlapping focusable controls or obstructing text reflow on narrow screens.
- Balance personality with clear affordances: buttons must still look unmistakably clickable, and form errors must remain clear and encouraging.
