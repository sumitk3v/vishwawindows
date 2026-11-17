# Lessons — patterns to internalise after corrections

Per `CLAUDE.md` rule "Self-Improvement Loop": after **any** correction from the user, capture the pattern here as a rule for future sessions. Review the relevant entries at session start when the topic is in scope. Iterate ruthlessly until the mistake rate drops.

Format per entry:

```
## YYYY-MM-DD — <short pattern title>
**Mistake:** what I did wrong.
**Correction:** what the user said / the right approach.
**Rule:** the durable rule I will follow going forward.
**Trigger:** when this rule applies (so I retrieve it at the right moment).
```

---

## 2026-04-26 — Don't treat industry-default backend mappings as fact

**Mistake:** Architected the entire toolkit around the assumption "ChatGPT uses Bing" — sourced from the OpenAI–Microsoft partnership announcement (2023) and repeated in most GEO literature. Built a Bing scraper, made it the primary engine, fanned out 19+ queries per audit through it, and produced a Slidor audit headline of "0/19, invisible for ChatGPT" that contradicted the user's manual experience. The real reason for the contradiction wasn't personalization (my hypothesis) — it was that **ChatGPT no longer uses Bing**. OpenAI signed a Google search deal in 2025 and migrated SearchGPT's retrieval. The user verified empirically: 80–90% SERP similarity Google vs ~30% Bing.

**Correction:** Migrate the toolkit. Replace Bing with Google as the primary ChatGPT proxy. Direct Google scraping is impossible from a free no-setup tool (consent gate + JS-required shell), so use **Startpage** as a Google proxy — it returns Google's results without consent gate or captcha for moderate volumes. Drop Bing + DDG from the default engine mix. New mapping: `google` covers ChatGPT/Gemini/½ Perplexity; `brave` covers Claude/Le Chat/½ Perplexity.

**Rule:** **Industry-default mappings expire.** Before betting architecture on "X uses Y", run a 30-min empirical sanity check: pick 5 queries, ask the LLM with web search, capture its citations, compare to the alleged backend's top 10. If similarity < 60%, the mapping is wrong or has shifted. Re-run this check at least every 6 months for any LLM the toolkit measures, because partnership deals change quickly. Document the validation date in `docs/LLM_RETRIEVAL_ARCHITECTURE.md` as part of the per-LLM map.

**Trigger:** Any time we onboard a new LLM into the measurement scope. Any time a finding contradicts the user's manual experience to a degree that suggests a methodology bug, not a personalization gap. Whenever an industry source repeats a partnership claim — verify it still holds, don't assume.

---

## 2026-04-26 — A scraper that succeeds is not the same as a scraper that's correct

**Mistake:** Bing scraper returned 200 OK with parsed `<li class="b_algo">` cards, so I trusted its output and built audit headlines on it ("Slidor 0/19 on Bing — invisible for ChatGPT"). The user manually checked Bing and saw Slidor in top 6 — invalidating the headline. Investigation revealed three independent bugs: (a) **mobile UA** was forced because desktop Chrome triggered the JS-stub, but mobile Bing returns a different (less authoritative) ranking than desktop; (b) the `mkt=<locale>` parameter was missing — `setlang+cc` alone produced a generic-francophone SERP that misranked queries (returned real-estate brands for "agence powerpoint"); (c) we collected only 10 results but the report claimed "absent from top 100".

**Correction:** Switch to **desktop Firefox UA** (returns full real SERP without JS-stub), add `mkt=fr-FR`, seed session cookies via the homepage first. Cap and **report** the actual top-N collected — never claim depth we didn't measure. Also: detect host-grouping (≥80% of slots from one domain) and flag as a navigational SERP, because that interpretation is different from "you're outranked".

**Rule:** When integrating any SERP scraper, always validate the output against a **manual browser check** for at least one query, comparing both results and visible features. Do not assume that "200 + parsed results" means "correct ranking signal". For Bing specifically:
- Use **desktop Firefox UA** (not Chrome → JS-stub; not mobile → different ranking).
- Always pass `mkt=<locale>` (this is THE geo lever; `setlang+cc` is insufficient).
- Seed cookies via a homepage GET before searching.
- Report the actual `top_n_measured` in every response so downstream callers can't lie about depth.
- Detect and surface host-grouping; never report "absent" without context if the SERP is brand-dominated.

**Trigger:** Any time I add or modify a SERP/search backend. Any time an audit makes a "absent from top N" claim. Any time scraper output looks "off" (unexpected domains dominating).

