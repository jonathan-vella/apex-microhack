---
title: "C3: CoE Authoring (Steps 1–3)"
description: Use APEX's gated delivery workflow (Steps 1 to 3) to design, deterministically price, and diagram a reusable v2 CoE capability extension.
sidebar:
  order: 3
  badge:
    text: 50 min
    variant: note
prev:
  link: ../challenge-2-waf-assessment/
  label: "C2: WAF Assessment"
next:
  link: ../challenge-4-coe-consumer-preview/
  label: "C4: CoE Consumer Preview"
---

:::note[Challenge Info]
⏱️ **50 min** · 🏆 **20 pts** (+5 bonus) · 🤖 `APEX` (`requirements`, `architect`, `cost-estimate-subagent`, `design`, `rubber-duck`) · 📄 `01-requirements.md`, `02-architecture-assessment.md`, `02-cost-estimate.json`, `03-des-diagram.{py,png,svg}`, `03-des-adr-0001-*.md`
:::

## Objective

- **Do now:** Act as the Platform CoE and author a reviewed, deterministically priced v2 capability extension through APEX Steps 1–3.
- **Input:** Nordic Fresh Foods v2 extension brief (below) and [Workshop Prep](../../getting-started/workshop-prep/).
- **Output:** Approved Requirements, approved Architecture + `COMPLETE` deterministic `apex_cost` JSON, validated 4K AAC diagram, ADR, and `rubber-duck` review receipts under `agent-output/freshconnect-v2/`.
- **Required to move on:** Blocking `rubber-duck` findings resolved across Requirements, Architecture, and Cost Feasibility; explicit team stage approvals; **stop cleanly after Step 3**.
- **Decisions now:** Scope boundaries, SKU selection within budget, single-region multi-AZ vs. active-passive DR trade-offs, and currency/usage assumptions.
- **Next:** C4 switches hats to a **CoE Consumer** team adapting a pre-cooked CoE archetype into a consumer repository.

## The Business Challenge

To accelerate time to market across EMEA engagements (serving clients in London, Frankfurt, Madrid, Warsaw, and Dubai), **Acme's Platform CoE** is authoring a reusable **v2 Practice Offering** instead of repeating custom architecture, pricing, and diagram work for every new client. Choose **one** scoped offering:

- **Default Track — EMEA Multi-Region Active-Passive DR Add-on:** Extend Acme's core web/data blueprint for cross-region EU resilience (`swedencentral` primary, `germanywestcentral` secondary, RTO `<= 1 hour`, RPO `<= 15 minutes`, total budget ceiling `~€700/month`, GDPR EU residency).
- **Bonus Track (+5 pts) — AI Order-Triage Gateway Offering:** Add an enterprise AI order-triage capability using `apex-azure-aigateway` / `apex-microsoft-foundry` patterns (`swedencentral`, managed identity, token/rate governance, GDPR EU data boundary, budget ceiling `~€700/month`).

## Your Tasks

1. **Step 1: Requirements (~15 min).** Select `APEX` and run `/apex-start` for project `freshconnect-v2` (Bicep track, `swedencentral`). Capture functional scope, NFRs, GDPR residency, and budget into `01-requirements.md` and `sku-manifest.{json,md}`. Resolve blocking `rubber-duck` findings and explicitly approve Step 1.
2. **Step 2: Architecture & Deterministic Cost (~20 min).** Let `APEX` dispatch `architect` and `cost-estimate-subagent` (2-call `apex_cost` engine against the Azure Retail Prices API). Verify `02-architecture-assessment.md`, a current registered `COMPLETE` cost estimate (`02-cost-estimate.json` or registered versioned equivalent), and `03-des-cost-estimate.md`. Document USD-to-EUR conversion and usage assumptions explicitly. Resolve both separate `rubber-duck` reviews (architecture + cost feasibility) and approve Step 2.
3. **Step 3: 4K Diagram & ADR (~15 min).** Ask `APEX` to dispatch `design` to generate a zero-pip 4K Azure Architecture Center diagram (`03-des-diagram.{py,png,svg}` via `dlib.py`) and an Architecture Decision Record (`03-des-adr-0001-*.md`) covering context, decision, consequences, and rejected alternatives.
4. **Stop after Step 3.** Do not run Governance, IaC Planning, CodeGen, or Deploy on `freshconnect-v2`—this package represents an approved CoE design ready for backlog implementation.

## Key Decisions

- Which services genuinely require redundancy or specialized SKUs vs. simpler managed tiers?
- How do USD retail meters translate against the `€700/month` ceiling under peak 3x seasonal volume?
- Which rejected alternatives belong in the ADR so future consumer teams do not revisit settled trade-offs?

## Deliverables

- `agent-output/freshconnect-v2/01-requirements.md` + `sku-manifest.{json,md}` + `challenge-findings-requirements.json`
- `agent-output/freshconnect-v2/02-architecture-assessment.md`
- Current registered `COMPLETE` `apex_cost` JSON (`02-cost-estimate.json` or versioned equivalent) + `03-des-cost-estimate.md`
- Separate recorded architecture and cost-feasibility `rubber-duck` findings with blocking items resolved
- `agent-output/freshconnect-v2/03-des-diagram.{py,png,svg}` (4K AAC diagram)
- `agent-output/freshconnect-v2/03-des-adr-0001-*.md`

## Success Criteria

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Gated discipline | Steps 1 and 2 pass independent `rubber-duck` reviews before approval | Current review receipts + zero unresolved blocking findings |
| Deterministic pricing | Cost estimate uses `apex_cost` with explicit currency and usage math | Registered `COMPLETE` cost JSON + `03-des-cost-estimate.md` |
| Architecture communication | 4K AAC diagram and ADR tell the same trade-off story | `03-des-diagram.{png,svg}` + `03-des-adr-0001-*.md` |
| Scope control | Team stops cleanly after Step 3 without over-cooking IaC | Approved Step 3 package |

## Watch Out

- Do not compare raw USD retail output directly to the EUR ceiling without documenting the conversion rate.
- Do not merge the architecture and cost-feasibility reviews into a single generic sign-off.
- Do not start Step 4 IaC planning or Step 5 CodeGen here—C4 shows how consumer teams reuse pre-cooked CoE IaC instead of rebuilding from scratch.

## Artifact Handoff

| Item | Value |
| --- | --- |
| **Input from** | Nordic Fresh Foods v2 brief |
| **Your output** | Approved CoE design package under `agent-output/freshconnect-v2/` |
| **Next challenge uses** | Carried to C7 Executive Showcase; C4 imports the pinned CoE Master Archetype |
