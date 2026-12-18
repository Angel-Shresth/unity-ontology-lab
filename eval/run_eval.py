"""Ask the agent our 8 questions and score the answers.

Arms (what the agent gets besides the run_sql tool):
  baseline  nothing                                   -> the clerk with no rulebook
  docs      knowledge/RULES.md pasted into its prompt -> the "just paste the docs" control
  uc        Unity Ontology OSS over MCP               -> Databricks rulebook (Phase C)

Agent: the `claude` CLI in print mode, started in an empty folder, built-in tools off, only our MCP tools allowed.
Usage (from ontology-lab):
  .venv/Scripts/python eval/run_eval.py --arm baseline --lang ne --runs 1
  .venv/Scripts/python eval/run_eval.py --arm baseline --lang en --runs 1 --questions q1 q4
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import shutil
import subprocess
import tempfile
import time
import tomllib
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
EVAL = LAB / "eval"
UC_MCP_URL = "http://localhost:8080/api/2.1/unity-catalog/mcp/ontology"

PROMPT = """You are a data analyst at a hospital in Nepal that takes part in the national health insurance program.
The data runs through 2026-11-30 (2083-08-14 BS); treat that as today.
Answer using the run_sql tool (DuckDB; tables are hi.hospital.<table>).
{knowledge}
Reply in the language of the question."""

# Appended to every question (all arms alike). Kept even after the real cause of the first failed run was found
# (claude.CMD cut the multi-line system prompt at its first line break; see ask()).
ANSWER_FORMAT = """

---
End your reply with exactly one line in this format (Western digits, no commas, money in rupees rounded to 2 decimals):
ANSWER: {"answer": <number>, "sql": "<the final SQL you ran>"}"""

KNOWLEDGE = {
    "baseline": "",
    "docs": "The hospital's rulebook follows. Apply every rule that is relevant.\n\n{rules}",
    "uc": ("Before writing SQL for a business term or metric, look it up with ontology_search and "
           "ontology_get_asset_info, and follow the definitions you find."),
    "nvidia": ("Before writing SQL for a business term or metric, look it up in the glossary with search_terms, "
               "get_term, get_term_columns and get_term_sql_attributes, and follow the definitions you find. "
               "The glossary's tables hospital.<table> are the same tables as hi.hospital.<table> in run_sql."),
}


def mcp_config(arm: str) -> tuple[Path, list[str]]:
    """Write the arm's MCP config; return it and the tool names the agent may use."""
    base = json.loads((EVAL / "mcp" / "baseline.json").read_text(encoding="utf-8"))
    tools = ["mcp__sql__run_sql"]
    if arm == "uc":
        base["mcpServers"]["uc"] = {"type": "http", "url": UC_MCP_URL}
        tools += [f"mcp__uc__{t}" for t in ("ontology_search", "ontology_get_asset_info", "ontology_list_domains")]
    if arm == "nvidia":  # platforms/nvidia/nv_mcp.py: NVIDIA's read-only glossary tools via API token
        base["mcpServers"]["nv"] = {"type": "stdio", "command": base["mcpServers"]["sql"]["command"],
                                    "args": [(LAB / "platforms/nvidia/nv_mcp.py").as_posix()]}
        tools += [f"mcp__nv__{t}" for t in ("search_terms", "get_term", "get_term_columns",
                                             "get_term_sql_attributes", "get_sql_attribute", "describe_table")]
    path = EVAL / "mcp" / f"{arm}.json"
    path.write_text(json.dumps(base, indent=2), encoding="utf-8")
    return path, tools


def system_prompt(arm: str) -> str:
    rules = (LAB / "knowledge" / "RULES.md").read_text(encoding="utf-8")
    return PROMPT.format(knowledge=KNOWLEDGE[arm].format(rules=rules))


