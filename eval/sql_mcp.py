"""MCP server (stdio) that gives an agent ONE tool: read-only SQL over our hospital data.

Tables appear as hi.hospital.<table> (DuckDB over data/out/*.parquet), the same names as in Unity Catalog.
This is the only way the agent can touch the data, in every eval arm. No knowledge is added here.
"""
from pathlib import Path

import duckdb
from mcp.server.mcpserver import MCPServer

LAB = Path(__file__).resolve().parents[1]
TABLES = ["families", "members", "memberships", "encounters", "claims"]
ALLOWED_START = ("select", "with", "describe", "show", "summarize", "from")
MAX_ROWS = 200

con = duckdb.connect()
con.execute("attach ':memory:' as hi")
con.execute("create schema hi.hospital")
for t in TABLES:
    con.execute(f"create view hi.hospital.{t} as select * from read_parquet('{(LAB / 'data/out' / f'{t}.parquet').as_posix()}')")

server = MCPServer("sql", instructions="Read-only DuckDB SQL over the hospital's tables hi.hospital.<table>.")


@server.tool()
def run_sql(query: str) -> str:
    """Run one read-only DuckDB SQL statement (SELECT / WITH / DESCRIBE / SHOW / SUMMARIZE).
    Tables: hi.hospital.families, members, memberships, encounters, claims. Returns up to 200 rows as text."""
    q = query.strip().rstrip(";")
    if not q.lower().startswith(ALLOWED_START) or ";" in q:
        return "ERROR: only one read-only statement (SELECT, WITH, DESCRIBE, SHOW, SUMMARIZE) is allowed."
    try:
        cur = con.execute(q)
        cols = [d[0] for d in cur.description]
        rows = cur.fetchmany(MAX_ROWS + 1)
    except Exception as e:  # the agent should see SQL errors and fix its query
        return f"ERROR: {e}"
    out = [" | ".join(cols)] + [" | ".join("NULL" if v is None else str(v) for v in r) for r in rows[:MAX_ROWS]]
    if len(rows) > MAX_ROWS:
        out.append(f"... truncated at {MAX_ROWS} rows")
    return "\n".join(out)


if __name__ == "__main__":
    server.run("stdio")
