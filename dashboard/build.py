"""Bundle everything the dashboard shows into dashboard/data.js (so index.html works from file://, no server).

Sources: eval/questions.toml, eval/gold.json, eval/results/*.json (not invalid/), eval/diagnoses.toml,
knowledge/RULES.md, and later platforms/<x>/graph.json (each platform's ontology as nodes + edges).
Run from ontology-lab:  .venv/Scripts/python dashboard/build.py
"""
import json
import re
import tomllib
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
ARM_LABEL = {"baseline": "No rulebook", "docs": "Rulebook pasted in prompt", "uc-derived": "Databricks: auto-derived only",
             "uc-curated": "Databricks: derived + our rule pages",
             "nvidia-auto": "NVIDIA: auto-generated only",
             "nvidia-curated": "NVIDIA: generated + our rules", "snowflake": "Snowflake ontology"}
ARM_ORDER = list(ARM_LABEL)


def rules() -> list[dict]:
    out = []
    for line in (LAB / "knowledge/RULES.md").read_text(encoding="utf-8").splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) == 5 and re.fullmatch(r"R\d+|test|active", cells[0]):
            out.append({"id": cells[0], "en": cells[1], "ne": cells[2], "source": cells[3], "columns": cells[4]})
    return out


def results(qs: list[dict]) -> list[dict]:
    """Per (arm, lang): each question's records from the latest file that answered its current version.

    A re-run of one question (e.g. after rewording q6) replaces only that question. Records answered against an
    older question version (field "qv", default 1) or that errored (usage limit, CLI failure) are ignored.
    """
    version = {q["id"]: q.get("version", 1) for q in qs}
    merged: dict = {}
    for f in sorted((LAB / "eval/results").glob("*.json")):  # names end in a timestamp: later files win
        d = json.loads(f.read_text(encoding="utf-8"))
        s = d["summary"]
        by_q: dict = {}
        for r in d["records"]:
            if r["id"] in version and r.get("qv", 1) == version[r["id"]] and not r.get("is_error"):
                by_q.setdefault(r["id"], []).append({**r, "file": f.stem})
        slot = merged.setdefault((s["arm"], s["lang"]), {"records": {}, "files": set()})
        for qid, recs in by_q.items():
            slot["records"][qid] = recs
    out = []
    for (arm, lang), slot in merged.items():
        recs = [r for qid in version for r in slot["records"].get(qid, [])]
        maj = sum(sum(r["correct"] for r in slot["records"][qid]) * 2 > len(slot["records"][qid])
                  for qid in slot["records"])
        out.append({"summary": {"arm": arm, "lang": lang, "questions_majority_correct": maj,
                                "questions_answered": len(slot["records"])},
                    "files": sorted({r["file"] for r in recs}), "records": recs})
    return sorted(out, key=lambda r: (ARM_ORDER.index(r["summary"]["arm"]) if r["summary"]["arm"] in ARM_ORDER
                                      else 99, r["summary"]["lang"] != "ne"))


JOINS = [("members", "families", "family_id"), ("memberships", "families", "family_id"),
         ("encounters", "members", "member_id"), ("encounters", "memberships", "membership_id"),
         ("claims", "encounters", "encounter_id")]


def target_graph(rule_list: list[dict]) -> dict:
    """Our rulebook as a graph: tables, joins, and each rule linked to the tables it touches (RULES.md 'Columns')."""
    nodes = [{"id": f"t:{t}", "label": t, "type": "table", "detail": f"hi.hospital.{t}"}
             for t in ["families", "members", "memberships", "encounters", "claims"]]
    edges = [{"source": f"t:{a}", "target": f"t:{b}", "label": k, "type": "join"} for a, b, k in JOINS]
    for r in rule_list:
        nodes.append({"id": f"r:{r['id']}", "label": r["id"], "type": "rule", "detail": r["en"]})
        for t in sorted(set(re.findall(r"\b(families|members|memberships|encounters|claims)\b", r["columns"]))):
            edges.append({"source": f"r:{r['id']}", "target": f"t:{t}", "type": "applies_to"})
    return {"title": "Our rulebook (target, hand-written)", "nodes": nodes, "edges": edges}


def graphs(rule_list: list[dict]) -> dict:
    out = {"target": target_graph(rule_list)}
    for f in (LAB / "platforms").glob("*/graph.json"):
        out[f.parent.name] = json.loads(f.read_text(encoding="utf-8"))
    return out


def main() -> None:
    qs = tomllib.loads((LAB / "eval/questions.toml").read_text(encoding="utf-8"))["question"]
    data = {
        "questions": [{k: q[k] for k in ("id", "kind", "rules", "question_en", "question_ne")} for q in qs],
        "gold": json.loads((LAB / "eval/gold.json").read_text(encoding="utf-8")),
        "results": results(qs),
        "diagnoses": tomllib.loads((LAB / "eval/diagnoses.toml").read_text(encoding="utf-8")),
        "rules": rules(),
        "graphs": graphs(rules()),
        "arm_label": ARM_LABEL,
    }
    js = "window.LAB = " + json.dumps(data, ensure_ascii=False, indent=1, default=str) + ";\n"
    (LAB / "dashboard/data.js").write_text(js, encoding="utf-8")
    print(f"data.js: {len(data['results'])} result sets, {len(data['rules'])} rules, graphs: {list(data['graphs'])}")


if __name__ == "__main__":
    main()
