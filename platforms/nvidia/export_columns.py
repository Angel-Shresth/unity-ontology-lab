"""Dump every column description NVIDIA auto-ontology generated -> platforms/nvidia/auto-columns.txt.

Run from ontology-lab after a compilation:  .venv/Scripts/python platforms/nvidia/export_columns.py
Uses the API token in nv_api.key (never printed).
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import nv_mcp  # noqa: E402  (reuses its token-authenticated GET)


def main() -> None:
    terms = json.loads(nv_mcp.get("/api/terms", {"query": "", "limit": 100}))["terms"]
    lines = []
    for t in sorted(terms, key=lambda t: t.get("name", "")):
        lines.append(f"## {t.get('name')}: {t.get('description', '')}")
        cols = json.loads(nv_mcp.get_term_columns(t["id"])).get("data", [])
        for c in cols:
            name = c.get("column_name") or c.get("name")
            samples = c.get("sample_values") or c.get("samples") or ""
            lines.append(f"  {name:22} {c.get('description', '')}  samples={samples}")
        lines.append("")
    (HERE / "auto-columns.txt").write_text("\n".join(lines), encoding="utf-8")
    print(f"{len(terms)} terms -> auto-columns.txt")


if __name__ == "__main__":
    main()
