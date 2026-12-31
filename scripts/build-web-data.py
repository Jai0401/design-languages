#!/usr/bin/env python3
"""Single-source-of-truth generator for index-by-category.md and web/data.js."""

from __future__ import annotations

import json
import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILL_DIR = ROOT / "skills" / "design-languages"
CATALOG_PATH = SKILL_DIR / "references" / "catalog.json"
ARCHETYPES_DIR = SKILL_DIR / "references" / "archetypes"
INDEX_OUT = SKILL_DIR / "references" / "index-by-category.md"
WEB_DATA_OUT = ROOT / "web" / "data.js"

CATEGORY_ORDER = [
    "Big Tech, OS & Hardware",
    "Developer Tools, Cloud & Data",
    "Enterprise SaaS & Collaboration",
    "Fintech, Banking & Commerce",
    "Consumer, Media, Travel & Mobility",
    "Telecom & Healthcare",
    "Government & Public Sector",
    "Modern Open-Source Web UI",
]

ARCHETYPE_MAP = [
    ("swiss-monochrome", "Swiss / Monochrome Minimal"),
    ("developer-dark", "Developer / Dark-First Technical"),
    ("enterprise-dense", "High-Density Enterprise"),
    ("platform-native", "Platform / OS Native"),
    ("humanist-consumer", "Warm / Humanist Consumer"),
    ("playful-expressive", "Playful / Expressive Brand"),
    ("editorial-publishing", "Editorial / Publishing"),
    ("civic-accessible", "Civic / Ultra-Accessible"),
    ("automotive-industrial", "Automotive / Industrial Precision"),
    ("headless-composable", "Headless / Composable Web"),
]


def parse_css_vars(block: str) -> dict[str, str]:
    vars_found: dict[str, str] = {}
    for match in re.finditer(r"(--[a-z0-9-]+)\s*:\s*([^;]+);", block):
        key = match.group(1).strip()
        val = match.group(2).strip()
        if not val.startswith("/*"):
            vars_found[key] = val
    return vars_found


def parse_archetype(slug: str, archetype_name: str, systems_by_arch: dict[str, list[dict]]) -> dict:
    md_path = ARCHETYPES_DIR / f"{slug}.md"
    if not md_path.exists():
        raise FileNotFoundError(f"Missing archetype playbook: {md_path}")
    text = md_path.read_text(encoding="utf-8")

    title_match = re.search(r"^#\s+(.+)$", text, flags=re.MULTILINE)
    thesis_match = re.search(r"^>\s+(.+)$", text, flags=re.MULTILINE)
    fit_match = re.search(r"\*\*Best fit:\*\*\s*(.+)$", text, flags=re.MULTILINE)

    css_match = re.search(r"```css\s*(.*?)\s*```", text, flags=re.DOTALL)
    css_block = css_match.group(1).strip() if css_match else ""

    root_match = re.search(r":root\s*\{([^}]*)\}", css_block, flags=re.DOTALL)
    root_vars = parse_css_vars(root_match.group(1)) if root_match else {}

    alt_match = re.search(r'\[data-theme="(?:dark|light)"\]\s*\{([^}]*)\}', css_block, flags=re.DOTALL)
    alt_vars = dict(root_vars)
    if alt_match:
        alt_vars.update(parse_css_vars(alt_match.group(1)))

    default_mode = "dark" if slug == "developer-dark" else "light"

    def extract_swatches(vmap: dict[str, str]) -> dict[str, str]:
        return {
            "bg": vmap.get("--bg", "#FAFAFA"),
            "surface": vmap.get("--surface", "#FFFFFF"),
            "surface_subtle": vmap.get("--surface-subtle", vmap.get("--bg", "#F2F2F0")),
            "border": vmap.get("--border", "#E5E5E5"),
            "border_strong": vmap.get("--border-strong", vmap.get("--ink", "#171717")),
            "ink": vmap.get("--ink", "#171717"),
            "ink_muted": vmap.get("--ink-muted", "#525252"),
            "accent": vmap.get("--accent", "#0070F3"),
            "accent_ink": vmap.get("--accent-ink", "#FFFFFF"),
            "accent_soft": vmap.get("--accent-soft", "rgba(0, 112, 243, 0.12)"),
            "success": vmap.get("--success", "#0E7A46"),
            "radius_sm": vmap.get("--radius-sm", "4px"),
            "radius_md": vmap.get("--radius-md", "6px"),
            "radius_pill": vmap.get("--radius-pill", "9999px"),
            "shadow_sm": vmap.get("--shadow-sm", "none"),
        }

    flagships = []
    flag_sec = re.search(r"## Flagship Reference Systems\s*(.*?)\n## ", text, flags=re.DOTALL)
    if flag_sec:
        for line in flag_sec.group(1).splitlines():
            m = re.match(r"-\s+\*\*\[([^\]]+)\]\(([^)]+)\)\*\*\s+[—-]\s+(.+)", line.strip())
            if m:
                flagships.append(
                    {"label": m.group(1), "url": m.group(2), "lesson": m.group(3)}
                )

    return {
        "slug": slug,
        "name": archetype_name,
        "title": title_match.group(1).strip() if title_match else archetype_name,
        "thesis": thesis_match.group(1).strip() if thesis_match else "",
        "best_fit": fit_match.group(1).strip() if fit_match else "",
        "playbook_path": f"skills/design-languages/references/archetypes/{slug}.md",
        "count": len(systems_by_arch[archetype_name]),
        "default_mode": default_mode,
        "swatches": extract_swatches(root_vars),
        "alt_swatches": extract_swatches(alt_vars),
        "fonts": {
            "display": root_vars.get("--font-display", ""),
            "body": root_vars.get("--font-body", ""),
            "mono": root_vars.get("--font-mono", ""),
        },
        "tokens_css": css_block,
        "flagships": flagships,
    }


