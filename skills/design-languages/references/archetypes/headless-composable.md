# Headless / Composable Web

> Behavior-first, token-decoupled component architecture — rock-solid WAI-ARIA mechanics ready to wear any brand skin.
> **Best fit:** Multi-brand design systems, white-label platforms, component-library foundations, SDKs, and custom-skinned web apps.

## Flagship Reference Systems

- **[Cloudflare Kumo](https://kumo-ui.com/)** — Sharp compact product UI built on Base UI headless primitives and semantic Tailwind v4 tokens.
- **[Base UI](https://base-ui.com)** — Unstyled, strictly accessible React primitives with clean state attributes and zero visual lock-in.
- **[React Aria](https://react-aria.adobe.com)** — Gold-standard keyboard, touch, focus, screen-reader, and internationalization hooks for custom design systems.
- **[Ariakit](https://ariakit.com)** — Composable low-level React primitives featuring crisp WAI-ARIA ergonomics and minimal overhead.
- **[Web Awesome](https://webawesome.com)** — Standards-based Web Components styled with CSS cascade layers and OKLCH theming (successor to Shoelace).
- **[ING Lion](https://lion.js.org/)** — Strictly unstyled white-label banking Web Components built around localization and behavior.
- **[VTEX Shoreline](https://shoreline.vtex.com/)** — Clean commerce back-office system built with decoupled data-attribute style hooks and two-layer CSS variables.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  /* Layer 1: Primitive intent aliases */
  --bg: oklch(0.985 0.002 260);
  --surface: oklch(1 0 0);
  --surface-subtle: oklch(0.955 0.004 260);
  --border: oklch(0.89 0.008 260);
  --border-strong: oklch(0.65 0.015 260);
  --ink: oklch(0.2 0.01 260);
  --ink-muted: oklch(0.46 0.015 260);
  --accent: oklch(0.54 0.18 262);
  --accent-ink: oklch(0.99 0 0);
  --accent-soft: oklch(0.94 0.04 262);
  --success: oklch(0.52 0.15 152);
  --warning: oklch(0.62 0.15 70);
  --danger: oklch(0.55 0.21 25);
  --info: oklch(0.54 0.18 262);
  --focus-ring: oklch(0.54 0.18 262);

  --font-display: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-body: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --space-unit: 4px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 10px;
  --radius-pill: 9999px;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 8px 20px rgba(0, 0, 0, 0.08);
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
}

[data-theme="dark"] {
  --bg: oklch(0.16 0.008 260);
  --surface: oklch(0.2 0.01 260);
  --surface-subtle: oklch(0.25 0.012 260);
  --border: oklch(0.32 0.012 260);
  --border-strong: oklch(0.55 0.018 260);
  --ink: oklch(0.95 0.004 260);
  --ink-muted: oklch(0.72 0.012 260);
  --accent: oklch(0.7 0.16 262);
  --accent-ink: oklch(0.15 0.01 260);
  --accent-soft: oklch(0.28 0.06 262);
  --focus-ring: oklch(0.74 0.15 262);
}
```

## Layout & Component Grammar

- **Separate behavior from skin:** Use proven accessible primitives (Base UI, React Aria, Ariakit, Radix, or native HTML `<dialog>` / Popover API) for focus trapping, roving tabindex, dismissal, and ARIA semantics — keep visual styling in clean semantic CSS tokens or `@layer` rules.
- **State-attribute styling:** Style interactive states declaratively via `[data-state="open"]`, `[data-selected]`, `[data-disabled]`, and `[aria-expanded="true"]` rather than brittle imperative class toggling.
- **Two-tier token contracts:** Alias semantic surface/ink/accent tokens cleanly (`--surface`, `--border`, `--accent`) so swapping an entire customer or brand theme requires overriding only one `:root` block.
- **OKLCH perceptual uniformity:** Prefer OKLCH scales so light and dark themes keep predictable lightness steps and contrast ratios across hue swaps.
- **Composable slots:** Expose clean part names (`Trigger`, `Content`, `Item`, `Header`, `Footer`) with sensible zero-config spacing and radii.

## Accessibility & Quality Guardrails

- Inherit and verify WAI-ARIA authoring patterns: proper `role`, `aria-controls`, `aria-expanded`, `aria-activedescendant`, and focus restoration on close.
- Support full keyboard navigation (`Tab`, `Arrow` keys, `Home`/`End`, `Enter`, `Space`, `Escape`) on every composite widget.
- Keep visible focus rings independent from hover/active styling using `:focus-visible`.
- Test theme overrides against `4.5:1` text contrast and `3:1` control boundary contrast in both light and dark modes.
