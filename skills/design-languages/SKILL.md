---
name: design-languages
description: Use when choosing a visual direction, building or styling UI components and pages, creating a DESIGN.md specification, or referencing real-world company design systems, design tokens, typography, color palettes, or accessibility patterns (such as Vercel Geist, IBM Carbon, Apple HIG, Material 3, Shopify Polaris, GitHub Primer, or GOV.UK).
license: MIT
metadata:
  version: "1.0.0"
  systems: "137"
  archetypes: "10"
---

# Design Languages

A curated, progressive-disclosure reference covering **137 verified public design systems** distilled into **10 actionable aesthetic archetypes**. Commit to one coherent visual direction, load only the reference file your branch needs, and express it through clean semantic design tokens.

## Choose Your Mode

Take only the branch that matches the task:

- **Mode A — Build or style UI:** Pick **one** archetype from the routing table below, read only that single playbook under `references/archetypes/`, and implement using its CSS custom properties, typography pairing, component grammar, and accessibility guardrails.
- **Mode B — Author a project `DESIGN.md`:** Pick one archetype (and optionally inspect 1–3 reference systems via `scripts/query.py`), read `assets/DESIGN.md.template` and the chosen archetype playbook, then write a concrete project-root `DESIGN.md` with no leftover placeholders.
- **Mode C — Research or compare real design systems:** Run `python3 scripts/query.py` to filter the canonical 137-system corpus (`references/catalog.json`). If no shell is available, read `references/index-by-category.md`. Report only verified URLs and facts returned by the corpus.

## Archetype Routing Table

Choose **one** primary archetype per product or surface before loading a playbook:

| Archetype | Pick When | Flagship References | Playbook |
|---|---|---|---|
| **Swiss / Monochrome Minimal** | Developer SaaS, docs, galleries, crisp exchanges, stark minimal tools | Vercel Geist, IBM Carbon, Uber Base, Coinbase CDS, shadcn/ui, Radix Themes | [swiss-monochrome.md](references/archetypes/swiss-monochrome.md) |
| **Developer / Dark-First Technical** | Observability, IDEs, APIs, databases, AI/infra consoles, log viewers | GitHub Primer, Supabase, Grafana Saga, Palantir Blueprint, NVIDIA Elements | [developer-dark.md](references/archetypes/developer-dark.md) |
| **High-Density Enterprise** | B2B consoles, CRMs, ERPs, institutional finance, commerce back-offices | AWS Cloudscape, JPMorgan Salt, Shopify Polaris, Atlassian, Adobe Spectrum | [enterprise-dense.md](references/archetypes/enterprise-dense.md) |
| **Platform / OS Native** | iOS/macOS/Windows/Android/Linux apps, IDE plugins, host extensions | Apple HIG, Fluent 2, WinUI 3, Android Design, GNOME HIG, Stripe Apps UI | [platform-native.md](references/archetypes/platform-native.md) |
| **Warm / Humanist Consumer** | Marketplaces, travel, consumer mobile, health portals, retail | Pinterest Gestalt, Kiwi Orbit, Skyscanner Backpack, REI Cedar, Doctolib Oxygen | [humanist-consumer.md](references/archetypes/humanist-consumer.md) |
| **Playful / Expressive Brand** | EdTech, bold consumer launches, social/community, tactile apps | Material 3, Duolingo, monday.com Vibe, HeroUI, daisyUI, Orange ODS | [playful-expressive.md](references/archetypes/playful-expressive.md) |
| **Editorial / Publishing** | Magazines, newsrooms, essays, research reports, typography-led sites | FT Origami, The Guardian Source, Washington Post WPDS, BBC GEL, Protocol | [editorial-publishing.md](references/archetypes/editorial-publishing.md) |
| **Civic / Ultra-Accessible** | Government, healthcare, banking/insurance forms, high-trust public UI | GOV.UK, USWDS, NHS Digital, France DSFR, Canada.ca, Wikimedia Codex | [civic-accessible.md](references/archetypes/civic-accessible.md) |
| **Automotive / Industrial Precision** | Mobility, transit, hardware/robotics HMIs, CAD, luxury engineering | Porsche DS, Volvo Cars DS, Audi UI, Deutsche Bahn UX, Siemens iX | [automotive-industrial.md](references/archetypes/automotive-industrial.md) |
| **Headless / Composable Web** | Multi-brand systems, white-label UIs, custom-skinned primitive libraries | Cloudflare Kumo, Base UI, React Aria, Ariakit, Web Awesome, ING Lion | [headless-composable.md](references/archetypes/headless-composable.md) |

> Do **not** load all 10 playbooks at once. Read only the single archetype playbook that fits the task.

## Querying the 137-System Corpus

Use `scripts/query.py` (zero-dependency Python 3; locates `references/catalog.json` automatically from any working directory):

```bash
python3 scripts/query.py --stats
python3 scripts/query.py --archetype swiss --limit 10
python3 scripts/query.py --category fintech --has Tokens
python3 scripts/query.py --search "dark mode" --stack React
python3 scripts/query.py --id nvidia-elements --json
```

Run `python3 scripts/query.py --help` for all flags (`--category`, `--archetype`, `--has`, `--stack`, `--id`, `--list-archetypes`, `--list-categories`, `--limit`, `--json`).

For shell-less environments, read [index-by-category.md](references/index-by-category.md).

## Key Patterns

- **Commit before styling:** Declare one archetype and one mode (light-first or dark-first) up front; blend traits only deliberately (for example, *High-Density Enterprise* layout with *Developer / Dark-First* luminance).
- **Tokenize everything visible:** Define `:root` (and alternate theme) CSS custom properties for `--bg`, `--surface`, `--border`, `--ink`, `--ink-muted`, `--accent`, semantic status colors, font stacks, radii, and spacing before styling components.
- **Avoid generic AI tropes (v1 & v2):** Skip both purple-gradient-on-white SaaS templates and the newer cliché of `ALL-CAPS · DOT · MONO` eyebrows stacked over italic coral/vermilion serif headlines on dark developer pages. Match type personality to the domain, and build hierarchy through scale, weight, and tonal ink contrast.
- **Verify real references:** Copy company documentation and repository URLs verbatim from `scripts/query.py` or `references/index-by-category.md` rather than guessing domains from memory.

## Completion Criteria

- [ ] Exactly **one** primary archetype playbook was loaded and applied (unless comparing multiple systems in Mode C).
- [ ] All colors, typography, spacing, radii, and focus states flow through CSS custom properties / theme tokens.
- [ ] Text contrast meets **WCAG 2.1 AA** (`>= 4.5:1` body, `>= 3:1` large text and control boundaries), with visible `:focus-visible` outlines and `prefers-reduced-motion` support.
- [ ] Every external design-system URL cited came directly from `references/catalog.json` (via `scripts/query.py` or `references/index-by-category.md`).
