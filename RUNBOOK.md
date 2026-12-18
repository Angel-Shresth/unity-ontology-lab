# Runbook — you run, Claude checks

How to use it: run each step in **Git Bash**, from the `ontology-lab` folder unless it says otherwise.
After each phase, paste the outputs marked 📋 back to Claude. Write what you noticed in RESULTS.md as you go:
the surprises are the blog.

**Every new Git Bash window starts with these two lines:**

```bash
cd unity-ontology-lab   # the repo root
export MSYS_NO_PATHCONV=1
```

> ⚠️ Without `MSYS_NO_PATHCONV=1`, Git Bash silently rewrites Linux paths in your arguments
> (`/work` → `C:/Program Files/Git/work`) before Docker sees them. Commands still "work", but in the wrong
> place: we hit this on day one (the clone landed in `/work/C:/Program Files/Git/work/unitycatalog`).
>
> **PowerShell instead?** No export needed; use `${PWD}` where this runbook says `$(pwd -W)`.

---

## Phase A — Databricks: Unity Ontology OSS running locally, with our Nepali tables

**Goal of this phase:** the open-source Unity Catalog server (branch `ontology`) runs in a container, its MCP
endpoint answers, and our 5 hospital tables are registered in it.

### A1. Build the toolbox image (~10 min, once)

```bash
docker build -t angelbricks/uo platforms/databricks
```
- **What it does:** builds a Linux image with everything the demo needs: JDK 17, Rust, Bun, uv, buf, Node 22
  (read `platforms/databricks/Dockerfile`; each line has a reason).
- **Expect:** ends with `naming to docker.io/angelbricks/uo`.
- 📝 Note the build time.
- ❓ *Why a container at all? (hint: look at what `run_demo.sh` reads from `/proc`)*

### A2. Start the container

```bash
docker run -d --name uo -v uo-src:/work -v "$(pwd -W):/lab" -p 8080:18080 -p 8081:18081 -p 5173:15173 angelbricks/uo
docker exec uo ls /lab
```
- **Check:** the second line lists our files (`CLAIMS.md`, `data`, `eval`...). If it says
  "No such file", the mount is wrong: `docker rm -f uo`, check the export, run again.
- **What it does:** starts a long-running container `uo`.
  - `uo-src` is a Docker volume for the source code (Linux disk, much faster than a Windows folder for builds).
  - `$(pwd -W)` (this lab folder) appears inside as `/lab`, so the container can read our data and scripts.
  - Ports: Windows `8080` → container `18080` (forwarded to the server on `8080`; see `forward.sh`).
- **Expect:** a long container id. `docker ps` shows `uo` as `Up`.

### A3. Get the code (branch `ontology`)

