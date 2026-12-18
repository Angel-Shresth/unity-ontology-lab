"""Compute gold answers for eval/questions.toml from data/out/*.parquet with DuckDB -> eval/gold.json."""
import json
import tomllib
from pathlib import Path

import duckdb
import nepali_datetime as nd

LAB = Path(__file__).resolve().parents[1]
PARAMS = {"D_2083_08_01": nd.date(2083, 8, 1).to_datetime_date().isoformat()}


def main() -> None:
    con = duckdb.connect()
    for t in ["families", "members", "memberships", "encounters", "claims"]:
        con.sql(f"create view {t} as select * from '{(LAB / 'data/out' / f'{t}.parquet').as_posix()}'")
    qs = tomllib.loads((LAB / "eval/questions.toml").read_text(encoding="utf-8"))["question"]
    gold = {}
    for q in qs:
        sql = q["gold_sql"].format(**PARAMS)
        value = con.execute(sql).fetchall()[0][0]
        gold[q["id"]] = {"kind": q["kind"], "value": float(value) if q["kind"] == "money" else value,
                         "rules": q["rules"]}
        print(f"{q['id']}  {str(value):>14}  {q['kind']:6s} {','.join(q['rules'])}")
    (LAB / "eval/gold.json").write_text(json.dumps(gold, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
