"""Load our Nepali hospital tables into NVIDIA auto-ontology's Postgres: database hospital, schema hospital.

Same data as every other arm (data/out/*.parquet). Column comments are the same minimal ones as in Unity
Catalog (load_nepal.py): no units, no rules. Run from ontology-lab after `docker compose up -d --wait postgres`:
  .venv/Scripts/python platforms/nvidia/load_postgres.py
Container name `postgres` comes from NVIDIA's docker-compose.yml.
"""
import subprocess
import tempfile
from pathlib import Path

import duckdb

LAB = Path(__file__).resolve().parents[2]
COMMENTS = {  # identical wording to platforms/databricks/load_nepal.py
    "families": ("Insured families", {"family_id": "Family id", "district": "District", "district_ne": "District (Nepali)",
                 "province": "Province", "family_size": "Members in family", "subsidy_category": "Subsidy category"}),
    "members": ("Insured members", {"member_id": "Member id", "family_id": "Family", "name_ne": "Name (Nepali)",
                "name_en": "Name", "sex": "Sex", "birth_year_ad": "Birth year", "is_test": "Test record flag"}),
    "memberships": ("Insurance membership years", {"membership_id": "Membership id", "family_id": "Family",
                    "membership_year_no": "Membership year number", "activation_date": "Activation date",
                    "expiry_date": "Expiry date", "renewal_applied_date": "Renewal application date",
                    "contribution_amount": "Contribution"}),
    "encounters": ("Hospital visits", {"encounter_id": "Encounter id", "member_id": "Member", "membership_id": "Membership",
                   "encounter_date_bs": "Visit date", "visit_type": "Visit type", "is_emergency": "Emergency flag",
                   "entry_route": "How the patient came", "referral_slip_no": "Referral slip number"}),
    "claims": ("Insurance claims", {"claim_id": "Claim id", "encounter_id": "Encounter", "claimed_amount": "Claimed amount",
               "approved_amount": "Approved amount", "status": "Claim status", "evaluated_date": "Evaluation date",
               "paid_date": "Payment date"}),
}
PG_TYPE = {"BIGINT": "bigint", "INTEGER": "integer", "VARCHAR": "text", "BOOLEAN": "boolean", "DATE": "date",
           "DOUBLE": "double precision"}


def psql(sql: str, db: str = "hospital") -> None:
    subprocess.run(["docker", "exec", "-i", "postgres", "psql", "-v", "ON_ERROR_STOP=1", "-q", "-U", "postgres",
                    "-d", db], input=sql.encode("utf-8"), check=True)


def main() -> None:
    exists = subprocess.run(["docker", "exec", "postgres", "psql", "-U", "postgres", "-tAc",
                             "select 1 from pg_database where datname='hospital'"], capture_output=True, text=True)
    if exists.stdout.strip() != "1":
        psql("create database hospital;", db="postgres")
    con = duckdb.connect()
    ddl = ["drop schema if exists hospital cascade;", "create schema hospital;"]
    with tempfile.TemporaryDirectory() as tmp:
        for table, (tcomment, cols) in COMMENTS.items():
            src = (LAB / "data/out" / f"{table}.parquet").as_posix()
            schema = con.execute(f"describe select * from '{src}'").fetchall()
            ddl.append(f"create table hospital.{table} (" + ", ".join(f"{c} {PG_TYPE[t]}" for c, t, *_ in schema) + ");")
            ddl.append(f"comment on table hospital.{table} is '{tcomment}';")
            ddl += [f"comment on column hospital.{table}.{c} is '{cols[c]}';" for c, *_ in schema]
            csv = Path(tmp) / f"{table}.csv"
            con.execute(f"copy (select * from '{src}') to '{csv.as_posix()}' (header, delimiter ',')")
            subprocess.run(["docker", "cp", str(csv), f"postgres:/tmp/{table}.csv"], check=True)
        psql("\n".join(ddl))
        for table in COMMENTS:
            psql(f"\\copy hospital.{table} from '/tmp/{table}.csv' with (format csv, header true)")
    for table in COMMENTS:
        n = subprocess.run(["docker", "exec", "postgres", "psql", "-U", "postgres", "-d", "hospital", "-tAc",
                            f"select count(*) from hospital.{table}"], capture_output=True, text=True).stdout.strip()
        print(f"hospital.{table}: {n} rows")


if __name__ == "__main__":
    main()
