---
title: "C2: Standalone WAF Assessment"
description: Run a standalone five-pillar Azure Well-Architected Framework assessment on the acquired FjordDirect legacy Bicep workload using /apex-waf-assess.
sidebar:
  order: 2
  badge:
    text: 50 min
    variant: note
prev:
  link: ../challenge-1-onboarding-coe/
  label: "C1: Onboarding & CoE"
next:
  link: ../challenge-3-coe-authoring/
  label: "C3: CoE Authoring"
---

:::note[Challenge Info]
⏱️ **50 min** · 🏆 **20 pts** (+5 bonus) · 🤖 `APEX` (`/apex-waf-assess`) · 📄 `02-architecture-assessment.md`, `_meta/waf-scores.json`, AAC 4K diagram, `03-cost-management-report.md`, `04-assessment-action-register.xlsx`
:::

## Objective

- **Do now:** Assess the acquired FjordDirect legacy Bicep workload without deploying anything to Azure.
- **Input:** `starter-kit/fjorddirect-legacy/main.bicep` copied into your team workspace.
- **Output:** Terminal assessment bundle under `agent-output/fjorddirect-assess/` including 5-pillar WAF report, deterministic scores, five-pillar quick wins, AAC-style 4K diagram, cost report with charts, prioritized `.xlsx` Action Register, and `rubber-duck` review acceptance.
- **Required to move on:** Explicit read-only scope authorization (`source: iac`, `action_register: true`, `visual_charts: true`), resolved `rubber-duck` findings, top 3 Week-1 quick wins selected, and final bundle acceptance.
- **Decisions now:** Which 3 remediation quick wins deliver the highest risk reduction in Week 1, and which gaps require broader platform migration.
- **Next:** C3 shifts to CoE authoring for a new FreshConnect v2 capability.

## The Business Challenge

**FjordDirect** (Stockholm, Sweden) engaged **Acme** for pre-modernization discovery on an undocumented Azure cold-chain logistics workload defined in a single legacy Bicep file. Instead of spending days writing manual findings and redrawing diagrams, your advisory pod uses `/apex-waf-assess` to produce a five-pillar WAF posture review, AAC architecture diagram, retail cost-driver charts, and a prioritized Excel action register in under an hour.

## Your Tasks

1. **Copy the seeded legacy workload (~5 min).** Copy `starter-kit/fjorddirect-legacy/` from `apex-microhack` into your team repository (for example `imported/fjorddirect-legacy/`).
2. **Launch `/apex-waf-assess` with explicit IaC-only scope (~10 min).** Select `APEX` and invoke `/apex-waf-assess` for project `fjorddirect-assess`:
   - `workflow_mode`: `assessment`
   - `source`: `iac` (pointing to `imported/fjorddirect-legacy/main.bicep`)
   - `scenario`: `evidence_only` or `requirements_led`
   - **Explicitly request `action_register: true` and `visual_charts: true`** (the Action Register defaults to `false` for IaC-only runs unless requested).
3. **Inspect deterministic outputs (~15 min).** Verify the generated bundle under `agent-output/fjorddirect-assess/`:
   - `02-architecture-assessment.md` and deterministic `_meta/waf-scores.json`
   - Five-pillar quick wins surfaced in the assessment and Action Register
   - Existing-state Azure Architecture Center (AAC) diagram validated by `validate-assessment-diagram.py`
   - `03-cost-management-report.md` and visual charts (`assets/02-waf-posture.png`, `assets/03-cost-drivers.png`), with every figure explicitly labeled as a **retail estimate or evidence gap** (never observed Azure spend)
   - `04-assessment-action-register.md` and `assets/04-assessment-action-register.xlsx`
4. **Review `rubber-duck` findings and accept the bundle (~15 min).** Resolve blocking findings, select your **top 3 Week-1 quick wins** (for example disabling Storage public blob access + enforcing TLS 1.2, moving SQL to Entra-only auth, switching Key Vault to RBAC), and record final bundle acceptance.
5. **Optional bonus (+5 pts, ~5 min).** Export the Microsoft WAF/WARP CSV via `export-waf-review-csv.mjs` into `assets/04-microsoft-waf-review-export.csv` without fabricating answers for unknowns.

## Key Decisions

- Which planted security defects pose immediate data-exposure risk vs. medium-term reliability debt?
- Where is FjordDirect wasting budget (`S3` SQL Database) while under-investing in availability (`B1` single-instance App Service)?
- What remains **unknown** from static IaC alone (for example runtime utilization, actual billed spend, incident response maturity)?

## Deliverables

- `agent-output/fjorddirect-assess/02-architecture-assessment.md`
- `agent-output/fjorddirect-assess/_meta/waf-scores.json`
- Validated AAC existing-state diagram under `agent-output/fjorddirect-assess/assets/`
- `agent-output/fjorddirect-assess/03-cost-management-report.md` + visual charts
- `agent-output/fjorddirect-assess/04-assessment-action-register.md` + `assets/04-assessment-action-register.xlsx`
- Recorded `rubber-duck` review and final bundle acceptance
- *(Bonus +5)* `agent-output/fjorddirect-assess/assets/04-microsoft-waf-review-export.csv`

## Success Criteria

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Scope & epistemic honesty | IaC intent is separated from live verification; missing data is marked unknown | Assessment scope receipt + explicit evidence gaps |
| Five-pillar coverage | All five WAF pillars and quick wins are scored deterministically | `_meta/waf-scores.json` + `02-architecture-assessment.md` |
| Visual & executive clarity | AAC diagram and posture/cost charts render cleanly | Validated diagram + PNG/SVG charts |
| Actionability | Prioritized Excel action register identifies top 3 Week-1 quick wins | `04-assessment-action-register.xlsx` + accepted bundle |

## Watch Out

- Do not forget `action_register: true` in your IaC-only scope request—otherwise the `.xlsx` register is skipped by default.
- Never report IaC retail estimates as observed Azure billed spend; missing cost evidence is unknown, not `$0.00`.
- Standalone assessment is **terminal**—do not advance `fjorddirect-assess` into Governance, IaC planning, CodeGen, or deployment.

## Artifact Handoff

| Item | Value |
| --- | --- |
| **Input from** | `starter-kit/fjorddirect-legacy/main.bicep` |
| **Your output** | Accepted `agent-output/fjorddirect-assess/` WAF bundle |
| **Next challenge uses** | Top findings inform C7 Executive Showcase; C3 starts a fresh CoE authoring project |