---

## 2026-04-26 — Audit honesty: lead with the decision-grade signal, don't bury it

**Mistake:** The Slidor audit's executive summary led with on-page metrics (BLUF 13%, DefLang 2%, visible-facts 36%) while the most decision-relevant signal — "Slidor invisible on Bing for its own positioning" — was buried in the RRF section. Strengths section listed baseline hygiene ("JSON-LD valid") instead of the actual win ("#1 on Brave for 'top agence powerpoint'") which sat in a downstream table. On-page priorities then dominated the action list even though they wouldn't fix the visibility problem (which needs authority work).

**Correction:** Lead the exec summary with **measured visibility** (per-engine present/answered counts, top wins ≤ rank 5, dominant-SERP blockers, high-failrate warnings). Pull strengths from the RRF table, not just from on-page metrics ≥ target. Surface the disconnect when on-page is fine but RRF gap is large — the priority list should match the diagnosis.

**Rule:** Order findings by their **decision-relevance**, not by which module produced them. RRF visibility (or absence) is the headline when present; on-page is supporting context unless the site has a fundamental hygiene problem (S0 schema invalid, crawler blocks, etc.). Strengths must be backed by measurement, not by absence-of-failure.

**Trigger:** Whenever assembling an exec summary or priority list. Whenever a finding feels like a checklist item rather than a recommendation.

---

## 2026-04-25 — Don't promote unproven GEO signals as critical
**Mistake:** Listed `llms.txt` and explicit AI-bot allowlisting in `robots.txt` as "critical quick wins" in audits, repeating common GEO marketing claims without evidence.
**Correction:** User pointed out (a) `User-agent: *` already permits the named AI bots — explicit listing is largely cosmetic except for differentiated rules; (b) no major LLM has confirmed using `llms.txt` as a ranking signal, and several studies suggest it's not consumed at scale.
**Rule:** Distinguish **proven / verifiable** signals from **emerging / weakly-evidenced** ones in every audit. Anything not directly verifiable (post-fix re-test) or not backed by published research goes into a clearly-labelled "low confidence" bucket — never into the critical findings without that label.
**Trigger:** Whenever generating findings, scoring, or recommendations. Whenever I'm tempted to repeat a GEO industry claim without a primary source.

## 2026-04-25 — Tool is audit-only, not a sales/agency pipeline
**Mistake:** Initial audits included pricing tier recommendations ("STANDARD package €5K/month"), monthly revenue uplift projections, and "ready to deliver to client" framing. Treated the tool as a sales asset.
**Correction:** User clarified the project is a pure audit toolkit, not a vehicle for selling GEO services. The original codebase mixed both because its author was a GEO consultant; the fork strips that.
**Rule:** Never include pricing, MRR, traffic-uplift €/$ projections, or commercial framing in audit output. Findings are framed in `effort × score-gain × confidence`. The skills `geo-prospect` and `geo-proposal` are deleted; do not recreate them. `info.json` schema is minimal (no status/lead/won, no monthly_value, no contacts).
**Trigger:** Any time I'm about to recommend a forfait, project revenue, or frame outputs as "client deliverable". Any time I'm tempted to add CRM-like fields to `info.json`.

