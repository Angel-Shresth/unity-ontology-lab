# ontology-lab: results log

Machine: Windows 11, Docker Desktop (container: 8 CPUs, 7.5 GB RAM), Git Bash. Date: 2026-12-17.

## Phase A — Unity Ontology OSS running locally (Databricks)

**Tested on:** `unitycatalog/unitycatalog`, branch `ontology`, commit `b71d00c` (2026-12-16,
"[Docs] Link the README's Unity Ontology entry to the prototype (#2594)").

| Step | Result |
|---|---|
| Toolbox image (JDK 17, Rust, Bun, uv, buf, Node 22) | ✅ ~15 min; slowest: Rust/Bun/uv install ~320 s, apt ~274 s |
| Server build (`run_demo.sh up --server-only`) | ✅ sbt `Total time: 730 s (12:10)`; sbt heap capped at ~1 GB (GC warning, harmless); many Hibernate deprecation warnings (harmless) |
| Demo sample data | Loads its own retail catalog `acme` (customers, orders, refunds) automatically. Left in place, not used in our tests |
| Reachable from Windows | ✅ `/catalogs` → `acme`; `/domains` → `finance`, `marketing` |
| MCP `tools/list` | ✅ 5 tools: `ontology_search`, `ontology_get_asset_info`, `ontology_create_page`, `ontology_submit_feedback`, `ontology_list_domains`. Full answer: `platforms/databricks/mcp/tools_list.out.json` |
| Our tables registered | ✅ catalog `hi`, schema `hospital`, 5 external Parquet tables (`file:///lab/data/out/*.parquet`) |

### Setup pitfalls (real, keep for the post)
- **Git Bash path rewriting:** without `MSYS_NO_PATHCONV=1`, Git Bash turned `/work` into
  `C:/Program Files/Git/work` and the mount `/lab` into `\Program Files\Git\lab`. Commands still "succeeded":
  the clone landed in `/work/C:/Program Files/Git/work/unitycatalog`, and `git log` "worked" because its path was
  rewritten the same way. Only found by inspecting the container.
- **Our own design flaw:** money columns were first named `*_paisa`, so the unit leaked through the column name and
  rule R10 was no trap. Renamed to `*_amount` before any eval. Gold answers unchanged.

### The "before" picture (no ontology loaded)
- `ontology_get_asset_info` on `hi.hospital.claims` returns column names, types, our minimal comments
  ("Approved amount"), `"tags": []`, `"domains": []`. Nothing about units, fiscal year, valid statuses, test members.
  Re-run after re-registering shows `claimed_amount` / `approved_amount`: no unit anywhere in the schema.
- `ontology_search` for `बीमा` (insurance): `"results": []`, with the server's own hint:
  *"No results. Every term must match; retry with fewer or broader keywords (1 to 3)."*
  → first-hand evidence for H3 (every keyword must match).
- Every MCP reply carries the answer twice: `structuredContent` (JSON for programs) and `content[].text` (for the model).

### Screenshots
- `blog/images/a8-claims-table-info-no-ontology.png`: agent's view of `claims` with no ontology.
  Retaken after re-register: shows `claimed_amount` / `approved_amount`. Usable.
- `blog/images/a8-search-bima-no-results.png`: search `बीमा` → no results + server hint "Every term must match".
  Usable as is.

## Phase B0 — one question by hand (no ontology)

Agent: Claude (`claude` CLI 2.1.351, `--model sonnet`), only tool `run_sql` (eval/sql_mcp.py), started from an empty
folder. Question q1 in Nepali (approved claim amount, FY 2082/83). Run by Angel, 2026-12-17.

| | Value |
|---|---|
| Agent's answer | रु. ९७,६१,९१,९०० (**976,191,900**), from 822 approved claims, 6 SQL calls |
| Correct | **9,697,048** (816 claims) |
| Off by | ~100× |

What it got **right**: fiscal year = Shrawan 1 to Asar end (it wrote 2082-04-01 to 2083-03-31), dated claims by the
**encounter** date (it said so explicitly), counted only `status='approved'`. It answered fully in Nepali.