def ask(question: str, arm: str, model: str, workdir: Path) -> dict:
    cfg, tools = mcp_config(arm)
    # On Windows `claude` is a .CMD wrapper: cmd.exe cuts any argument at its first line break, so a multi-line
    # system prompt passed with --append-system-prompt arrives as its first line only (proven 2026-12-17).
    # The prompt therefore goes in a file.
    sp_file = workdir / f"system-prompt-{arm}.txt"
    sp_file.write_text(system_prompt(arm), encoding="utf-8")
    # stream-json (needs --verbose): the init event says whether each MCP server connected, and every tool call
    # appears as a tool_use block. A knowledge server that failed to connect used to go unnoticed (2026-12-17:
    # uc-curated ne q1 answered "Ontology tools were down"), so we record both and flag the run.
    cmd = [shutil.which("claude") or "claude", "-p", "--output-format", "stream-json", "--verbose", "--model", model,
           "--mcp-config", str(cfg), "--strict-mcp-config", "--tools", "", "--no-session-persistence",
           "--append-system-prompt-file", str(sp_file), "--allowedTools", *tools]
    t0 = time.time()
    # the question goes in on stdin, so no variadic flag can swallow it
    proc = subprocess.run(cmd, input=question + ANSWER_FORMAT, capture_output=True, text=True, encoding="utf-8",
                          cwd=workdir, timeout=900)
    out = {"seconds": round(time.time() - t0, 1), "exit": proc.returncode}
    data, mcp_status, tools_used, tool_calls = None, {}, [], []
    for line in proc.stdout.splitlines():
        try:
            ev = json.loads(line)
        except json.JSONDecodeError:
            continue
        if ev.get("type") == "system" and ev.get("subtype") == "init":
            mcp_status = {s.get("name"): s.get("status") for s in ev.get("mcp_servers") or []}
        elif ev.get("type") == "assistant":
            for block in (ev.get("message") or {}).get("content") or []:
                if block.get("type") == "tool_use":
                    tools_used.append(block.get("name"))
                    tool_calls.append(f'{block.get("name")} {json.dumps(block.get("input"), ensure_ascii=False)[:200]}')
        elif ev.get("type") == "result":
            data = ev
    if data is None:
        return out | {"error": (proc.stderr or proc.stdout)[-800:]}
    knowledge_server = {"uc": "uc", "nvidia": "nv"}.get(arm)
    tool_failed = bool(knowledge_server) and mcp_status.get(knowledge_server) != "connected"
    usage = data.get("usage") or {}
    return out | {"text": data.get("result", ""), "turns": data.get("num_turns"),
                  "cost_usd": data.get("total_cost_usd"),
                  "is_error": bool(data.get("is_error")) or tool_failed,  # dashboard and queue skip these
                  "mcp_status": mcp_status, "tools_used": tools_used, "tool_calls": tool_calls, "tool_failed": tool_failed,
                  "input_tokens": sum(usage.get(k, 0) or 0 for k in
                                      ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens")),
                  "output_tokens": usage.get("output_tokens")}


def parse_answer(text: str) -> tuple[float | None, str | None]:
    for line in reversed((text or "").splitlines()):
        if line.strip().startswith("ANSWER:"):
            try:
                obj = json.loads(line.split("ANSWER:", 1)[1].strip())
                return float(str(obj.get("answer")).replace(",", "")), obj.get("sql")
            except (ValueError, TypeError, json.JSONDecodeError):
                m = re.search(r'"answer"\s*:\s*"?([-0-9.,]+)', line)
                return (float(m.group(1).replace(",", "")) if m else None), None
    return None, None


def correct(kind: str, gold: float, got: float | None) -> bool:
    if got is None:
        return False
    return got == gold if kind == "count" else abs(got - gold) <= 1.0  # money: within one rupee


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--arm", required=True, choices=list(KNOWLEDGE))
    p.add_argument("--lang", required=True, choices=["en", "ne"])
    p.add_argument("--runs", type=int, default=1)
    p.add_argument("--model", default="sonnet")
    p.add_argument("--questions", nargs="*")
    p.add_argument("--label", help="name for results instead of the arm, e.g. uc-derived / uc-curated")
    a = p.parse_args()
    name = a.label or a.arm

    qs = tomllib.loads((EVAL / "questions.toml").read_text(encoding="utf-8"))["question"]
    qs = [q for q in qs if not a.questions or q["id"] in a.questions]
    gold = json.loads((EVAL / "gold.json").read_text(encoding="utf-8"))
    stamp = dt.datetime.now().strftime("%Y%m%d-%H%M")
    records = []
    with tempfile.TemporaryDirectory(prefix="agent-sandbox-") as sandbox:
        for q in qs:
            g = gold[q["id"]]
            for run in range(1, a.runs + 1):
                r = ask(q[f"question_{a.lang}"], a.arm, a.model, Path(sandbox))
                got, sql = parse_answer(r.get("text", ""))
                ok = correct(g["kind"], g["value"], got)
                records.append({"id": q["id"], "run": run, "lang": a.lang, "arm": name, "qv": q.get("version", 1), "rules": q["rules"],
                                "gold": g["value"], "answer": got, "sql": sql, "correct": ok, **r})
                print(f"{q['id']} run{run}  {'OK   ' if ok else 'WRONG'}  got={got}  gold={g['value']}  "
                      f"turns={r.get('turns')}  {r.get('seconds')}s" + (f"  ERROR {r['error'][:120]}" if 'error' in r else "")
                      + (f"  KNOWLEDGE SERVER NOT CONNECTED {r.get('mcp_status')}" if r.get('tool_failed') else "")
                      + f"  tools={len(r.get('tools_used') or [])}")
    n_ok = sum(x["correct"] for x in records)
    summary = {"arm": name, "tool_arm": a.arm, "lang": a.lang, "model": a.model, "runs": a.runs, "when": stamp,
               "correct_runs": n_ok, "total_runs": len(records),
               "questions_majority_correct": sum(
                   sum(x["correct"] for x in records if x["id"] == q["id"]) * 2 > a.runs for q in qs)}
    out = EVAL / "results" / f"{name}-{a.lang}-{stamp}.json"
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps({"summary": summary, "records": records}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n{name}/{a.lang}: {summary['questions_majority_correct']}/{len(qs)} questions correct "
          f"({n_ok}/{len(records)} runs)  ->  {out.relative_to(LAB)}")


if __name__ == "__main__":
    main()
