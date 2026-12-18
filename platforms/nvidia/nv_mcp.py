"""MCP server (stdio): NVIDIA auto-ontology's read-only glossary tools, called with an API token.

Why a wrapper: NVIDIA's own MCP server (ext/mcp) signs each user in through an interactive OAuth flow and
"There is no way to configure a token for the server itself" (ext/docs/mcp.md). Our eval runs headless, so this
server calls the same REST routes NVIDIA's server exposes (ext/mcp/auto_ontology_mcp/tools.py, CURATED list),
with the same tool names and NVIDIA's own tool descriptions, authenticated by x-api-key.

Left out on purpose: ask_question (NVIDIA's own Nemotron agent would answer instead of ours) and check_answerable
(it runs NVIDIA's reasoning model). The agent under test stays the same Claude model as in every other arm.
Token: platforms/nvidia/nv_api.key (setup_api.py).
"""
import json
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from mcp.server.mcpserver import MCPServer

APP = "http://localhost:3010"
TOKEN = (Path(__file__).resolve().parent / "nv_api.key").read_text(encoding="utf-8").strip()
MAX_CHARS = 12000

server = MCPServer("nv", instructions="NVIDIA Auto Ontology glossary over the hospital's database (read-only).")


def get(path: str, params: dict | None = None) -> str:
    url = APP + path + ("?" + urllib.parse.urlencode({k: v for k, v in params.items() if v is not None}) if params else "")
    req = urllib.request.Request(url, headers={"x-api-key": TOKEN})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            text = json.dumps(json.loads(r.read().decode("utf-8")), ensure_ascii=False)
    except urllib.error.HTTPError as e:
        return f"ERROR {e.code}: {e.read().decode('utf-8', 'replace')[:500]}"
    return text if len(text) <= MAX_CHARS else text[:MAX_CHARS] + " ... (truncated)"


@server.tool()
def search_terms(query: str, limit: int = 10) -> str:
    """Search the business glossary. Terms are the human-meaningful concepts Auto Ontology has compiled over the
    connected databases — "Customer", "Open Order", "Net Revenue" — each mapped to real columns and SQL expressions.
    Use this first to learn what a business word actually means in this deployment before asking a question that
    depends on it."""
    return get("/api/terms", {"query": query, "limit": limit})


@server.tool()
def get_term(term_id: str) -> str:
    """Fetch one glossary term: its description, synonyms, and the terms related to it. Use after search_terms to
    confirm a term means what you assumed."""
    return get(f"/api/terms/{urllib.parse.quote(term_id)}")


@server.tool()
def get_term_columns(term_id: str) -> str:
    """List the physical table columns a glossary term maps to. This is how you get from a business concept to the
    data behind it."""
    return get(f"/api/terms/{urllib.parse.quote(term_id)}/column-attributes")


@server.tool()
def get_term_sql_attributes(term_id: str) -> str:
    """List the SQL attributes defined under a glossary term — reviewed SQL expressions such as a margin, a ratio,
    or a rolling total. Prefer reusing one of these over inventing the arithmetic yourself."""
    return get(f"/api/terms/{urllib.parse.quote(term_id)}/sql-attributes")


@server.tool()
def get_sql_attribute(attr_id: str) -> str:
    """Fetch one SQL attribute: its expression, the term it belongs to, and what it is for."""
    return get(f"/api/sql-attributes/{urllib.parse.quote(attr_id)}")


@server.tool()
def describe_table(table_id: str) -> str:
    """Describe what one table means: the glossary terms that map to it, the stored queries from query history that
    reference it, and the semantic foreign keys that join it to other tables. Each foreign key says how it was
    established (a declared constraint, or inferred and whether values and a real join confirmed it), so prefer
    well-supported joins and treat an unconfirmed model pick with care."""
    return get(f"/api/exploration/tables/{urllib.parse.quote(table_id)}/details")


if __name__ == "__main__":
    server.run("stdio")
