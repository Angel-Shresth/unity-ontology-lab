"""Export NVIDIA auto-ontology's terms, table mappings and semantic foreign keys as platforms/nvidia/graph.json.

Same nodes + edges format as platforms/databricks/graph.json, for our dashboard. Uses the API token in nv_api.key.
Run from ontology-lab:  .venv/Scripts/python platforms/nvidia/export_graph.py [--title-suffix TEXT]
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import nv_mcp as n  # noqa: E402  (reuses the token-authenticated GET)

OUT = Path(__file__).resolve().parent / "graph.json"


def data(path: str) -> list:
    r = json.loads(n.get(path))
    return (r.get("data") if isinstance(r, dict) else r) or []


def main() -> None:
    terms = json.loads(n.get("/api/terms", {"limit": 100}))["terms"]
    nodes, edges, tables, n_sql = [], [], {}, 0
    for t in terms:
        cols = data(f"/api/terms/{t['id']}/column-attributes")
        sql = data(f"/api/terms/{t['id']}/sql-attributes")
        n_sql += len(sql)
        detail = t["description"] + "".join(f"\n\nSQL attribute {a.get('name')}: {a.get('sql') or ''}" for a in sql)
        nodes.append({"id": f"term:{t['id']}", "label": t["name"], "type": "concept", "detail": detail})
        for table in sorted({c["primary_column"]["table_name"] for c in cols}):
            tables.setdefault(table, next(c["table_id"] for c in cols if c["primary_column"]["table_name"] == table))
            edges.append({"source": f"term:{t['id']}", "target": f"t:{table}", "label": "maps to", "type": "maps_to"})
    nodes += [{"id": f"t:{name}", "label": name, "type": "table", "detail": f"hospital.{name}"} for name in tables]
    fks = set()
    for name, tid in tables.items():
        d = json.loads(n.get(f"/api/exploration/tables/{tid}/details"))
        for fk in (d.get("data", d).get("semantic_fks") or []):
            fks.add((fk["source_table_name"], fk["target_table_name"], fk["source_column_name"]))
    edges += [{"source": f"t:{a}", "target": f"t:{b}", "label": col, "type": "join"} for a, b, col in sorted(fks)]
    suffix = sys.argv[sys.argv.index("--title-suffix") + 1] if "--title-suffix" in sys.argv else "auto-generated"
    title = f"NVIDIA auto-ontology ({suffix}): {len(terms)} terms, {len(fks)} joins, {n_sql} SQL attributes"
    OUT.write_text(json.dumps({"title": title, "nodes": nodes, "edges": edges}, ensure_ascii=False, indent=1),
                   encoding="utf-8")
    print(title, f"-> {OUT.name} ({len(nodes)} nodes, {len(edges)} edges)")


if __name__ == "__main__":
    main()
