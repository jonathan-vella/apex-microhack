---
title: "C1: Assess — Standalone WAF Discovery"
description: Run a standalone five-pillar Azure Well-Architected Framework assessment on FjordDirect's legacy Bicep workload using /apex-waf-assess.
sidebar:
  order: 1
  badge:
    text: 60 min
    variant: note
prev:
  link: ../
  label: Challenges Overview
next:
  link: ../challenge-2-design/
  label: "C2: Design"
---

:::note[Challenge Info]
⏱️ **60 min** · 🤖 `APEX` (`/apex-waf-assess`) · 📄 `02-architecture-assessment.md`, `_meta/waf-scores.json`, AAC 4K diagram, `03-cost-management-report.md`, `04-assessment-action-register.xlsx`
:::

## Objective

- **Do now:** Assess **FjordDirect's** legacy Bicep workload without deploying anything to Azure.
- **Input:** `starter-kit/fjorddirect-legacy/main.bicep` copied into your onboarded pod repository.
- **Output:** Accepted assessment bundle under `agent-output/fjorddirect-assess/` with 5-pillar WAF scores, quick wins, AAC-style 4K diagram, retail cost charts, prioritized `.xlsx` Action Register, and `rubber-duck` review acceptance.
- **Ready to move on:** Explicit read-only scope authorization (`source: iac`, `action_register: true`, `visual_charts: true`), blocking `rubber-duck` findings resolved, top 3 Week-1 quick wins selected, and final bundle accepted.
- **Next:** C2 shifts to authoring Acme's reusable EMEA CoE offering through APEX Steps 1–3.

## The Business Challenge

**FjordDirect** (Stockholm, Sweden) engaged **Acme Cloud Practice** for pre-modernization discovery on an undocumented Azure cold-chain logistics workload defined in a single legacy Bicep file. Instead of spending days writing manual findings and redrawing diagrams, your advisory pod uses `/apex-waf-assess` to produce a five-pillar WAF posture review, AAC architecture diagram, retail cost-driver charts, and a prioritized Excel action register in under an hour.

## Your Tasks

1. **Copy the seeded legacy workload (~5 min).** Copy `starter-kit/fjorddirect-legacy/` from `apex-microhack` into your pod repository (for example `imported/fjorddirect-legacy/`).
2. **Launch `/apex-waf-assess` with explicit IaC-only scope (~10 min).** Select `APEX` and invoke `/apex-waf-assess` for project `fjorddirect-assess`:
   - `workflow_mode`: `assessment`
   - `source`: `iac` (pointing to `imported/fjorddirect-legacy/main.bicep`)
   - `scenario`: `evidence_only` or `requirements_led`
   - **Explicitly request `action_register: true` and `visual_charts: true`** (the Action Register defaults to `false` for IaC-only runs unless requested).
3. **Inspect deterministic outputs (~20 min).** Verify the generated bundle under `agent-output/fjorddirect-assess/`:
   - `02-architecture-assessment.md` and deterministic `_meta/waf-scores.json`
   - Five-pillar quick wins surfaced in the assessment and Action Register
   - Existing-state Azure Architecture Center (AAC) diagram validated by `validate-assessment-diagram.py`
   - `03-cost-management-report.md` and visual charts (`assets/02-waf-posture.png`, `assets/03-cost-drivers.png`), with every figure explicitly labeled as a **retail estimate or evidence gap** (never observed Azure spend)
   - `04-assessment-action-register.md` and `assets/04-assessment-action-register.xlsx`
4. **Review `rubber-duck` findings and accept the bundle (~20 min).** Resolve blocking findings, select your **top 3 Week-1 quick wins** (for example disabling Storage public blob access + enforcing TLS 1.2, moving SQL to Entra-only auth, switching Key Vault to RBAC), and record final bundle acceptance.
5. **Optional stretch (~5 min).** Export the Microsoft WAF/WARP CSV via `export-waf-review-csv.mjs` into `assets/04-microsoft-waf-review-export.csv` without fabricating answers for unknowns.

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Scope & honesty | IaC intent is separated from live verification; missing data is marked unknown | Assessment scope receipt + explicit evidence gaps |
| Five-pillar coverage | All five WAF pillars and quick wins are scored deterministically | `_meta/waf-scores.json` + `02-architecture-assessment.md` |
| Visual clarity | AAC diagram and posture/cost charts render cleanly | Validated diagram + PNG/SVG charts |
| Actionability | Prioritized Excel action register identifies top 3 Week-1 quick wins | `04-assessment-action-register.xlsx` + accepted bundle |

## Watch Out

- Do not forget `action_register: true` in your IaC-only scope request—otherwise the `.xlsx` register is skipped by default.
- Never report IaC retail estimates as observed Azure billed spend; missing cost evidence is unknown, not `$0.00`.
- Standalone assessment is **terminal**—do not advance `fjorddirect-assess` into Governance, IaC planning, CodeGen, or deployment.
