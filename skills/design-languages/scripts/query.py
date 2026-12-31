#!/usr/bin/env python3
"""Zero-dependency CLI to query the 137 verified public design languages corpus."""

from __future__ import annotations

import argparse
import json
import sys
from collections import Counter
from pathlib import Path
from typing import Any

CATALOG_PATH = Path(__file__).resolve().parent.parent / "references" / "catalog.json"


def load_catalog() -> list[dict[str, Any]]:
    if not CATALOG_PATH.exists():
        print(f"Error: catalog not found at {CATALOG_PATH}", file=sys.stderr)
        sys.exit(1)
    with CATALOG_PATH.open("r", encoding="utf-8") as f:
        return json.load(f)


def matches_query(item: dict[str, Any], needle: str) -> bool:
    haystack = " ".join(
        [
            item.get("id", ""),
            item.get("company", ""),
            item.get("name", ""),
            item.get("category", ""),
            item.get("aesthetic_archetype", ""),
            item.get("aesthetic_summary", ""),
            item.get("stack", ""),
            " ".join(item.get("whats_inside", [])),
        ]
    ).lower()
    return all(token in haystack for token in needle.lower().split())


def format_card(item: dict[str, Any]) -> str:
    lines = [
        f"### {item['company']} — {item['name']} (`{item['id']}`)",
        f"- **Docs:** {item['url']}",
    ]
    if item.get("repo_or_tokens_url"):
        lines.append(f"- **Repo / Assets:** {item['repo_or_tokens_url']}")
    lines.extend(
        [
            f"- **Category:** {item['category']}",
            f"- **Archetype:** {item['aesthetic_archetype']}",
            f"- **Summary:** {item['aesthetic_summary']}",
            f"- **What's inside:** {', '.join(item.get('whats_inside', []))}",
            f"- **Stack:** {item['stack']}",
        ]
    )
    return "\n".join(lines)


def format_table(items: list[dict[str, Any]]) -> str:
    if not items:
        return "No matching design systems found."
    lines = [
        "| ID | Company & System | Archetype | Category | Docs |",
        "|---|---|---|---|---|",
    ]
    for item in items:
        docs = item["url"]
        repo = f" · [Repo]({item['repo_or_tokens_url']})" if item.get("repo_or_tokens_url") else ""
        lines.append(
            f"| `{item['id']}` | **{item['company']}** — {item['name']} | "
            f"{item['aesthetic_archetype']} | {item['category']} | [Docs]({docs}){repo} |"
        )
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Query the verified 137-system public design languages catalog."
    )
    parser.add_argument("--search", "-s", help="Keyword search across company, name, summary, stack, and tags.")
    parser.add_argument("--archetype", "-a", help="Filter by aesthetic archetype (partial, case-insensitive).")
    parser.add_argument("--category", "-c", help="Filter by category (partial, case-insensitive).")
    parser.add_argument(
        "--has",
        action="append",
        default=[],
        help="Require a whats_inside tag (repeatable, e.g. --has Tokens --has Motion).",
    )
    parser.add_argument("--stack", help="Filter by stack substring (e.g. React, Vue, Web Components).")
    parser.add_argument("--id", dest="system_id", help="Show full detail card for an exact system id.")
    parser.add_argument("--list-archetypes", action="store_true", help="List all aesthetic archetypes with counts.")
    parser.add_argument("--list-categories", action="store_true", help="List all categories with counts.")
    parser.add_argument("--stats", action="store_true", help="Show corpus summary statistics.")
    parser.add_argument("--limit", type=int, default=20, help="Max rows to show (default: 20; 0 = all).")
    parser.add_argument("--json", action="store_true", help="Emit JSON output instead of Markdown.")
    return parser


def main() -> None:
    parser = build_parser()
    args = parser.parse_args()
    data = load_catalog()

    if args.stats:
        stats = {
            "total": len(data),
            "with_repo_or_tokens": sum(1 for d in data if d.get("repo_or_tokens_url")),
            "with_tokens": sum(1 for d in data if "Tokens" in d.get("whats_inside", [])),
            "with_accessibility": sum(1 for d in data if "Accessibility" in d.get("whats_inside", [])),
            "with_motion": sum(1 for d in data if "Motion" in d.get("whats_inside", [])),
            "with_voice_content": sum(1 for d in data if "Voice/Content" in d.get("whats_inside", [])),
            "categories": dict(Counter(d["category"] for d in data).most_common()),
            "archetypes": dict(Counter(d["aesthetic_archetype"] for d in data).most_common()),
        }
        if args.json:
            print(json.dumps(stats, indent=2))
        else:
            print(f"Total verified public design systems: {stats['total']}")
            print(f"With public repo/assets: {stats['with_repo_or_tokens']}")
            print(f"With tokens docs: {stats['with_tokens']}")
            print(f"With accessibility docs: {stats['with_accessibility']}")
            print(f"With motion docs: {stats['with_motion']}")
            print(f"With voice/content docs: {stats['with_voice_content']}")
        return

    if args.list_archetypes:
        counts = Counter(d["aesthetic_archetype"] for d in data).most_common()
        if args.json:
            print(json.dumps([{"archetype": k, "count": v} for k, v in counts], indent=2))
        else:
            for k, v in counts:
                print(f"- {k} ({v})")
        return

    if args.list_categories:
        counts = Counter(d["category"] for d in data).most_common()
        if args.json:
            print(json.dumps([{"category": k, "count": v} for k, v in counts], indent=2))
        else:
            for k, v in counts:
                print(f"- {k} ({v})")
        return

    if args.system_id:
        matches = [d for d in data if d["id"].lower() == args.system_id.lower()]
        if not matches:
            print(f"No system found with id '{args.system_id}'.", file=sys.stderr)
            sys.exit(1)
        if args.json:
            print(json.dumps(matches[0], indent=2))
        else:
            print(format_card(matches[0]))
        return

    results = data
    if args.search:
        results = [d for d in results if matches_query(d, args.search)]
    if args.archetype:
        needle = args.archetype.lower()
        results = [d for d in results if needle in d["aesthetic_archetype"].lower()]
    if args.category:
        needle = args.category.lower()
        results = [d for d in results if needle in d["category"].lower()]
    if args.stack:
        needle = args.stack.lower()
        results = [d for d in results if needle in d["stack"].lower()]
    for tag in args.has:
        needle = tag.lower()
        results = [
            d for d in results if any(needle == t.lower() for t in d.get("whats_inside", []))
        ]

    total_matches = len(results)
    if args.limit > 0:
        results = results[: args.limit]

    if args.json:
        print(json.dumps(results, indent=2))
    else:
        print(f"Showing {len(results)} of {total_matches} matching design systems.\n")
        print(format_table(results))


if __name__ == "__main__":
    main()
