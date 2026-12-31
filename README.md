# design-languages

An open-source, multi-agent skill packaging **137 verified public design systems** into **10 actionable aesthetic archetypes**, ready for **Claude Code, Cursor, Antigravity, Codex, Gemini CLI, Windsurf, GitHub Copilot, OpenCode**, and any agent supporting the [`agentskills.io`](https://agentskills.io/specification) specification.

Includes a zero-build, minimal Swiss showcase & interactive explorer in [`web/`](web/index.html) — live at **[design-languages-livid.vercel.app](https://design-languages-livid.vercel.app)**.

---

## Install Across Any Agent

### Universal CLI (`skills.sh` / Vercel Labs)

```bash
npx skills add Jai0401/design-languages
```

Works directly with **Claude Code, Cursor, Codex, Antigravity, Gemini CLI, Windsurf, GitHub Copilot, and OpenCode**.

### Local / Direct Install by Agent

| Agent | Command |
|---|---|
| **Any agent (local path)** | `npx skills add ./` |
| **Claude Code** | `mkdir -p ~/.claude/skills && cp -r skills/design-languages ~/.claude/skills/` |
| **Cursor** | `mkdir -p ~/.cursor/skills && cp -r skills/design-languages ~/.cursor/skills/` |
| **Codex / Universal (`.agents/`)** | `mkdir -p ~/.agents/skills && cp -r skills/design-languages ~/.agents/skills/` |
| **Antigravity (Global)** | `mkdir -p ~/.gemini/config/skills && cp -r skills/design-languages ~/.gemini/config/skills/` |
| **Antigravity (Workspace)** | `mkdir -p .agents/skills && cp -r skills/design-languages .agents/skills/` |
| **Gemini CLI** | `mkdir -p ~/.gemini/skills && cp -r skills/design-languages ~/.gemini/skills/` |

---

## How Progressive Disclosure Keeps Context Tiny

1. **Discovery (~60 tokens):** Agents read only `name` and `description` from YAML frontmatter at startup.
2. **Activation (`SKILL.md`, <100 lines):** When a UI/design/token task arrives, the agent loads the lean router and selects **one** mode (Build UI, Author `DESIGN.md`, or Research Systems).
3. **Execution (On-demand):** The agent reads **only one** archetype playbook (`references/archetypes/*.md`) or runs `scripts/query.py` against the 137-system JSON corpus.

---

## Repository Structure

```text
design-languages/
├── LICENSE
├── README.md
├── skills/
│   └── design-languages/
│       ├── SKILL.md                         # agentskills.io-compliant progressive router
│       ├── scripts/
│       │   └── query.py                     # Zero-dependency CLI over catalog.json
│       ├── references/
│       │   ├── catalog.json                 # 137 verified public design systems
│       │   ├── index-by-category.md         # Auto-generated fallback index (shell-less agents)
│       │   └── archetypes/                  # 10 actionable playbooks with light/dark CSS tokens
│       └── assets/
│           └── DESIGN.md.template           # Ready-to-fill project DESIGN.md scaffold
├── web/
│   ├── index.html                           # Zero-build Swiss-editorial showcase & explorer
│   ├── styles.css
│   ├── app.js
│   └── data.js                              # Auto-generated from catalog.json + playbooks
└── scripts/
    ├── build-web-data.py                    # Single-source-of-truth sync script
    └── validate-skill.py                    # Spec, link, CLI, and data validator
```

---

## Query CLI

```bash
python3 skills/design-languages/scripts/query.py --stats
python3 skills/design-languages/scripts/query.py --archetype developer --limit 10
python3 skills/design-languages/scripts/query.py --category fintech --has Tokens
python3 skills/design-languages/scripts/query.py --search "dark mode" --stack React
python3 skills/design-languages/scripts/query.py --id vercel-geist --json
```

---

## Minimal Webpage (`web/`)

Open [`web/index.html`](web/index.html) directly in a browser (no build step or CORS issues — data loads via `web/data.js`), or serve locally:

```bash
python3 -m http.server 8080 --directory web
```

Deploy `web/` directly to Vercel, Cloudflare Pages, Netlify, or GitHub Pages as a pure static site.

---

## Regenerating Data & Validating

After editing `catalog.json` or any archetype playbook:

```bash
python3 scripts/build-web-data.py
python3 scripts/validate-skill.py
```

---

## License

MIT — see [LICENSE](LICENSE).