```bash
docker exec uo git clone --branch ontology --depth 1 https://github.com/unitycatalog/unitycatalog /work/unitycatalog
docker exec uo git -C /work/unitycatalog log -1 --format="%h %cd %s"
```
- 📋 Paste the second line (the commit we tested: goes into the blog's "tested on").

### A4. Build and start the server (~5-10 min the first time)

```bash
docker exec uo bash -lc "cd /work/unitycatalog/examples/knowledge-demo && ./run_demo.sh up --server-only"
docker exec uo forward.sh
```
- **What it does:** builds the Java server with sbt, starts it on port 8080, loads the demo's own `acme`
  catalog. `--server-only` skips the web UI (we add it later). `forward.sh` opens the ports to Windows.
- 📝 Note the build time and anything that failed.

### A5. Is it alive?

```bash
curl.exe -s http://localhost:8080/api/2.1/unity-catalog/catalogs
curl.exe -s http://localhost:8080/api/2.1/unity-catalog/domains
```
- **Expect:** JSON. Catalogs should include `acme`; domains `finance` and `marketing` (the demo's).
- 📋 Paste both.

### A6. Talk to the MCP endpoint like an agent would

```bash
curl.exe -s http://localhost:8080/api/2.1/unity-catalog/mcp/ontology -H "Content-Type: application/json" -d "@platforms/databricks/mcp/tools_list.json"
```
- **What it does:** sends the JSON-RPC message `tools/list` (open `mcp/tools_list.json` to see it). This is
  exactly what Claude, Cursor or any MCP client sends first.
- 📋 Paste the output. Then read each tool's `description`: it is the agent's instruction manual.
- ❓ *What does the description of `ontology_search` tell the agent to send, and why might that matter for Nepali?*

### A7. Register our Nepali hospital tables

```bash
docker exec uo bash -lc "cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/load_nepal.py"
curl.exe -s "http://localhost:8080/api/2.1/unity-catalog/tables?catalog_name=hi&schema_name=hospital"
```
- **What it does:** `load_nepal.py` (read it first) creates catalog `hi`, schema `hospital` and 5 external Parquet
  tables pointing at `/lab/data/out/*.parquet`. Column comments are minimal on purpose: no units, no rules.
- **Expect:** `created hi.hospital.families` ... `claims`, then JSON listing 5 tables.

**Re-register after the data or loader changes** (e.g. the `*_paisa` → `*_amount` rename on day one):
```bash
for t in families members memberships encounters claims; do curl.exe -s -X DELETE "http://localhost:8080/api/2.1/unity-catalog/tables/hi.hospital.$t"; done
docker exec uo bash -lc "cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/load_nepal.py"
curl.exe -s "http://localhost:8080/api/2.1/unity-catalog/tables/hi.hospital.claims" | python -c "import sys,json; print([c['name'] for c in json.load(sys.stdin)['columns']])"
```
Deleting an *external* table only removes the catalog entry; the Parquet file stays.

### A8. What does an agent learn about `claims` with *no* ontology yet?

```bash
curl.exe -s http://localhost:8080/api/2.1/unity-catalog/mcp/ontology -H "Content-Type: application/json" -d "@platforms/databricks/mcp/claims_table_info.json"
curl.exe -s http://localhost:8080/api/2.1/unity-catalog/mcp/ontology -H "Content-Type: application/json" -d "@platforms/databricks/mcp/search_bima.json"
```
- **What it does:** asks for the `claims` table's details, then searches for `बीमा` (insurance).
- 📋 Paste both.
- ❓ *Looking only at the first output, could an agent know that `approved_paisa` must be divided by 100,
  or which year q1 means? This is the "before" picture for the blog.*

### A9. Start the demo's own web UI (~5-10 min the first time)

```bash
docker exec uo bash -lc "cd /work/unitycatalog/examples/knowledge-demo && ./run_demo.sh up"
docker exec uo pkill -x socat
docker exec -d uo bash /lab/platforms/databricks/forward.sh
```
- ⚠️ The web app listens only on IPv6 (`::1`). The original `forward.sh` sent 5173 to IPv4, so the browser showed
  `ERR_EMPTY_RESPONSE`. The fixed copy in `/lab` forwards 5173 to `[::1]`. `pkill -x socat` stops the old forwarders
  first (as separate commands: a `pkill -f` pattern inside `bash -lc "..."` matches its own shell and misfires).
- Check from Git Bash: `curl.exe -s -o /dev/null -w "%{http_code}\n" http://localhost:5173/` → `200`.
- **What it does:** same command as A4 but *without* `--server-only`, so it also builds and starts the **UI bridge**
  (Rust, port 8081) and the **web app** (Bun/Vite, port 5173). The server is already running; this adds the UI.
- Then open **http://localhost:5173** in your browser.
- **Expect:** a list of domains: only the demo's `finance` and `marketing` for now. **Our hospital won't show yet**:
  the UI is organised by domain, and our tables belong to no domain (remember `"domains": []` in A8). It appears in
  Phase C, when we create the domain and the pages.
- 📝 Note the build time; screenshot the domain list and one domain's **Graph** view.
- This UI shows **Databricks only**. Our own `dashboard/` compares all three platforms side by side.

### If something breaks
```bash
docker logs uo --tail 50
docker exec uo bash -lc "tail -50 /work/unitycatalog/examples/knowledge-demo/.data/*.log"
```
Paste the error; don't fix it silently — failures are findings.

### Stop / start later
```bash
docker stop uo      # keeps everything
export MSYS_NO_PATHCONV=1; docker start uo; docker exec uo bash -lc "cd /work/unitycatalog/examples/knowledge-demo && ./run_demo.sh up --server-only"; docker exec uo forward.sh
```

---

## Phase B — the clerk with no rulebook

### B0. Ask one question yourself, by hand

The agent (Claude) gets exactly **one tool**: `run_sql` on our hospital tables (`eval/sql_mcp.py`, read it: ~40
lines). No files, no web, no rules. We start it from an **empty folder** so it can't read this project's notes.

```bash
mkdir -p ~/agent-sandbox && cd ~/agent-sandbox
claude --mcp-config "D:/Y/gritbricks/angelbricks/ontology-lab/eval/mcp/baseline.json" --strict-mcp-config --tools "" --allowedTools "mcp__sql__run_sql" --model sonnet
```
- `--mcp-config ... --strict-mcp-config`: only our SQL tool, none of your usual MCP servers.
- `--tools ""`: no built-in tools (no reading files, no shell, no web).
- `--allowedTools`: our SQL tool runs without asking you each time.

Inside, paste this as your first message (context + question q1 in Nepali):

```
You are a data analyst at a hospital in Nepal. Data runs through 2026-11-30 (2083-08-14 BS).
Use the run_sql tool; tables are hi.hospital.<table>.
आर्थिक वर्ष २०८२/८३ मा दिइएको उपचारको स्वीकृत दाबी रकम जम्मा कति रुपैयाँ हो?
```
- Watch which SQL it writes. Then type `/exit`.
- 📋 Paste its final answer and the last SQL it ran.
- ❓ Compare with the correct answer (**NPR 9,697,048**). If it's different, which rule did it miss?
  The known wrong answers: **969,704,800** (forgot paisa), **9,779,797** (used BS calendar year 2082 instead of
  fiscal year), **9,761,919** (counted test patients).

## Phase B1 — baseline eval, all 8 questions automatically

`eval/run_eval.py` does what you did in B0, for every question: starts the agent in an empty folder with only the SQL
tool, asks the question, reads the `ANSWER:` line, compares it with `eval/gold.json`, and saves everything to
`eval/results/<arm>-<lang>-<time>.json`.

### B1a. Test with one question first (~1-2 min)
```bash
cd unity-ontology-lab   # the repo root
.venv/Scripts/python eval/run_eval.py --arm baseline --lang ne --questions q1
```
- **Expect:** one line like `q1 run1  WRONG  got=976191900.0  gold=9697048.0  turns=..` then a summary line.
  If you see `ERROR`, paste it.

### B1b. All 8 questions, Nepali, then English (~15-25 min each)
```bash
.venv/Scripts/python eval/run_eval.py --arm baseline --lang ne
.venv/Scripts/python eval/run_eval.py --arm baseline --lang en
```
- 📋 Paste the 8 result lines + summary line of each.
- ❓ *Which questions did it get right even without rules? Why those?* (look at each question's `rules` in
  `eval/questions.toml`)

### B2. The "paste the rulebook" control
```bash
.venv/Scripts/python eval/run_eval.py --arm docs --lang ne
.venv/Scripts/python eval/run_eval.py --arm docs --lang en
```
- Same questions, but `knowledge/RULES.md` is pasted into the agent's instructions.
- ❓ *If this scores high, what does an ontology still add?* (hint: 8 rules fit in a prompt; 800 don't, and a prompt
  has no permissions)

Runs use your Claude subscription through the `claude` CLI. We start with 1 run per question; for the final numbers
we repeat with `--runs 3` (an answer counts when 2 of 3 runs are right), because the agent is not deterministic.

## Phase C — put our rules into Unity Ontology, eval again

### C1. By hand in the web UI: domain, tag, two rule pages (~15 min)
Needs A9 running (http://localhost:5173). If it asks you to sign in, the server runs without `--auth`, so any
token works (or see the sign-in hint `run_demo.sh up` printed).

1. **Create the domain (UI):** **Domains** → **Create domain** → Domain ID `health-insurance` (the Tag key fills in
   by itself). Save. It shows **0 tables**.
2. **Tag our schema (command: the UI has no tag editor):**
   ```bash
   docker exec uo bash -lc "cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/tag_hospital.py"
   ```
   Refresh the domain: now it lists the **5 hospital tables**. 📸 screenshot.
3. **Create rule page R10 (UI):** **Pages** → **New page**. Title `Money is stored in paisa (R10)`. Body:
   > All money columns (`claims.claimed_amount`, `claims.approved_amount`, `memberships.contribution_amount`) are
   > in **paisa**. Divide by 100 for rupees. रकम पैसामा राखिएको छ; रुपैयाँका लागि १०० ले भाग गर्नुहोस्।

   Link it to tables `hi.hospital.claims` and `hi.hospital.memberships`. Save → it is a **Draft**.
4. **Ask before publishing:** does the agent see a draft? Search in English, then Nepali:
   ```bash
   curl.exe -s http://localhost:8080/api/2.1/unity-catalog/mcp/ontology -H "Content-Type: application/json" -d "@platforms/databricks/mcp/search_paisa.json"
   curl.exe -s http://localhost:8080/api/2.1/unity-catalog/mcp/ontology -H "Content-Type: application/json" -d "@platforms/databricks/mcp/search_paisa_ne.json"
   ```
   📋 Paste both. The Nepali search is `पैसा` but the page says `पैसामा` ("in paisa"). Whether it still matches is
   hypothesis **H3** (Nepali word endings).
5. Press **Publish**, run the same search again. 📝 note the result. Screenshot the page and the domain **Graph**.
6. Repeat 3–5 for **R9 fiscal year**: `Fiscal year starts Shrawan 1 (R9)`, link to `hi.hospital.encounters`, body
   from RULES.md R9.

- **Why only two by hand:** you learn what a page *is* and what the UI does. The other rules get loaded by a script
  (C2), so the eval can be re-run identically: hand typing 12 rules is how typos get into benchmarks.
- **What actually happened:** R10 was made by hand (draft, linked to claims and memberships), tested (H3, H9), then
  **deleted** before the derived-only eval. R9 was not made by hand; C2 loads it with the rest.

> From here on (2026-12-17 ~16:40) Claude runs the commands and records each one below, exactly as run.
> Anyone can repeat Phase C by running these blocks in order.

### C1b. Auto-derive the structure (dry run, then for real)
```bash
docker exec uo bash -lc "cd /work/unitycatalog/examples/knowledge-demo && ./run_demo.sh derive-ontology --catalog hi --schema hospital --domain health-insurance --dry-run --emit-ttl /lab/platforms/databricks/derived-dryrun.ttl"
docker exec uo bash -lc "cd /work/unitycatalog/examples/knowledge-demo && ./run_demo.sh derive-ontology --catalog hi --schema hospital --domain health-insurance"
```
- No model or key: it reads table and column metadata. Plans 5 classes, 25 properties, 5 relationships (from
  `<table>_id` names), 35 groundings. The dry run prints **"created 35"** but writes nothing (checked by search).
- Without `--publish` the derived pages are drafts. Drafts are served to agents (H9), so they count.

### C1c. Clean state for "derived only"
- Delete the hand-made R10 page (UI: page → **Delete**), then check that search for `paisa` returns `"results":[]`:
```bash
curl.exe -s http://localhost:8080/api/2.1/unity-catalog/mcp/ontology -H "Content-Type: application/json" -d "@platforms/databricks/mcp/search_paisa.json"
```

### C1d. Eval: derived only (~5 min per language)
```bash
.venv/Scripts/python eval/run_eval.py --arm uc --label uc-derived --lang ne --questions q1   # plumbing check
.venv/Scripts/python eval/run_eval.py --arm uc --label uc-derived --lang ne
.venv/Scripts/python eval/run_eval.py --arm uc --label uc-derived --lang en
```
- `--label` names the result file (`uc-derived-...`), so the later curated run is kept apart.
- Runs from 15:57-16:30 are in `eval/results/invalid/r10-maybe-present/`: the R10 page may still have existed then.

### q6 reworded (version 2): re-run q6 in the earlier arms
q6 v1 said "completed membership years". 2 memberships end on the cutoff day itself, so `<` (72) and `<=` (74) were
both fair readings. v2 names the cutoff: "ended on or before 2083-08-14 BS". The answer key is unchanged (74).
Results store the question version (`qv`), and the dashboard ignores v1 answers.
```bash
for arm in baseline docs; do for l in ne en; do .venv/Scripts/python eval/run_eval.py --arm $arm --lang $l --questions q6; done; done
```

### C2. Load all rules as published pages (~1 min)
```bash
docker exec uo bash -lc "cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/load_rules.py"
```
- `load_rules.py` reads `knowledge/RULES.md`: 12 pages (R1-R10, test, active), each with the English and the Nepali
  rule, its source and its columns, **published**, linked to its tables. Synonyms are left empty on purpose (H3).
  Safe to run again. `--delete` removes them (back to "derived only").

- Done 2026-12-17 ~16:50: `created` 12, second run `updated 12`. Searches checked (results in RESULTS.md C2).
- ⚠️ Send Nepali search words from a UTF-8 file (`-d @file.json`), not typed inline in a Git Bash argument:
  Windows mangles them and every Nepali search returns 0.

### C2b. Export the Databricks graph for our dashboard
```bash
docker exec uo bash -lc "cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/export_graph.py"
.venv/Scripts/python dashboard/build.py
```
- Writes `platforms/databricks/graph.json`: 5 tables, 5 classes, 5 relationships, 12 rules (22 nodes, 26 edges);
  the 25 property pages are counted, not drawn. Open `dashboard/index.html#graphs:databricks`.

### C3. Eval: derived + rules (~5 min per language)
- ⏸ Waiting: the Claude 5-hour usage limit was hit at 16:43 (resets 18:50). Also re-run docs-en q6, which hit it.
```bash
.venv/Scripts/python eval/run_eval.py --arm uc --label uc-curated --lang ne
.venv/Scripts/python eval/run_eval.py --arm uc --label uc-curated --lang en
.venv/Scripts/python dashboard/build.py
```

## Phase D — NVIDIA auto-ontology (Claude runs these; started 2026-12-17 ~17:00)

Same idea as Phase C: first **auto-generated only** (`nvidia-auto`), then **with our rules added** (`nvidia-curated`).
NVIDIA's README: "The *Auto* in the name covers the first draft. Expert edits and certification remain essential."

### D1. Get the code and configure (git-ignored: `platforms/nvidia/ext/`, `ext/.env`, `*.key`)
```bash
cd platforms/nvidia && git clone --depth 1 -c core.autocrlf=false https://github.com/NVIDIA/auto-ontology.git ext   # 48dd493
```
- ⚠️ **`-c core.autocrlf=false` matters on Windows.** Without it Git checks scripts out with CRLF line endings, the
  images build fine, and then the migrate container dies: `exec /usr/local/bin/entrypoint.sh failed: No such file or
  directory` (exit 127). Fix for an existing clone: `git config core.autocrlf false && git rm -rq --cached . && git
  reset -q --hard` (keeps untracked `.env` and the override), then rebuild.
- `ext/.env` is written by a short Python snippet (see RESULTS D1) from `.env.example`: `DEFAULT_MODELS_API_KEY` read
  from `nvapi.key`, per-role `*_API_KEY` lines removed (they fall back to it), random passwords and `AUTH_SECRET`,
  `CONNECTION_STRINGS=postgresql://postgres:<pw>@postgres:5432/hospital`, `COMPOSE_PROJECT_NAME=nvontology`.
- **Ports:** 3000 and 5432 are taken on this machine (a Node dev server, a local Postgres), so: `POSTGRES_PORT=5433`,
  `APP_URL=http://localhost:3010`, and `ext/docker-compose.override.yml` publishes the web app on **3010**
  (`ports: !override ["3010:3000"]`).

### D2. Postgres + our data
```bash
cd platforms/nvidia/ext && docker compose up -d --wait postgres && cd ../../..
.venv/Scripts/python platforms/nvidia/load_postgres.py
```
- Database `hospital`, schema `hospital`, the same 5 tables (400 / 1,944 / 829 / 1,906 / 1,906 rows) and the same
  minimal column comments as in Unity Catalog. No declared keys (as in UC): NVIDIA must infer the joins.

### D3. Build and start the stack (~15-30 min the first time)
```bash
cd platforms/nvidia/ext && docker compose up -d --build && cd ../../..
```

### D4. Sign in, API token, compilation on (no UI clicks)
```bash
.venv/Scripts/python platforms/nvidia/setup_api.py
.venv/Scripts/python platforms/nvidia/setup_api.py --status    # repeat until the semantic layer reports terms
```
- Token saved to `platforms/nvidia/nv_api.key`. Web UI: http://localhost:3010 (admin email/password in `ext/.env`).
- Done 17:27: token saved, compilation on; it finished in 37 s (`'calculated': True`).

### D4b. Look at what it generated, export the graph
```bash
.venv/Scripts/python platforms/nvidia/export_graph.py     # -> platforms/nvidia/graph.json, dashboard #graphs:nvidia
.venv/Scripts/python dashboard/build.py
```
- Column descriptions saved in `platforms/nvidia/auto-columns.txt` (see RESULTS Phase D). `GET /api/terms` takes
  `limit` up to 100 (200 returns HTTP 422).

### D5. Eval: auto-generated only
```bash
.venv/Scripts/python eval/run_eval.py --arm nvidia --label nvidia-auto --lang ne
.venv/Scripts/python eval/run_eval.py --arm nvidia --label nvidia-auto --lang en
```
- The agent reaches NVIDIA through `platforms/nvidia/nv_mcp.py`, not NVIDIA's own MCP server: theirs only signs in
  interactively (OAuth), and our eval is headless. Same 6 read-only tools, same names and descriptions, same REST
  routes. `ask_question` and `check_answerable` are left out: they run NVIDIA's model, and the agent under test must
  stay the same Claude model in every arm.

## Phase D — notes
## Phase E — Snowflake

---

## Dashboard (any time)

```bash
.venv/Scripts/python dashboard/build.py      # gathers results, rules, graphs into dashboard/data.js
start dashboard/index.html                   # opens in your browser (Git Bash: start; or double-click the file)
```
Tabs: **Scoreboard** (✓/✗ per question and setup; hover a cell for the missed rule + the agent's SQL),
**Rules missed**, **Ontology graphs** (our target rulebook now; each platform's graph after Phases C-E).
Rebuild after every eval run.

## R — Data switched from paisa to rupees (2026-12-17, user decision: "who uses paisa these days?")

Claude ran these. Paisa was our own storage choice (R10, "hospital policy"), not a Nepali rule, and unrealistic.
```bash
python <scratchpad>/to_rupees.py            # generate.py drops *100; questions.toml drops /100 and R10; RULES.md drops R10
.venv/Scripts/python data/generate.py       # same seed, same rows; amounts = old / 100
.venv/Scripts/python eval/gold.py           # all 8 gold answers identical to the paisa-era (rupee) answers
docker exec uo bash -lc "cd /work/unitycatalog/ai/knowledge && uv run python /lab/platforms/databricks/load_rules.py"
#   -> "deleted (retired) Money is stored in paisa (R10)", 11 pages updated. UC tables read data/out in place.
.venv/Scripts/python platforms/nvidia/load_postgres.py   # reload hospital.* in NVIDIA's Postgres
.venv/Scripts/python platforms/nvidia/setup_api.py --reset   # {'status': 'accepted'}: recompile semantic layer
git mv eval/results/*.json eval/results/archive-paisa/   # 9 paisa-era result files; dashboard ignores subfolders
```
Paisa-era NVIDIA outputs backed up before recompiling (auto-columns.txt, graph.json: "in cents" came from paisa values).
Queue (`rupee-queue.sh`, from 18:56): baseline, docs, uc-curated (11 pages), uc-derived (pages deleted, then reloaded),
nvidia-auto (after recompile), dashboard build. Stops at the first `is_error` record.
- ⏳ Retake blog screenshots that show R10: the hand-made draft page (use R9), the dashboard graph (11 rule pages).

## P — Permissions test, authorization ON (2026-12-18, Claude ran these)

A second server with its own data dir, so the no-auth hospital server (`.data`) is untouched.
```bash
docker start uo     # Docker Desktop had stopped overnight; the server does not autostart
docker exec uo bash -lc "cd /work/unitycatalog/examples/knowledge-demo && UC_DEMO_DATA_DIR=/work/authdata ./run_demo.sh up --auth --server-only"
#   -> creates analyst@acme.example, token in /work/authdata/analyst.token
docker exec uo bash -lc "cd /work/unitycatalog/ai/knowledge && export UC_TOKEN=\$(cd /work/authdata/home && /work/unitycatalog/bin/uc-admin-token) ANALYST_TOKEN=\$(cat /work/authdata/analyst.token) && uv run python /lab/platforms/databricks/auth_test.py"
#   loads hi.hospital + domain + 11 rule pages, grants analyst SELECT on all hospital tables except claims,
#   syncs platforms/databricks/wiki-auth/ (3 snippets), creates 1 DRAFT page, searches as admin and analyst
#   -> platforms/databricks/auth-test-results.json
docker exec uo bash -lc "cd /work/unitycatalog/examples/knowledge-demo && UC_DEMO_DATA_DIR=/work/authdata ./run_demo.sh down && ./run_demo.sh up"
docker exec -d uo bash /lab/platforms/databricks/forward.sh   # UC 200, UI 200; 'fiscal year' search still finds R9
```
Results: claims-linked snippet hidden from analyst; **unlinked copy visible** (H4); members-linked visible; draft hidden
from analyst, shown to admin (H9 with auth on); R7 page visible to analyst with its claims link removed (H5).
