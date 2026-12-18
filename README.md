# unity-ontology-lab

Does an ontology layer help an AI agent give correct answers? A hands-on test of the open-source
**Databricks Unity Ontology** (Unity Catalog OSS, `ontology` branch), with a fictional Nepali hospital
in the national health insurance program and questions asked in **Nepali and English**.

NVIDIA auto-ontology and Snowflake come next with the same data, rules and questions.

## Results so far (Databricks, one run per question)

| The agent knew the rules through… | Nepali | English |
|---|---|---|
| Nothing | 3 / 8 | 2 / 8 |
| Unity Ontology, auto-derived only (`derive-ontology`) | 3 / 8 | 3 / 8 |
| Unity Ontology with 11 rule pages | 5 / 8 | 6 / 8 |
| All rules pasted into the prompt | 8 / 8 | 8 / 8 |

Per-question answers, the agent's searches and every finding are in [RESULTS.md](RESULTS.md).
Every claim and where it was tested is in [CLAIMS.md](CLAIMS.md). Every command that was run, in order,
is in [RUNBOOK.md](RUNBOOK.md).

## What's here

```
data/generate.py          seeded generator for the synthetic hospital (400 families, 1,906 claims)
knowledge/RULES.md        the 11 rules, English + Nepali, with their source (Health Insurance Regulation 2075 etc.)
knowledge/pdfs/SOURCES.md links to the public Nepali documents the rules come from (not included)
eval/questions.toml       the 8 questions (Nepali + English) and the SQL that computes each right answer
eval/gold.py              computes eval/gold.json from the data with DuckDB
eval/run_eval.py          runs the agent (Claude, headless) with a read-only SQL tool and, per arm, an MCP knowledge server;
                          records each answer, the MCP connection status and every tool call
eval/results/             every run; invalid/ and archive-paisa/ keep set-aside runs with the reason
platforms/databricks/     loaders (tables, domain tag, rule pages), graph export, the permissions test (auth_test.py)
platforms/nvidia/         loaders and a token-based MCP wrapper for NVIDIA auto-ontology (Part 2, in progress)
dashboard/                a static page that shows results and graphs (python dashboard/build.py, then open index.html)
```

## Reproduce

1. Python 3.12+, `pip install duckdb pyarrow nepali-datetime`, then
   `python data/generate.py` and `python eval/gold.py`.
2. Unity Catalog OSS, branch `ontology` (commit `b71d00c` was tested), run with its knowledge demo
   (`examples/knowledge-demo/run_demo.sh up`). `platforms/databricks/Dockerfile` is the container used here.
3. Load the hospital and rules: `load_nepal.py`, `tag_hospital.py`, `derive-ontology`, `load_rules.py`
   (exact commands and expected output in RUNBOOK.md, sections A–C).
4. Run the agent: `python eval/run_eval.py --arm uc --label uc-curated --lang ne` (needs the `claude` CLI).

Arms: `baseline` (no rules), `docs` (rules pasted into the prompt), `uc` (Unity Ontology over MCP),
`nvidia` (NVIDIA auto-ontology).

## Notes

- The hospital, its people and its claims are synthetic. The insurance rules are real, from public
  Nepali government documents; "test records never count" is a house rule of the fictional hospital.
- Tested in December 2026 on a prototype. Behaviour may differ in later versions and in the managed
  Databricks product, which was not tested.
- An early version of the data stored money in paisa; it was switched to rupees, and every run was
  repeated (old runs are in `eval/results/archive-paisa/`).