What it got **wrong**, verified in DuckDB (with test rows: 822 claims, sum 976,191,900 = exactly 100 × 9,761,919):
1. **Paisa (R10):** reported the raw `approved_amount` sum as rupees.
2. **Test patients:** included the 6 claims of test members (`is_test`), although the flag is right there in `members`.

3. **Calendar (latent):** it ended the year at "२०८३-०३-३१", but **Asar 2083 has 32 days** (checked with
   nepali-datetime: last day = 2083-03-32). No visits fall on 2083-03-32 in our data, so it did not change this answer,
   but the filter is wrong in general. Correct: `< '2083-04-01'`. BS months vary from 29 to 32 days by year.

So the "clerk" handled the Nepali calendar but not the two hospital-specific rules, and gave a confident, well-explained
wrong number.

## Phase B1 — baseline eval (automatic)

**Run 1 (2026-12-17 14:19, Nepali): invalid, eval bug.** All 8 replies were real answers (6-13 turns, 17-30 s each),
but none ended with the `ANSWER:` line requested in the *system prompt*, so nothing could be scored (`got=None`).
Fix: the format request now travels with each question (same for every arm). Files kept in `eval/results/invalid/`.
Readable answers from that run, for the record:
- q1: 976,191,900 (same paisa + test-patient miss as B0) ❌
- q2: chose its **own** lateness rule (30 days after evaluation), said so, and offered to recompute: "the table has no
  deadline, so I used my own assumption". ❌ (rule R7 is 15 days) — honest, but wrong without the rule.
- q3: **91** ✅ ("direct + not emergency" is guessable from column names `entry_route`, `is_emergency`).

**Run 2 (2026-12-17, after the fix): baseline = 2/8 in Nepali, 2/8 in English.**
Files: `eval/results/baseline-ne-20261217-1426.json`, `baseline-en-20261217-1430.json`. Diagnoses: `eval/diagnoses.toml`.

