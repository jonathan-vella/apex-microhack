# Scoring Rubric

> [!IMPORTANT]
> This file is the **single source of truth** for all scoring values.
> Challenge files, facilitator tooling, and all other docs MUST derive their
> point values and grading rules from this rubric. If another file conflicts
> with this rubric, this file wins.

> **105-point base + 20 bonus = 125 max** | Preview-only (zero live Azure deployments) | Scored manually by facilitators

## Scoring Overview

| # | Challenge | Base Points | Review Method |
| --- | --- | ---: | --- |
| C1 | Repo Onboarding & CoE Blueprint | 10 | Manual: inspect `.apex/defaults.json`, `lefthook.yml`, `.gitignore`, `coe-onboarding-notes.md` |
| C2 | Standalone WAF Assessment | 20 | Manual: inspect `agent-output/fjorddirect-assess/` bundle & `rubber-duck` acceptance |
| C3 | CoE Authoring (Steps 1–3) | 20 | Manual: inspect `agent-output/freshconnect-v2/` artifacts, `apex_cost` JSON, 4K diagram, ADR |
| C4 | CoE Consumer Adapt & Preview | 25 | Manual: verify untouched `university/`, `tmp/` delta, `freshconnect-consumer/`, `06-preview-summary.md` |
| C5 | RFI/RFP Audit & Compliance Response | 15 | Manual: inspect `agent-output/skandiamart-rfp/` audits, bridge, compliance matrix, `verify_pursuit_package.py` PASS |
| C6 | Planned-State As-Built Drafts | 5 | Manual: inspect two `07-*.md` drafts grounded in adapted IaC with explicit planned-state labels |
| C7 | Executive Stakeholder Showcase | 10 | Manual: facilitator scores live (0–10 scale) |
| | **Base Total** | **105** | |
| | **Bonus Points** | **+20** | Manual: verify optional deliverables below |
| | **Max Total** | **125** | |

---

## Detailed Criteria

### C1: Repo Onboarding & CoE Blueprint (10 pts)

| Criterion | Points |
| --- | ---: |
| Green `/apex-health` (incl. `openpyxl`) | 2 |
| `/apex-onboard` modules applied cleanly | 3 |
| `.gitignore` includes `agent-output/**/tmp/` | 2 |
| `agent-output/coe-onboarding-notes.md` separates immutable CoE provenance from consumer files | 3 |

### C2: Standalone WAF Assessment (20 pts)

| Criterion | Points |
| --- | ---: |
| Explicit read-only IaC scope (`action_register: true`, `visual_charts: true`) | 3 |
| 5-pillar WAF report + deterministic `_meta/waf-scores.json` + five-pillar quick wins | 5 |
| Validated AAC existing-state diagram | 4 |
| Cost report + charts labeled as retail estimates/gaps (never observed spend) | 4 |
| Prioritized `.xlsx` Action Register + top 3 Week-1 quick wins + `rubber-duck` acceptance | 4 |

### C3: CoE Authoring — Steps 1–3 (20 pts)

| Criterion | Points |
| --- | ---: |
| Approved `01-requirements.md` + `sku-manifest` + resolved `rubber-duck` findings | 5 |
| Approved `02-architecture-assessment.md` + separate architecture `rubber-duck` review | 5 |
| Registered `COMPLETE` `apex_cost` JSON + `03-des-cost-estimate.md` with USD/EUR & usage math + cost `rubber-duck` review | 5 |
| Validated 4K `dlib.py` AAC diagram + `03-des-adr-0001-*.md` (stops cleanly after Step 3) | 5 |

### C4: CoE Consumer Adapt & Preview (25 pts)

| Criterion | Points |
| --- | ---: |
| Pinned `apex-factory-coe` (`c603ba22`) imported untouched; CoE review hashes intact | 5 |
| Live governance delta check in gitignored `tmp/` catches consumer `Project` tag + Deny policies | 6 |
| Separately named `infra/bicep/freshconnect-consumer/` compiles and lints clean with required tags/security controls | 7 |
| `az deployment sub what-if` exit status + diagnostics captured in `06-preview-summary.md` (max 5/7 if using labeled offline compile-only fallback) and explicitly labeled as new, unreviewed consumer evidence | 7 |

### C5: RFI/RFP Audit & Compliance Response (15 pts)

| Criterion | Points |
| --- | ---: |
| Immutable SHA-256 `_meta/source-manifest.json` (originals untouched) | 3 |
| Deterministic catches via `audit_pursuit_skus_and_rates.py` (3 retiring SKUs + `Bv1` advisory + `DevTestConsumption`) and two-step `xlsx_ast_cache.py --verify` (footer >255 chars + missing `<v>` caches) | 4 |
| `pursuit-changelog-bridge.md` removes `L02` scope bloat and replaces `L07` `$0.00` with `"PARTNER QUOTE REQUIRED"` | 4 |
| `pursuit-compliance-matrix.md` answers `SM-01`–`SM-12` with verified Learn `<title>` citations + epistemic tags and passes `verify_pursuit_package.py` | 4 |

### C6: Planned-State As-Built Drafts (5 pts)

| Criterion | Points |
| --- | ---: |
| `07-operations-runbook.md` grounded in adapted `freshconnect-consumer` Bicep & preview | 2 |
| Second stakeholder `07-*.md` draft (`07-design-document.md` or `07-backup-dr-plan.md`) | 2 |
| Explicit planned-state / unobserved live state disclaimer & post-deploy gap list (never claims Step 6/7 completion) | 1 |

### C7: Executive Stakeholder Showcase (10 pts)

| Criterion | Points |
| --- | ---: |
| Technical & commercial clarity across all 4 workstreams | 3 |
| Evidence discipline & honesty on preview/planned boundaries | 3 |
| Direct, defensible stakeholder Q&A handling | 2 |
| Balanced team participation & active peer questioning | 2 |

---

## Bonus Points (+20 max)

| Enhancement | Points | Verification |
| --- | ---: | --- |
| WAF / WARP CSV Export | +5 | `agent-output/fjorddirect-assess/assets/04-microsoft-waf-review-export.csv` (C2) |
| AI Gateway / Foundry CoE Extension | +5 | AI Order-Triage extension completed through Step 3 in C3 |
| Private Endpoints in Consumer Preview | +5 | Local VNet + Private Endpoint adapted cleanly in `freshconnect-consumer` preview (C4) |
| Clean Rebuilt RFP Workbook | +5 | Rebuilt `.xlsx` passing `xlsx_ast_cache.py --verify` with zero errors (C5) |

---

## Grading Scale

Percentage is calculated from the 105-point base score. Bonus points are additive.

| Percentage | Grade |
| --- | --- |
| ≥90% | 🏆 OUTSTANDING |
| ≥80% | 🥇 EXCELLENT |
| ≥70% | 🥈 GOOD |
| ≥60% | 🥉 SATISFACTORY |
| <60% | 📚 NEEDS IMPROVEMENT |
