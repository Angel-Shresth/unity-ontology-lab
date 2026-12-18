"""Load our rulebook (knowledge/RULES.md) into Unity Ontology as published pages in domain health-insurance.

One page per rule (R1-R9, test, active; R10 'paisa' was retired when the data moved to rupees). Body = the English rule, the Nepali rule, the source and the columns.
Each page is linked (RELATED_ASSETS) to the tables its 'Columns' cell names. Synonyms are left empty on purpose
(search-word test H3). Safe to run again: a page with the same name is updated, not duplicated.

Run inside the uo container (RULES.md is mounted at /lab):
  cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/load_rules.py
  ... load_rules.py --delete     removes these pages again (back to "derived only")
"""
import os
import re
import sys
from pathlib import Path

from unitycatalog.knowledge.client import KnowledgeClient

DOMAIN = "domains/health-insurance"
RULES = Path(os.environ.get("RULES_MD", "/lab/knowledge/RULES.md"))
TABLES = ("families", "members", "memberships", "encounters", "claims")
TITLES = {
    "R1": "Annual coverage ceiling per family (R1)",
    "R2": "Yearly contribution amount (R2)",
    "R3": "Government-paid contribution, subsidy categories (R3)",
    "R4": "10% renewal discount: no benefit used, renewed on time (R4)",
    "R5": "Referral rule: direct non-emergency claims (R5)",
    "R6": "Membership year: one year from activation (R6)",
    "R7": "Claims paid within 15 days of evaluation (R7)",
    "R8": "Ambulance limit for ultra-poor members (R8)",
    "R9": "Fiscal year starts Shrawan 1, Bikram Sambat calendar (R9)",
    "R10": "Money is stored in paisa (R10)",  # retired 2026-12-17: kept so a load deletes the old page
    "test": "Test members are never counted (test)",
    "active": "Active insured member on a date (active)",
}


def rules() -> list[dict]:
    out = []
    for line in RULES.read_text(encoding="utf-8").splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) == 5 and re.fullmatch(r"R\d+|test|active", cells[0]):
            out.append(dict(zip(("id", "en", "ne", "source", "columns"), cells)))
    return out


def main() -> None:
    c = KnowledgeClient(os.environ.get("UC_URI", "http://localhost:8080"), os.environ.get("UC_TOKEN"))
    existing = {p["display_name"]: p for p in c.list_pages(f'domain = "{DOMAIN}"')}
    if "--delete" in sys.argv:
        for title in TITLES.values():
            if title in existing:
                c.delete_page(existing[title]["name"])
                print("deleted", title)
        return
    current = {r["id"] for r in rules()}
    for rid, title in TITLES.items():  # a rule no longer in RULES.md: remove its page
        if rid not in current and title in existing:
            c.delete_page(existing[title]["name"])
            print("deleted  (retired)", title)
    for r in rules():
        title = TITLES[r["id"]]
        body = f"{r['en']}\n\n{r['ne']}\n\nSource: {r['source']}\n\nColumns: {r['columns']}"
        if title in existing:
            page = c.update_page(existing[title]["name"], {"body": body, "state": "PUBLISHED"})
            action = "updated"
        else:
            page = c.create_page(DOMAIN, title, body=body, state="PUBLISHED")
            action = "created"
        linked = {link["asset_id"] for link in c.list_page_asset_links(page["name"], "RELATED_ASSETS")}
        tables = sorted(set(re.findall(r"\b(" + "|".join(TABLES) + r")\b", r["columns"])))
        for t in tables:
            full = f"hi.hospital.{t}"
            if full not in linked:
                c.create_page_asset_link(page["name"], "RELATED_ASSETS", "ASSET_TYPE_UC_TABLE", full)
        print(f"{action:8} {page['name']}  {title}  -> {', '.join(tables)}")


if __name__ == "__main__":
    main()
