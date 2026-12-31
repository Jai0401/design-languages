# Warm / Humanist Consumer

> Approachable, trustworthy, human-centered clarity built to lower friction, earn warmth, and let photography or everyday tasks shine.
> **Best fit:** Marketplaces, travel booking, consumer mobile apps, digital health, outdoor retail, social platforms, and SMB onboarding.

## Flagship Reference Systems

- **[Pinterest Gestalt](https://gestalt.pinterest.systems)** — Soft rounded geometry and airy neutral framing that let rich photography lead effortlessly.
- **[Kiwi.com Orbit](https://orbit.kiwi)** — Friendly teal accents, clear card hierarchy, and mobile-first itinerary patterns for complex travel flows.
- **[Skyscanner Backpack](https://skyscanner.design)** — High-legibility search and pricing UI unified across web, iOS, and Android.
- **[REI Cedar](https://cedar.rei.com)** — Grounded outdoor warmth, sturdy accessible controls, and clear, unpretentious tone of voice.
- **[eBay Evo / Playbook](https://playbook.ebay.com/design-system)** — Expressive marketplace warmth paired with rigorous accessibility annotations.
- **[Decathlon Vitamin](https://www.decathlon.design/)** — Energetic retail clarity with clean multi-platform tokens and crisp iconography.
- **[Doctolib Oxygen](https://oxygen.doctolib.design)** — Calm, empathetic healthcare UX writing and low-friction form flows for patients.

## Starter Design Tokens (CSS Custom Properties)

```css
:root {
  --bg: #FAF8F4;
  --surface: #FFFFFF;
  --surface-subtle: #F2EFE9;
  --border: #E5E0D6;
  --border-strong: #C2B9A8;
  --ink: #22201C;
  --ink-muted: #5C574E;
  --accent: #0F766E;
  --accent-ink: #FFFFFF;
  --accent-soft: #E6F4F2;
  --success: #1D7A4C;
  --warning: #B45309;
  --danger: #C2352B;
  --info: #1D6FA5;
  --focus-ring: #0F766E;

  --font-display: "Plus Jakarta Sans", "Nunito Sans", system-ui, sans-serif;
  --font-body: "Plus Jakarta Sans", "Source Sans 3", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --space-unit: 8px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-pill: 9999px;
  --shadow-sm: 0 2px 6px rgba(34, 32, 28, 0.05);
  --shadow-md: 0 10px 28px rgba(34, 32, 28, 0.08);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

[data-theme="dark"] {
  --bg: #161513;
  --surface: #1F1E1B;
  --surface-subtle: #292723;
  --border: #36332D;
  --border-strong: #575248;
  --ink: #F5F2EB;
  --ink-muted: #B8B1A3;
  --accent: #2DD4BF;
  --accent-ink: #072622;
  --accent-soft: rgba(45, 212, 191, 0.14);
  --focus-ring: #2DD4BF;
}
```

## Layout & Component Grammar

- **Generous breathing room:** Use an `8px` spacing rhythm with open section padding (`48px–80px`) and warm off-white surfaces (`#FAF8F4`) so pages feel calm and inviting rather than stark or clinical.
- **Friendly geometry:** Pair `12px–20px` card radii with pill buttons (`--radius-pill`) for primary CTAs and soft subtle shadows on hover.
- **Content-first hierarchy:** Frame high-resolution photography, avatars, and real-world imagery with consistent aspect ratios (`4:3`, `16:10`, `1:1`) and concise 1–2 line captions.
- **Guided task flows:** Break booking, checkout, or onboarding into calm progressive steps with clear progress indicators, transparent totals, and reassuring inline helper text.
- **Conversational voice:** Write active, reassuring microcopy ("Save changes", "Choose your arrival date") rather than stiff system jargon.

## Accessibility & Quality Guardrails

- Keep warm pastel accents for tinted backgrounds (`--accent-soft`) and reserve saturated, high-contrast tokens (`>= 4.5:1`) for text, icons, and buttons.
- Size touch targets generously (`>= 44×44px`) with clear vertical spacing so thumb navigation on mobile never mis-taps.
- Provide descriptive alt text for lifestyle/product photography and explicit `aria-label` text on favorite/bookmark icon buttons.
- Respect `prefers-reduced-motion` while keeping subtle tactile feedback (`150ms–220ms`) snappy and reassuring.
