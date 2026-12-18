"""Register our Nepali hospital Parquet files as external tables in Unity Catalog OSS.

Catalog hi, schema hospital. Column comments are deliberately minimal (no units, no rules),
like many real schemas: the rules must come from the ontology, not from the comments.
Run inside the uo container:
  cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/load_nepal.py
"""
import json
import os
from pathlib import Path

from unitycatalog.knowledge.client import KnowledgeClient
from unitycatalog.knowledge.errors import KnowledgeApiError

CATALOG, SCHEMA = "hi", "hospital"
DATA = Path(os.environ.get("NEPAL_DATA", "/lab/data/out"))
L, S, B, D = ("LONG", "bigint", "long"), ("STRING", "string", "string"), ("BOOLEAN", "boolean", "boolean"), ("DATE", "date", "date")
TABLES = {
    "families": ("Insured families", [("family_id", L, "Family id"), ("district", S, "District"),
        ("district_ne", S, "District (Nepali)"), ("province", S, "Province"), ("family_size", L, "Members in family"),
        ("subsidy_category", S, "Subsidy category")]),
    "members": ("Insured members", [("member_id", L, "Member id"), ("family_id", L, "Family"),
        ("name_ne", S, "Name (Nepali)"), ("name_en", S, "Name"), ("sex", S, "Sex"),
        ("birth_year_ad", L, "Birth year"), ("is_test", B, "Test record flag")]),
    "memberships": ("Insurance membership years", [("membership_id", L, "Membership id"), ("family_id", L, "Family"),
        ("membership_year_no", L, "Membership year number"), ("activation_date", D, "Activation date"),
        ("expiry_date", D, "Expiry date"), ("renewal_applied_date", D, "Renewal application date"),
        ("contribution_amount", L, "Contribution")]),
    "encounters": ("Hospital visits", [("encounter_id", L, "Encounter id"), ("member_id", L, "Member"),
        ("membership_id", L, "Membership"), ("encounter_date_bs", S, "Visit date"), ("visit_type", S, "Visit type"),
        ("is_emergency", B, "Emergency flag"), ("entry_route", S, "How the patient came"),
        ("referral_slip_no", S, "Referral slip number")]),
    "claims": ("Insurance claims", [("claim_id", L, "Claim id"), ("encounter_id", L, "Encounter"),
        ("claimed_amount", L, "Claimed amount"), ("approved_amount", L, "Approved amount"), ("status", S, "Claim status"),
        ("evaluated_date", D, "Evaluation date"), ("paid_date", D, "Payment date")]),
}


def exists(e: KnowledgeApiError) -> bool:
    return e.status == 409 or "ALREADY_EXISTS" in str(e.error_code)


def main() -> None:
    c = KnowledgeClient(os.environ.get("UC_URI", "http://localhost:8080"), os.environ.get("UC_TOKEN"))
    for call in (lambda: c.create_catalog(CATALOG, comment="Fictional Nepali hospital (synthetic)"),
                 lambda: c.create_schema(CATALOG, SCHEMA, comment="Health insurance data")):
        try:
            call()
        except KnowledgeApiError as e:
            if not exists(e):
                raise
    for name, (comment, cols) in TABLES.items():
        full = f"{CATALOG}.{SCHEMA}.{name}"
        try:
            c.get_table(full)
            print("exists ", full)
            continue
        except KnowledgeApiError as e:
            if e.status != 404:
                raise
        c.create_table({
            "name": name, "catalog_name": CATALOG, "schema_name": SCHEMA, "table_type": "EXTERNAL",
            "data_source_format": "PARQUET", "storage_location": (DATA / f"{name}.parquet").as_uri(),
            "comment": comment,
            "columns": [{"name": n, "type_name": t[0], "type_text": t[1],
                         "type_json": json.dumps({"name": n, "type": t[2], "nullable": True, "metadata": {}}),
                         "position": i, "nullable": True, "comment": cm} for i, (n, t, cm) in enumerate(cols)],
        })
        print("created", full)


if __name__ == "__main__":
    main()
