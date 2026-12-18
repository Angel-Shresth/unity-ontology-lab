# Claims ledger

Status: ❓ not yet checked · ✅ tested by us (RESULTS.md section) · 📎 quoted from source (link) · ❌ tested and false

Nothing goes into the blog unless it is ✅ or 📎.

## Background facts (sources)

| # | Claim | Source | Status |
|---|---|---|---|
| B1 | Genie Ontology was renamed Unity Ontology (Dec 16, 2026) | databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai | 📎 |
| B2 | Unity Ontology OSS is a prototype on branch `ontology`, coming in UC 1.0 | unitycatalog README (branch ontology) | 📎 |
| B3 | OSS MCP endpoint has 5 tools: ontology_search, get_asset_info, list_domains, create_page, submit_feedback | unitycatalog README; docs.databricks.com/aws/en/agents/mcp-tools/unity-ontology | 📎 |
| B4 | The "91% vs 45%/58%" figure is for Genie with Genie Ontology on a Databricks/Turing benchmark, not the OSS tools | Databricks blog | 📎 |
| B5 | OSS connectors: markdown_folder, csv_glossary (+ rdf); custom ones from template.py; no PDF connector | docs/usage/ontology.md, ai/knowledge/connectors/ | 📎 |
| B6 | NVIDIA auto-ontology: structured data first; "will expand to unstructured data" | NVIDIA/auto-ontology README | 📎 |
| B7 | NVIDIA models: NIM or any OpenAI-compatible endpoint; default nvidia/nemotron-3.5-* | .env.example | 📎 |
| B8 | Snowflake repo: KG_NODE/KG_EDGE + ontology metadata + views + 3 Cortex Analyst models + Cortex Agent + SPCS graph MCP | Snowflake-Labs/ontology-on-snowflake README | 📎 |
| B9 | Ontos = governance app (data products, ODCS contracts, RDF semantic models, MCP incl. search_glossary_terms, SPARQL); syncs domains with UC (`uc_domain_id`) | databrickslabs/ontos README, tools/semantic_models.py, alembic m1_add_uc_domain_id.py | 📎 |
| B10 | Snowflake blog "business-ontology-context" content | blocked (403) | ❓ |
| B11 | Databricks positions Unity Ontology as the context layer behind Genie One: "Unity Ontology powers Genie One and Genie Code, providing the shared business context they use to reason and act." Tagline: "Stop making every agent rediscover how your business works." The managed product adds continuously learned knowledge, certification-based ranking (OntoRank), Unity Search, permissions at retrieval time; the page gives no accuracy figures and does not say the managed product is open source | 📎 https://www.databricks.com/product/unity-ontology (read 2026-12-17) | ✅ |
| B12 | Announced 2026-12-16 ("Introducing Unity Ontology: the open, governed context layer for enterprise AI"). "Ontology Manager, now Generally Available"; no GA/preview label found for Unity Ontology as a whole. Learned knowledge comes "from your existing assets and usage, including metric views, dashboards, and SQL queries". External agents (Claude, ChatGPT, Cursor) via Databricks MCP servers. Draft review: "Review, edit and publish Pages drafted by Genie Code and other agents from a single review queue". "Snippets are gated by Unity Catalog permissions", BUT "Snippets created from external knowledge sources are available to all users in your account, regardless of their access in the source tool". Open sourced in Unity Catalog OSS | 📎 https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai ; https://docs.databricks.com/unity-ontology/ (read 2026-12-17) | ✅ |

## Hypotheses (to test)

| # | Claim | Basis | Test | Status |
|---|---|---|---|---|
| H1 | An ontology raises correct answers vs no context | NVIDIA README "judge by lift" | T1 | ❓ |
| H2 | Pasting the docs into the prompt does about as well on a small rule set | our hypothesis | T1 | ❓ |
| H3 | UC OSS keyword search misses Nepali inflected forms (बिरामीको) and Romanized Nepali | guide: "every keyword must match"; KeywordRanker.java | T3 | ✅ inflection (2026-12-17): `पैसा` → 0 results; `पैसामा`, `भाग` (exact words in the body) → found. Nepali is indexed; only exact word forms match. Romanized ❓ |
| H4 | A UC snippet with no table links is visible to every signed-in user, so PDF-sourced billing rules leak | guide access rules | T5 | ❓ ✅ (2026-12-18, auth on, separate server): an unlinked copy of a billing rule was returned to an analyst with no SELECT on claims; the claims-linked copy was hidden. Wiki snippets, not PDF (PDF connector not tested). `platforms/databricks/auth-test-results.json` |
| H5 | UC pages stay visible when their tables are restricted; only links are hidden | guide | T5 | ✅ (2026-12-18, auth on): R7 page (linked to claims) visible to the analyst, asset_links empty; admin sees the claims link |
| H6 | No UC MCP tool can publish or edit an existing page | guide | T1 setup | ❓ |
| H7 | Official Nepali PDFs don't extract cleanly: Regulation 2075 is Unicode but with wrong-character mapping (पाँच जनासम्मको → पाँचजिासभमको, p.8); HMIS 2070 Nepali headings are Preeti (→ ":jf:Yo Joj:yfkg"); HIB notices are scans with no text | knowledge/pdfs/extracted/*.raw.txt | T2 | ✅ (pypdf, 2026-12-17) |
| H8 | Agents get BS fiscal-year questions wrong without a rule | our hypothesis | T4 | ❓ |
| H9 | UC MCP search returns DRAFT (unpublished, unreviewed) pages to agents | observed in C1 | T1 setup | ✅ (2026-12-17): `paisa` search returned the R10 page with `"state":"DRAFT"`. The state is labelled; nothing filters it. **Scope: authorization OFF** (demo default; guide: "every call is allowed"). With auth on, the guide says drafts are visible only to owner, curators, metastore admins: untested (run with `--auth`, see H4/H5) Auth ON (2026-12-18): a DRAFT page is returned to the admin, not to the analyst (empty result) |
| H3b | A Nepali word followed by the danda `।` is not findable by itself in UC OSS search | KnowledgeTokenizer.java uses JDK BreakIterator | T3 | ✅ (2026-12-17): `छुट` → 0, `छुट।` → R4; JDK 17 BreakIterator returns `[छुट।]` as one token on the same text |