## 2026-04-25 — Repo-relative paths over `~/`
**Mistake:** Initial implementation of `site-client/` rooted it at `~/site-client/` (in the user's home directory).
**Correction:** User wanted it inside the project (`<repo>/site-client/`) — visible in his IDE alongside `skills/`, `agents/`, `scripts/`, and gitignored to keep client data local even on a private repo.
**Rule:** Project artefacts (audits, generated assets, indexes) live **inside the repo**, not in `~/`. Use `Path(__file__).resolve().parent.parent / "..."` for the resolver so it works regardless of CWD or symlinks. Provide an env var override (e.g. `SITE_CLIENT_ROOT`) for advanced use. Always confirm with the user before placing artefacts outside the project root.
**Trigger:** Any new feature that needs to write files persistently (audits, caches, generated content). Designing path conventions.

## 2026-04-25 — Audit output language defaults to the audited site's language, never to mine
**Mistake:** Generated the Slidor v2 audit + the RRF companion report in English without checking. The audited site is French, the user is French, and the eventual readers (site owner / stakeholders) are French. English output is friction.
**Correction:** User pointed out the audit reports must be in French for slidor.fr, and asked the broader question — how does this scale when the project is open-sourced and used by non-French audiences?
**Rule:** **Audit output language follows the audited site's locale by default**, detected via the same cascade as the SERP layer (HTML `lang` → `Content-Language` header → TLD → fallback `"en"`). The user can always override with a `--output-lang <iso2>` CLI flag. Fallback if no locale detected: English.

  **Rationale**: most of the time, if you audit a FR site, you'll share findings with a FR-speaking stakeholder. If a German user audits an FR site for a French client, they want FR output to share (and an override flag for personal reading). Defaulting to the audited site's language is the most useful behaviour.

  Implementation:
  - Skill files (audit synthesis written by Claude): add a "Output language" section at the top of every skill that produces user-facing prose, referencing this rule. Claude handles translation fluently.
  - Python rendering (e.g. `scripts/rrf.py`): parameterise label strings via a small i18n dict (FR + EN as the prepared baseline). Other locales fall back to EN with a note.
**Trigger:** Any skill or script that produces user-facing prose or rendered Markdown. Any new output-producing module in future phases.

---

## 2026-04-25 — Run empirical Test #1 BEFORE betting architecture on a single source's claim
**Mistake:** Read Source #01 (Rankit / Brave-GRAIL article) and proposed a Phase 1 architecture **centred on capturing Ask Brave's public NDJSON stream**. The architecture was beautiful: 22 GRAIL signals, 5 LLMs covered, no scraping needed, no API key. Almost too good — and it was.
**Correction:** Ran an empirical test before coding. Findings:
  - `https://search.brave.com/ask?q=...&source=web` returns a Svelte SPA shell, not direct NDJSON.
  - The page bootstrap explicitly tags `paid: false` and references `premiumCookieName: "__Secure-sku#brave-search-premium"` + a checkout URL `https://account.brave.com/?intent=checkout&product=search`.
  - **Ask Brave is gated behind a Brave Premium paywall** for at least part of its functionality.
  - Even without the paywall, the NDJSON stream is invoked from client-side JavaScript — capturing it requires a headless browser, not a simple HTTP fetch.
  - The article (Source #01) was either out of date or over-claimed when it described the stream as "publicly accessible, no API needed".
**Rule:** **Never bet a phase architecture on a single article's technical claim without an empirical test first.** Especially if the article carries a promotional element (Source #01 also launches the author's own tool). When the cited mechanism is "free / public / observable", verify it with the cheapest possible probe (curl + grep) before designing around it. If the test fails, re-plan immediately rather than rationalising a workaround.
**Trigger:** Whenever a methodology claim hinges on an external system being observable for free / without setup. Whenever I'm tempted to design Phase N around a single source. Whenever an article with a tool launch makes a too-good-to-be-true technical claim.

---

## 2026-04-25 — Critical thinking on every source: does it generalise to real-world / broader contexts?
**Mistake:** When given a detailed case study (Indiana Aflalo's GEO contest white paper), I extracted patterns ("entity stack with proprietary codes", "publish a HuggingFace dataset of clinical study data") and proposed them as audit modules without challenging whether they generalised. The proprietary-codes pattern only works in the contest because the keyword was a fictitious word with zero pre-existing competition — it's contest-specific cheese, not a universal recommendation.
**Correction:** User pointed out that I need to **challenge every input** with the question "does this apply in a real-world / broader context, or is it specific to the original setting?" before integrating it as methodology.
**Rule:** For every methodology, technique or recommendation extracted from an external source (article, study, case study, white paper), apply a triage **before** writing it into the audit toolkit:
  - **Universal** — applies to any real business (e.g. BLUF format, multi-channel coherence, schema richness, fresh-signal practices). Integrate.
  - **Contest- or context-specific** — only works in the original setting (e.g. inventing fake proprietary codes for a fictitious keyword, publishing fabricated study data). Note in source archive but do **not** turn into an audit module.
  - **Hard-mode / gated** — applies broadly but requires preconditions (e.g. Wikipedia/Wikidata entry needs press coverage first; Reddit channel needs account antiquity). Mention in audit findings only when the prerequisites exist; otherwise flag as "advanced playbook" without false promises.

  Always make the categorisation explicit in the docs/sources note when archiving an article, so future-me doesn't re-extract patterns naively.
**Trigger:** Whenever integrating a new source (article, paper, blog post, case study) into the methodology. Whenever drafting a new audit module from external advice. Whenever tempted to propose "do what X did" without checking that X's setting matches the audited site's setting.

---

*Add new entries at the top. Older entries stay for reference until the pattern is reliably internalised.*
