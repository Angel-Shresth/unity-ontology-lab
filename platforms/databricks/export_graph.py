"""Export the health-insurance domain from Unity Ontology as platforms/databricks/graph.json for our dashboard.

Nodes: tables, classes (derived), rule pages (DEFAULT pages). Edges: class -> table (maps to), class -> class
(derived relationships, e.g. Claim to Encounter), rule -> table (RELATED_ASSETS links). The 25 derived property
pages are counted in the title but not drawn, to keep the graph readable.
Run inside the uo container:
  cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/export_graph.py
"""
import json
import re
import os
from pathlib import Path

from unitycatalog.knowledge.client import KnowledgeClient

DOMAIN = "domains/health-insurance"
OUT = Path(os.environ.get("GRAPH_OUT", "/lab/platforms/databricks/graph.json"))


def main() -> None:
    c = KnowledgeClient(os.environ.get("UC_URI", "http://localhost:8080"), os.environ.get("UC_TOKEN"))
    pages = list(c.list_pages(f'domain = "{DOMAIN}"'))
    by_name = {p["name"]: p for p in pages}
    nodes, edges, tables = [], [], set()
    counts = {"CLASS": 0, "PROPERTY": 0, "RELATIONSHIP": 0, "DEFAULT": 0}

    def table(full: str) -> str:
        if full not in tables:
            tables.add(full)
            nodes.append({"id": f"t:{full}", "label": full.split(".")[-1], "type": "table", "detail": full})
        return f"t:{full}"

    for p in pages:
        kind = p.get("page_type", "DEFAULT")
        counts[kind] = counts.get(kind, 0) + 1
        if kind == "CLASS":
            nodes.append({"id": p["name"], "label": p["display_name"], "type": "concept",
                          "detail": f"Class (derived, {p.get('state')}): {p.get('description') or ''}"})
            # The class-to-table mapping is stored as a DATA_MAPPING asset link, not a page field.
            for link in c.list_page_asset_links(p["name"], "DATA_MAPPING"):
                if link.get("asset_type") == "ASSET_TYPE_UC_TABLE":
                    edges.append({"source": p["name"], "target": table(link["asset_id"]), "label": "maps to",
                                  "type": "maps_to"})
        elif kind == "DEFAULT":
            short = re.search(r"\((\w+)\)$", p["display_name"])  # "Money is stored in paisa (R10)" -> R10
            nodes.append({"id": p["name"], "label": short.group(1) if short else p["display_name"], "type": "rule",
                          "detail": f"{p['display_name']} ({p.get('state')})\n\n{p.get('body') or ''}"})
            for link in c.list_page_asset_links(p["name"], "RELATED_ASSETS"):
                if link.get("asset_type") == "ASSET_TYPE_UC_TABLE":
                    edges.append({"source": p["name"], "target": table(link["asset_id"]), "type": "applies_to"})
    for p in pages:
        if p.get("page_type") == "RELATIONSHIP" and p.get("origin") in by_name and p.get("destination") in by_name:
            edges.append({"source": p["origin"], "target": p["destination"], "label": p["display_name"],
                          "type": "relationship"})
    title = (f"Databricks Unity Ontology: {counts['CLASS']} classes, {counts['RELATIONSHIP']} relationships, "
             f"{counts['DEFAULT']} rule pages ({counts['PROPERTY']} properties not drawn)")
    OUT.write_text(json.dumps({"title": title, "nodes": nodes, "edges": edges}, ensure_ascii=False, indent=1),
                   encoding="utf-8")
    print(title, f"-> {OUT} ({len(nodes)} nodes, {len(edges)} edges)")


if __name__ == "__main__":
    main()
