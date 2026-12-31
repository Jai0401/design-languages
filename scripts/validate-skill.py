#!/usr/bin/env python3
"""Automated validator for the design-languages open agent skill and webpage."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILL_DIR = ROOT / "skills" / "design-languages"
SKILL_MD = SKILL_DIR / "SKILL.md"
CATALOG_JSON = SKILL_DIR / "references" / "catalog.json"
ARCHETYPES_DIR = SKILL_DIR / "references" / "archetypes"
QUERY_PY = SKILL_DIR / "scripts" / "query.py"
WEB_DIR = ROOT / "web"

EXPECTED_ARCHETYPES = [
    "swiss-monochrome.md",
    "developer-dark.md",
    "enterprise-dense.md",
    "platform-native.md",
    "humanist-consumer.md",
    "playful-expressive.md",
    "editorial-publishing.md",
    "civic-accessible.md",
    "automotive-industrial.md",
    "headless-composable.md",
]


def fail(msg: str) -> None:
    print(f"FAIL: {msg}", file=sys.stderr)
    sys.exit(1)


def validate_skill_md() -> None:
    text = SKILL_MD.read_text(encoding="utf-8")
    lines = text.splitlines()
    words = len(text.split())

    m = re.match(r"^---\n(.*?)\n---\n", text, flags=re.DOTALL)
    if not m:
        fail("SKILL.md missing YAML frontmatter")
    fm = m.group(1)

    name_m = re.search(r"^name:\s*(.+)$", fm, flags=re.MULTILINE)
    desc_m = re.search(r"^description:\s*(.+)$", fm, flags=re.MULTILINE)
    if not name_m or not desc_m:
        fail("SKILL.md frontmatter missing required name or description")

    name = name_m.group(1).strip()
    desc = desc_m.group(1).strip()
    if name != SKILL_DIR.name:
        fail(f"Frontmatter name '{name}' != directory name '{SKILL_DIR.name}'")
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name) or len(name) > 64:
        fail(f"Invalid agentskills.io name: '{name}'")
    if not desc.startswith("Use when"):
        fail(f"Description should start with 'Use when': '{desc[:60]}'")
    if len(desc) >= 500:
        fail(f"Description too long ({len(desc)} chars, expected < 500)")

    if len(lines) >= 220:
        fail(f"SKILL.md too long ({len(lines)} lines, expected < 220)")
    if words >= 2000:
        fail(f"SKILL.md too verbose ({words} words, expected < 2000)")

    if re.search(r"@[A-Za-z0-9_./-]+\.md", text):
        fail("SKILL.md contains @file force-load syntax")

    # Verify relative markdown links resolve inside SKILL_DIR
    for target in re.findall(r"\]\(([^)#]+)\)", text):
        if target.startswith(("http://", "https://", "mailto:")):
            continue
        resolved = SKILL_DIR / target
        if not resolved.exists():
            fail(f"Broken link in SKILL.md: {target} -> {resolved}")

    print(f"OK SKILL.md ({len(lines)} lines, {words} words, desc {len(desc)} chars)")


def validate_archetypes() -> None:
    for fname in EXPECTED_ARCHETYPES:
        p = ARCHETYPES_DIR / fname
        if not p.exists():
            fail(f"Missing archetype playbook: {p}")
        text = p.read_text(encoding="utf-8")
        if ":root" not in text:
            fail(f"Playbook missing :root CSS tokens: {fname}")
        if "vertexaisearch.cloud.google.com" in text:
            fail(f"Redirect URL found in {fname}")
        if "https://" not in text:
            fail(f"No verified https URLs in {fname}")
    print(f"OK archetypes ({len(EXPECTED_ARCHETYPES)} playbooks verified)")


def validate_catalog() -> None:
    data = json.loads(CATALOG_JSON.read_text(encoding="utf-8"))
    if len(data) != 137:
        fail(f"Expected 137 systems in catalog.json, got {len(data)}")
    dup_ids = [k for k, v in Counter(d["id"] for d in data).items() if v > 1]
    dup_urls = [k for k, v in Counter(d["url"].rstrip("/").lower() for d in data).items() if v > 1]
    if dup_ids or dup_urls:
        fail(f"Duplicates in catalog.json: ids={dup_ids}, urls={dup_urls}")
    for d in data:
        if not d["url"].startswith("https://"):
            fail(f"Non-https URL in {d['id']}: {d['url']}")
        if "vertexaisearch.cloud.google.com" in json.dumps(d):
            fail(f"Redirect URL in {d['id']}")
    print("OK catalog.json (137 unique https entries)")


def validate_query_cli() -> None:
    tests = [
        ["--stats"],
        ["--search", "vercel"],
        ["--archetype", "swiss", "--limit", "5"],
        ["--category", "fintech", "--has", "Tokens"],
        ["--has", "Motion", "--stack", "React"],
        ["--id", "nvidia-elements"],
        ["--id", "shopify-polaris", "--json"],
    ]
    for args in tests:
        res = subprocess.run(
            [sys.executable, str(QUERY_PY), *args],
            capture_output=True,
            text=True,
            check=False,
        )
        if res.returncode != 0 or not res.stdout.strip():
            fail(f"query.py {' '.join(args)} failed: {res.stderr}")
    # Confirm JSON output parses
    res = subprocess.run(
        [sys.executable, str(QUERY_PY), "--id", "shopify-polaris", "--json"],
        capture_output=True,
        text=True,
        check=True,
    )
    parsed = json.loads(res.stdout)
    if parsed.get("id") != "shopify-polaris":
        fail("query.py JSON output mismatch")
    print(f"OK query.py ({len(tests)} CLI test commands passed)")


def validate_web() -> None:
    index_html = (WEB_DIR / "index.html").read_text(encoding="utf-8")
    for attr in re.findall(r'(?:src|href)="([^"]+)"', index_html):
        if attr.startswith(("http://", "https://", "#", "mailto:")):
            continue
        resolved = (WEB_DIR / attr).resolve()
        if not resolved.exists():
            fail(f"Broken local ref in web/index.html: {attr} -> {resolved}")

    data_js = (WEB_DIR / "data.js").read_text(encoding="utf-8")
    m = re.search(r"window\.DESIGN_LANGUAGES_DATA = (\{.*\});\s*$", data_js, flags=re.DOTALL)
    if not m:
        fail("web/data.js missing window.DESIGN_LANGUAGES_DATA assignment")
    payload = json.loads(m.group(1))
    if len(payload["systems"]) != 137 or len(payload["archetypes"]) != 10:
        fail(f"web/data.js count mismatch: {len(payload['systems'])} systems, {len(payload['archetypes'])} archetypes")

    node_check = subprocess.run(["which", "node"], capture_output=True, text=True)
    if node_check.returncode == 0:
        for js_file in [WEB_DIR / "data.js", WEB_DIR / "app.js"]:
            res = subprocess.run(["node", "--check", str(js_file)], capture_output=True, text=True)
            if res.returncode != 0:
                fail(f"node --check failed on {js_file.name}: {res.stderr}")
        print("OK web/ (local refs, data.js counts, node --check passed)")
    else:
        print("OK web/ (local refs and data.js counts passed; node unavailable)")


def main() -> None:
    validate_skill_md()
    validate_archetypes()
    validate_catalog()
    validate_query_cli()
    validate_web()
    print("\nALL CHECKS PASSED")


if __name__ == "__main__":
    main()
