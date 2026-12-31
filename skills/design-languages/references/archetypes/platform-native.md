# Platform / OS Native

> Familiar, optically refined interfaces that feel born into the user's operating system or host workspace.
> **Best fit:** Native mobile/desktop apps, browser UIs, IDE plugins, dashboard extensions, and cross-platform productivity suites.

## Flagship Reference Systems

- **[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)** — Optical-precision hierarchy, San Francisco type, SF Symbols, and translucent spatial depth across every Apple device.
- **[Microsoft Fluent 2](https://fluent2.microsoft.design)** — Softly layered productivity materials with cross-platform tokens bridging web, Windows, iOS, and Android.
- **[Windows App Design (WinUI 3)](https://learn.microsoft.com/en-us/windows/apps/design/)** — Native Mica/Acrylic materials, Segoe UI Variable type, and high-contrast Windows 11 control patterns.
- **[Google Android Design](https://developer.android.com/design)** — Adaptive layouts spanning phones, foldables, tablets, Wear OS, and TV with Material You theming.
- **[GNOME HIG](https://developer.gnome.org/hig/)** — Calm, uncluttered Linux header-bar simplicity with adaptive Adwaita containers.
- **[IntelliJ Platform UI Guidelines](https://jetbrains.design/intellij/)** — Dense tool-window, dialog, and ExpUI iconography specs tailored for IDE extensions.
- **[Stripe Apps UI Extensions](https://docs.stripe.com/stripe-apps)** — Constrained host-native drawer patterns ensuring extensions match Stripe's exact craft.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #F5F5F7;
  --surface: rgba(255, 255, 255, 0.88);
  --surface-subtle: #EAEAEF;
  --border: rgba(0, 0, 0, 0.1);
  --border-strong: rgba(0, 0, 0, 0.24);
  --ink: #1D1D1F;
  --ink-muted: #595960;
  --accent: #0071E3;
  --accent-ink: #FFFFFF;
  --accent-soft: rgba(0, 113, 227, 0.12);
  --success: #1D8A4E;
  --warning: #A66000;
  --danger: #D70015;
  --info: #0071E3;
  --focus-ring: #0071E3;

  --font-display: -apple-system, BlinkMacSystemFont, "Segoe UI Variable", "SF Pro Display", system-ui, sans-serif;
  --font-body: -apple-system, BlinkMacSystemFont, "Segoe UI Variable", "SF Pro Text", system-ui, sans-serif;
  --font-mono: ui-monospace, "SF Mono", "Cascadia Mono", monospace;

  --space-unit: 4px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-pill: 9999px;
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-md: 0 10px 30px rgba(0, 0, 0, 0.12);
  --ease: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

[data-theme="dark"] {
  --bg: #161618;
  --surface: rgba(34, 34, 38, 0.86);
  --surface-subtle: #2C2C31;
  --border: rgba(255, 255, 255, 0.12);
  --border-strong: rgba(255, 255, 255, 0.28);
  --ink: #F5F5F7;
  --ink-muted: #A9A9B2;
  --accent: #2997FF;
  --accent-ink: #071929;
  --accent-soft: rgba(41, 151, 255, 0.18);
  --focus-ring: #2997FF;
}
```

## Layout & Component Grammar

- **Respect host idioms:** Mirror native navigation placement (tab bars on mobile, master-detail split views on tablet/desktop, compact sidebar toolbars in IDE/extension hosts).
- **Translucent depth with fallbacks:** Apply subtle `backdrop-filter: blur(16px)` on sticky toolbars, popovers, and sheets while pairing it with high-opacity fallback fills so text stays readable when transparency is reduced.
- **Concentric corner radii:** Keep nested corner radii mathematically aligned (`outer-radius = inner-radius + padding`) for optical harmony.
- **Consistent control ergonomics:** Hit targets `>= 44×44px` on touch surfaces; crisp `28px–34px` controls on pointer-driven desktop workspaces.
- **Iconography & system symbols:** Use a single uniform icon stroke weight matching the surrounding text optical weight (`1.5px–1.75px`).

## Accessibility & Quality Guardrails

- Respect OS preferences: `prefers-color-scheme`, `prefers-reduced-motion`, `prefers-reduced-transparency`, and `prefers-contrast: more`.
- Support dynamic text scaling (`rem` units and flexible wrapping containers) so enlarged accessibility fonts never clip labels or truncate buttons.
- Provide native-feeling keyboard shortcuts (`Esc`, arrow-key roving focus, `Enter`/`Space`) and clear focus rings.
- Defer to the platform's own terminology and action order (e.g., Cancel / Confirm conventions for the host environment).
