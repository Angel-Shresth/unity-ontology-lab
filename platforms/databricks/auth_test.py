"""Permission test (H4/H5/T5, H9 with auth on) against a SECOND Unity Catalog server run with authorization on.

Our no-auth hospital server keeps its own data dir; this one uses UC_DEMO_DATA_DIR=/work/authdata.
Setup (inside the uo container, see RUNBOOK P):
  UC_DEMO_DATA_DIR=/work/authdata ./run_demo.sh up --auth --server-only   # creates analyst@acme.example
Then:  cd /work/unitycatalog/ai/knowledge && UC_TOKEN=<admin> ANALYST_TOKEN=<analyst> uv run python /lab/platforms/databricks/auth_test.py

What it does, as admin: load hi.hospital, tag the schema, create the health-insurance domain, load our 11 rule pages,
grant the analyst every hospital table EXCEPT claims, sync wiki-auth/ (3 snippets), create one DRAFT page.
Then it searches over MCP as admin and as analyst and writes auth-test-results.json. Prints no token.
"""
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

from unitycatalog.knowledge.client import KnowledgeClient

URI = os.environ.get("UC_URI", "http://localhost:8080")
ADMIN, ANALYST = os.environ["UC_TOKEN"], os.environ["ANALYST_TOKEN"]
ANALYST_EMAIL = "analyst@acme.example"
HERE = Path(__file__).resolve().parent
MCP = URI + "/api/2.1/unity-catalog/mcp/ontology"
DOMAIN = "domains/health-insurance"


def run(script: str) -> None:
    print("$", script)
    subprocess.run([sys.executable, str(HERE / script)], check=True, env={**os.environ, "UC_TOKEN": ADMIN})


def grant(kind: str, name: str, privilege: str) -> None:
    req = urllib.request.Request(f"{URI}/api/2.1/unity-catalog/permissions/{kind}/{name}", method="PATCH",
                                 data=json.dumps({"changes": [{"principal": ANALYST_EMAIL, "add": [privilege],
                                                               "remove": []}]}).encode(),
                                 headers={"Authorization": "Bearer " + ADMIN, "Content-Type": "application/json"})
    urllib.request.urlopen(req).read()


def mcp(token: str, tool: str, args: dict) -> dict:
    body = {"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": tool, "arguments": args}}
    req = urllib.request.Request(MCP, data=json.dumps(body).encode(), method="POST",
                                 headers={"Authorization": "Bearer " + token, "Content-Type": "application/json",
                                          "Accept": "application/json, text/event-stream"})
    try:
        with urllib.request.urlopen(req) as r:
            out = json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return {"http_error": e.code, "body": e.read().decode()[:300]}
    try:  # tool result text is JSON
        return json.loads(out["result"]["content"][0]["text"])
    except (KeyError, IndexError, json.JSONDecodeError):
        return out


def titles(result: dict) -> list[str]:
    return [f"{x.get('kind')}: {x.get('title')}" + (f" [{x.get('state')}]" if x.get("state") else "")
            for x in result.get("results", [])] if isinstance(result, dict) else [str(result)[:200]]


def main() -> None:
    c = KnowledgeClient(URI, ADMIN)
    if "--skip-setup" not in sys.argv:
        run("load_nepal.py")
        try:
            c.create_domain("health-insurance", tag_key="health-insurance", description="Nepal health insurance")
        except Exception as e:  # already exists on a rerun
            print("domain:", str(e)[:120])
        run("tag_hospital.py")
        run("load_rules.py")
        grant("catalog", "hi", "USE CATALOG")
        grant("schema", "hi.hospital", "USE SCHEMA")
        for t in ("families", "members", "memberships", "encounters"):  # NOT claims
            grant("table", f"hi.hospital.{t}", "SELECT")
        print("analyst granted SELECT on hi.hospital families, members, memberships, encounters (not claims)")
        subprocess.run(["uc-knowledge", "sync", "markdown_folder", "--create-source", "Hospital wiki",
                        "--option", f"root={HERE / 'wiki-auth'}", "--uri", URI], check=True,
                       env={**os.environ, "UC_TOKEN": ADMIN})
        existing = {p["display_name"] for p in c.list_pages(f'domain = "{DOMAIN}"')}
        if "Claim dispute window (draft)" not in existing:
            c.create_page(DOMAIN, "Claim dispute window (draft)",
                          body="A family can dispute a rejected claim within 35 days.", state="DRAFT")

    results = {}
    for who, token in (("admin", ADMIN), ("analyst", ANALYST)):
        for q in ("escalation", "dispute", "evaluation"):
            r = mcp(token, "ontology_search", {"search_query": q, "max_results": 10})
            results[f"{who} search '{q}'"] = titles(r)
    # the published R7 page, linked to claims: does the analyst see the page, and the claims link?
    r7 = next(p for p in c.list_pages(f'domain = "{DOMAIN}"') if p["display_name"].endswith("(R7)"))
    for who, token in (("admin", ADMIN), ("analyst", ANALYST)):
        info = mcp(token, "ontology_get_asset_info", {"asset_type": "knowledge_page", "asset_id": r7["name"]})
        results[f"{who} get R7 page"] = info if not isinstance(info, dict) else {
            k: info.get(k) for k in ("title", "state", "links", "related_assets", "asset_links", "http_error", "error")
            if k in info} or str(info)[:600]
    out = HERE / "auth-test-results.json"
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(results, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