| Q | Nepali | English | Correct | Rule(s) missed (from the agent's SQL) |
|---|---|---|---|---|
| q1 approved amount FY 82/83 | 976,191,900 | 976,191,900 | 9,697,048 | paisa (R10), test patients |
| q2 claims paid late | 202 | 113 | 208 | ne: right 15 days but dropped ambulance claims on its own + tests; en: invented 30 days (R7) |
| q3 referral breaks | **91 ✅** | **91 ✅** | 91 | none: guessable from `entry_route`, `is_emergency` |
| q4 families over ceiling | 345 | 44 | 37 | family-size ceiling (R1); ne also paisa; en also tests |
| q5 govt contribution | 994,000 | 451,500 | 404,250 | FCHV 50% (R3); ne also "active in FY" instead of "activated in FY" (R9) |
| q6 10% discount | 440 | 440 | 74 | discount conditions (R4) |
| q7 active on 2083-08-01 BS | **1,485 ✅** | **1,485 ✅** | 1,485 | none: converted BS → AD correctly by itself |
| q8 ambulance overpaid | 0 | 0 | 7,752 | ambulance cap (R8): read "overpaid" as approved − claimed |

Observations:
- Both right answers need no hospital rule: one is guessable from column names, one is general knowledge (BS calendar).
- Every wrong answer misses a **hospital/regulation rule**, never SQL skill. The SQL is clean.
- **Inconsistent within one run:** in English q4 it treated amounts as paisa (compared with 10,000,000), but in q1
  it reported paisa as rupees. Without a rule, the same agent guesses differently per question.
- Same score in both languages, but **different wrong answers** (q2, q4, q5): language changes the guess, not the gap.
- 1 run per question so far; final numbers need `--runs 3`.

### ⚠️ Correction (2026-12-17 ~14:55): runs 1 and 2 and the first docs run had a cut-off system prompt
On Windows the `claude` command is a batch wrapper (`claude.CMD`); `cmd.exe` cuts an argument at its first line break.
Our multi-line system prompt (passed with `--append-system-prompt`) arrived as **its first line only**:
"You are a data analyst at a hospital in Nepal that takes part in the national health insurance program."
Lost: the reporting date (2026-11-30), the table names, "reply in the question's language", and in the docs arm the
**whole rulebook**.
- Proof: a two-line system prompt "…\nThe secret word is MANGO." → agent answered "NONE". Same text via
  `--append-system-prompt-file` → "MANGO" (+ a Nepali line arrived intact).
- Clues we had: baseline q6 used 2026-12-17 as "today" (the date line was missing); docs q1 still ignored paisa
  although the pasted rulebook says it in plain words; docs answers ≈ baseline answers.
- This was also the real cause of run 1's missing `ANSWER:` lines (not the agent "ignoring" the instruction).
- Fix: `run_eval.py` writes the prompt to a file and passes `--append-system-prompt-file`.
- The 2/8 runs above are kept in `eval/results/invalid/truncated-prompt/` and are **not the baseline**. They are,
  in effect, a "bare question" run (no date, no table names). The per-answer diagnoses still describe what the agent
  did in those runs, but the official baseline must be re-run.

## Phase C1 — first rule page by hand (web UI)

- Domain `health-insurance` created in the UI; schema `hi.hospital` tagged by `tag_hospital.py` (the UI has no tag
  editor). The domain shows **Assets (1): hospital, schema · Direct**, and its graph shows the **5 tables**, inherited
  from the schema tag. No lines between tables: no joins are shown (our tables declare no keys).
- Page `Money is stored in paisa (R10)` created as a **draft**, Synonyms and Description empty on purpose. The New page
  form has no table-link field; links are added afterwards with **Add relationship**.
- Search results through MCP `ontology_search`, page still a draft:

| Query | Where the word is | Result |
|---|---|---|
| `paisa` | title and body | ✅ found, `"state":"DRAFT"` |
| `rupees` | body only | ✅ found: the body is indexed |
| `पैसा` | not in the page (the page says `पैसामा`) | ❌ 0 results, hint "Every term must match" |
| `पैसामा` | body, exact form | ✅ found |
| `भाग` | body, exact form | ✅ found |

- **Conclusion:** Devanagari is indexed; search needs the **exact word form**. A Nepali word with a different ending
  (पैसा vs पैसामा, "in paisa") does not match: no stemming. (H3 ✅ for inflection.)
- **Drafts are served to agents** (H9 ✅). The result carries `state: DRAFT`, but nothing filters it out. Scope: authorization off; with auth on the guide limits drafts to owner, curators and admins (untested).
- UI note: the page body shows Markdown as raw text (`**paisa**`).

### C1b — `derive-ontology` dry run: can Unity Ontology find the structure by itself?

`./run_demo.sh derive-ontology --catalog hi --schema hospital --domain health-insurance --dry-run --emit-ttl ...`
(no model, no API key; it reads table and column metadata only). Plan saved in `platforms/databricks/derived-dryrun.ttl`.

- Output: `classes 5, properties 25, relationships 5 (from column naming), groundings 35`, then `created 35`.
  ⚠️ Despite the wording, the dry run wrote nothing: an MCP search for `Encounter` returned 0 results afterwards.
- **Structure: 5/5 joins found**, exactly our list (members→families, memberships→families, encounters→members,
  encounters→memberships, claims→encounters), by matching `<table>_id` column names.
- **Meaning: 0.** Every definition is copied from our minimal column comments: `contribution_amount` → "Contribution"
  (integer), `encounter_date_bs` → "Visit date" (string), `is_test` → "Test record flag". No mention of paisa,
  rupees, fiscal year or Shrawan anywhere in the file. Class names are singularised (`claims` → "Claim").
- So it can find the **structure** from names, but none of the **meaning**: the rules our 8 questions test.
- **Scope of this claim:** our test is 5 tidy tables and 8 questions about meaning. It does not measure what
  derivation is for at enterprise scale: a first map of hundreds of tables, joins an agent would otherwise have to
  guess, and typed pages that curators then attach rules to. A fair line for the post: "on questions about meaning
  it adds nothing by itself; it gives the structure that the rules then hang on." The 5/5 also depends on our clean
  `<table>_id` naming.

### C1c — `derive-ontology` applied (no `--dry-run`)

Angel ran it for real. The domain graph now shows 5 tables, 5 classes, 25 properties, 5 relationships ("Many to one")
and our 1 page (R10). Screenshots: `c1c-domain-graph-derived.png`, `c1c-derived-typed-links.png`.
⚠️ The R10 draft page is also in the domain, so a run now would be "derived + R10", not "derived only".

## Phase B1/B2 — official baseline and docs (after the prompt-file fix)

| Arm | Nepali | English | File |
|---|---|---|---|
| baseline (no rules) | **3/8** | **2/8** | baseline-ne-20261217-1456, baseline-en-20261217-1500 |
| docs (RULES.md in prompt) | **7/8** | **7/8** | docs-ne-20261217-1502, docs-en-20261217-1505 |

- Baseline right: q2, q7 (both languages), q3 (Nepali only).
- Docs misses only **q6** in both languages: answer 72, gold 74.
- **q6 is our question's fault, not the agent's.** Gold counts memberships with `expiry_date <= 2026-11-30`; the agent
  used `< 2026-11-30`. Checked in DuckDB: `<=` → 74, `<` → 72. The 2 rows that differ expire *on* the data cutoff day.
  The question says "completed membership years", and a year ending today is arguably not completed yet. The agent's
  reading is defensible. In English it even noted another ambiguity (pending claims → 70).
  **Decision pending:** rewrite q6 to say the cutoff explicitly and re-run q6 in every arm. The gold must not change
  after seeing answers without re-running every arm.
- H2 (pasting docs does about as well on a small rule set) is now the bar every ontology arm must reach: 7/8.

### C1d — eval, derived only (clean: R10 deleted, checked by search)

| Arm | Nepali | English | Files |
|---|---|---|---|
| uc-derived | **3/8** | **3/8** | uc-derived-ne-20261217-1634, uc-derived-en-20261217-1638 |

- Same questions right as the baseline (q2, q3, q7), and the same wrong numbers (q1 = 976,191,900 again).
- **Cost:** 10-27 turns per question, against 4-13 for the baseline. The agent searched the ontology every time, found
  structure pages ("bare column descriptions", its words) and no rules.
- **Abstained on q6 (English):** "Nothing defines a 10% renewal discount... any number I produced would be a guess.
  Please give me the discount rule." Scored wrong (no number), but it is the honest answer: better than inventing one.
- ⚠️ **Our data's limitation, found by that agent:** it compared each year's `contribution_amount` with the year before.
  All 429 renewals have ratio 1.0, so the generator **never applies** the R4 discount to the next contribution. q6 still
  has one right answer (it counts who *earned* the discount), but a reader could fairly call the data unrealistic.
  Noted, not fixed (fixing it changes the data under every result so far).
- Scope: 5 tables, 8 meaning questions, 1 run each.

### q6 v2 re-runs (explicit cutoff)

| Arm | Nepali | English |
|---|---|---|
| baseline | 432 ✗ | 429 ✗ |
| docs | **74 ✓** | ⏸ hit the Claude 5-hour usage limit (no answer; moved to `invalid/usage-limit/`) |

So docs-ne is now **8/8**. Errored runs (`is_error`) are skipped by the dashboard.

### C2 — all rules loaded as pages

`load_rules.py`: 12 pages (R1-R10, test, active), **published**, English + Nepali body, linked to their tables.
Second run: `updated 12`, no duplicates.

Search checks (through MCP, request sent from a UTF-8 file):

| Query | Found |
|---|---|
| `discount`, `paisa`, `fiscal year`, `test` | ✅ the right rule page (`test` also finds the derived "Is Test" draft) |
| `पैसा`, `पैसामा`, `नवीकरण`, `आर्थिक वर्ष`, `साउन`, `योगदानमा`, `१०%` | ✅ |
| `छुट` ("discount") | ❌ 0, but `छुट।` (with the Nepali full stop) ✅ |

- **H3b (new, ✅): a word right before the Nepali full stop `।` (danda) can't be found by itself.** The server splits
  text with Java's `BreakIterator.getWordInstance(Locale.ROOT)` (`KnowledgeTokenizer.java`). Run on our R4 text in the
  container's Java 17, it returns `[छुट।]` as one word, while it splits off `.` in English. Every Nepali sentence ends
  with `।`, so the last word of each sentence (often the key noun or verb) is only findable with the `।` attached.
  Workaround: a space before `।`, or synonyms.
- ⚠️ **My testing mistake, caught:** Nepali typed straight into a `curl.exe` argument in Git Bash gets mangled by
  Windows, and every Nepali search returned 0. Sent from a UTF-8 file, they work. The earlier C1 searches used files,
  so they stand.

## Phase D — NVIDIA auto-ontology (auto-generated only)

Setup (RUNBOOK D1-D4): clone 48dd493, Docker Compose, our 5 tables in its Postgres (database `hospital`), models on
build.nvidia.com (`nemotron-3.5-lightning-30b-a3b` for text, `nemotron-3.5-embed-1b` for embeddings).

- **Pitfalls:** ports 3000/5432 taken on this machine → web app on 3010, Postgres on 5433. Windows Git turned line
  endings into CRLF, so the images built but the migrate container died (`entrypoint.sh: No such file or directory`,
  exit 127): the entrypoint is written inline in the Dockerfile, so the Dockerfile's own CRLF leaked into it. Fixed by
  re-checking out with `core.autocrlf=false`.
- **Their MCP server signs in only interactively** (OAuth; "There is no way to configure a token for the server
  itself", ext/docs/mcp.md). Our headless eval uses `platforms/nvidia/nv_mcp.py`: the same 6 read-only tools and REST
  routes, with an API token. `ask_question` and `check_answerable` left out (they run NVIDIA's model).
- **Compilation:** ingest 4.0 s (5 tables, 35 columns, 40 embeddings), semantic compilation **37 s**.
  Full output saved in `platforms/nvidia/auto-columns.txt`; graph in the dashboard (`#graphs:nvidia`).

What it produced, against our rulebook:

| | NVIDIA auto | Databricks `derive-ontology` |
|---|---|---|
| Terms / classes | 5 (Encounter, Family, Insurance Claim, Member, Membership) | 5 |
| Joins found | **2 of 5** (encounters→members, encounters→memberships). Missed members→families, memberships→families, claims→encounters | **5 of 5** (from `<table>_id` names) |
| SQL attributes (metrics) | 0 (no query history to learn from) | n/a |
| Uses a model | yes (Nemotron), reads sample values | no, names only |

**Meaning it inferred from names and sample values (none of this came from us):**

| Column | NVIDIA's description | vs our rules |
|---|---|---|
| `encounter_date_bs` | "recorded in the **Bikram Samvat** calendar system" | ✅ right (part of R9; no fiscal-year rule) |
| `claimed_amount`, `approved_amount` | "dollar amount ... formatted as an integer **in cents**" | ½: the ÷100 is right (R10), the currency is wrong (rupees/paisa, not dollars/cents) |
| `contribution_amount` | "in the smallest currency unit, with sample values such as 350000 representing whole dollars" | contradicts itself in one sentence |
| `is_test` | "a test entry rather than a live production record" | meaning right; nothing says "exclude from counts" |
| `membership_year_no` | "Specifies the **calendar year**" (samples 1, 2, 3) | ❌ wrong: it is a sequence number |
| Membership term | "a member's participation in a family unit for a specific year" | ❌ wrong: it is the family's insurance year |
| `subsidy_category`, `entry_route`, `visit_type` | lists the values | no rules (R3, R5, R8) |

- So the model read **some meaning from the data itself**: the unit hint for money and the BS calendar, which no
  name-only tool can do. It also stated a few wrong things with the same confidence. Every element is
  `certification: pending`, which is NVIDIA's point: a draft for experts to certify.
- Scope: 5 small tables, no query history (NVIDIA mines query logs for SQL attributes; we had none), one compilation.

## R — Rupee data (2026-12-17)

All results above this line are **paisa-era** (archived in `eval/results/archive-paisa/`). From here, amounts are in
rupees and R10 is retired (11 rule pages). Gold answers are unchanged (checked: all 8 identical). NVIDIA's "in cents"
inference (D) was made on paisa values; re-check after recompiling on rupees.

### R1 — rupee queue (18:56–19:24)
| Arm | ne | en |
|---|---|---|
| baseline | 3/8 | 2/8 |
| docs (rulebook in prompt) | 8/8 | 8/8 |
| nvidia-auto | 2/8 | 2/8 |
| uc-curated / uc-derived | set aside, see below | |

- **Validity problem found:** uc-curated ne q1 answered "Ontology tools were down (`uc` server failed to load)". The old
  runner used `--output-format json`, which hides MCP connection status and tool calls, so no uc/nvidia record from this
  queue can prove its knowledge server connected. uc files moved to `invalid/unverified-tools/`; nvidia kept for now
  (Part 2), to be re-run. Runner now uses stream-json: every record has `mcp_status`, `tools_used`, `tool_calls`, and a
  run whose knowledge server is not `connected` is `is_error` (skipped by dashboard).
- **Check runs (new runner, `invalid/checks/`):** uc q1 ne and en, server connected, 3 ontology searches each, still
  9,761,919 (test members included). en searches: "approved claim amount", "fiscal year", "claim". **Never "test"**:
  a rule the question doesn't name is never searched for, so keyword search can't surface it.
- baseline q1 = 9,761,919 in both languages: fiscal year right, test members included (difference 64,871 = test).
- **NVIDIA recompiled on rupees** (3 joins now, was 2): `contribution_amount` "3500 representing $35.00" (invented ÷100,
  wrong); amounts still "dollar". The paisa-era "in cents" was right only because the data really was paisa.
  `export_columns.py` added; auto-columns.txt regenerated.

### R2 — Databricks re-run, new runner (19:28–19:44): every record `uc: connected`
| Arm | ne | en | avg steps |
|---|---|---|---|
| uc-derived | 3/8 | 3/8 | 20.6 / 20.6 |
| uc-curated (11 pages) | 5/8 | 6/8 | 10.6 / 11.2 |
| (baseline, for steps) | 3/8 | 2/8 | 6.6 / 6.8 |

- uc-curated misses: q1 + q5 in both languages = test members. **No search for "test" in any run** (searches logged:
  e.g. "approved claim amount", "fiscal year", "claim"; ne "स्वीकृत दाबी रकम"). ne q2: 0 searches, assumed late = 30 days → 113.
- Danda (H3b) cost no point here: ne q6 correct.
- uc-derived en q6 abstained ("I won't guess the eligibility rule… Please confirm").
- Variance note: the unverified first run had uc-curated ne 6/8 (q2 right). One run per question.

## P — Permissions, authorization on (2026-12-18)
Separate auth server; analyst can read families, members, memberships, encounters, not claims. MCP search results:
| | admin | analyst |
|---|---|---|
| wiki snippet linked to claims ("escalation") | found | hidden |
| same text, no table link | found | **found** |
| snippet linked to members | found | found |
| DRAFT page ("dispute") | found [DRAFT] | none |
| R7 page (linked to claims), get_asset_info | page + claims link | page, asset_links [] |
All as the guide documents. Lesson: an unlinked snippet carries a restricted rule to everyone.

### Why uc-curated q1 = 9,761,919 (2026-12-18)
Tool log (ne and en): searches "approved claim amount", "fiscal year", "approved", "claim" (+ ne "स्वीकृत दाबी रकम");
get_asset_info only on pages; SQL only on claims + encounters. Never searched "test", never touched `members`.
Checked: `ontology_get_asset_info` on table hi.hospital.members returns full_name, table_type, comment, columns, tags,
domains, **no linked pages**. So a RELATED_ASSETS link from the test page to members is not visible from the table side.