def build_index_markdown(systems: list[dict]) -> str:
    by_cat: dict[str, list[dict]] = defaultdict(list)
    for s in systems:
        by_cat[s["category"]].append(s)

    lines = [
        "# Design Systems Index by Category",
        "",
        f"Auto-generated from `catalog.json` ({len(systems)} verified public design systems). "
        "Use `scripts/query.py` when a shell is available; read this file as a shell-less fallback.",
        "",
    ]

    for cat in CATEGORY_ORDER:
        entries = by_cat[cat]
        lines.append(f"## {cat} ({len(entries)})")
        lines.append("")
        lines.append("| ID | Company & System | Archetype | Docs | Repo / Assets |")
        lines.append("|---|---|---|---|---|")
        for s in entries:
            repo_cell = f"[Link]({s['repo_or_tokens_url']})" if s.get("repo_or_tokens_url") else "—"
            lines.append(
                f"| `{s['id']}` | **{s['company']}** — {s['name']} | "
                f"{s['aesthetic_archetype']} | [Docs]({s['url']}) | {repo_cell} |"
            )
        lines.append("")

    return "\n".join(lines).rstrip() + "\n"


def main() -> None:
    systems = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))

    systems_by_arch: dict[str, list[dict]] = defaultdict(list)
    for s in systems:
        systems_by_arch[s["aesthetic_archetype"]].append(s)

    archetypes = [parse_archetype(slug, name, systems_by_arch) for slug, name in ARCHETYPE_MAP]

    # Write shell-less reference index
    index_md = build_index_markdown(systems)
    INDEX_OUT.write_text(index_md, encoding="utf-8")

    cat_counts = Counter(s["category"] for s in systems)
    payload = {
        "meta": {
            "total_systems": len(systems),
            "total_archetypes": len(archetypes),
            "with_repo": sum(1 for s in systems if s.get("repo_or_tokens_url")),
            "with_tokens": sum(1 for s in systems if "Tokens" in s.get("whats_inside", [])),
            "with_accessibility": sum(1 for s in systems if "Accessibility" in s.get("whats_inside", [])),
            "with_motion": sum(1 for s in systems if "Motion" in s.get("whats_inside", [])),
            "with_voice_content": sum(1 for s in systems if "Voice/Content" in s.get("whats_inside", [])),
            "with_figma": sum(1 for s in systems if "Figma/Assets" in s.get("whats_inside", [])),
            "categories": [{"name": c, "count": cat_counts[c]} for c in CATEGORY_ORDER],
        },
        "archetypes": archetypes,
        "systems": systems,
    }

    WEB_DATA_OUT.write_text(
        "// Auto-generated by scripts/build-web-data.py — do not edit by hand.\n"
        f"window.DESIGN_LANGUAGES_DATA = {json.dumps(payload, indent=2, ensure_ascii=False)};\n",
        encoding="utf-8",
    )

    print(f"Generated {INDEX_OUT.relative_to(ROOT)} ({len(systems)} rows)")
    print(f"Generated {WEB_DATA_OUT.relative_to(ROOT)} ({len(archetypes)} archetypes, {len(systems)} systems)")


if __name__ == "__main__":
    main()
