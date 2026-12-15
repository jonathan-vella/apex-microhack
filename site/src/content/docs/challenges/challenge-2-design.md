---
title: "C2: Design — CoE Reusable Offering"
description: Use APEX Steps 1 to 3 to design, deterministically price, and diagram a reusable Acme EMEA CoE capability offering.
sidebar:
  order: 2
  badge:
    text: 60 min
    variant: note
prev:
  link: ../challenge-1-assess/
  label: "C1: Assess"
next:
  link: ../challenge-3-deliver/
  label: "C3: Deliver"
---

:::note[Challenge Info]
⏱️ **60 min** · 🤖 `APEX` (`requirements`, `architect`, `cost-estimate-subagent`, `design`, `rubber-duck`) · 📄 `01-requirements.md`, `02-architecture-assessment.md`, `02-cost-estimate.json`, `03-des-diagram.{py,png,svg}`, `03-des-adr-0001-*.md`
:::

## Objective

- **Do now:** Act as **Acme's Platform CoE** and author a reviewed, deterministically priced EMEA v2 offering through APEX Steps 1–3.
- **Input:** Acme EMEA v2 offering brief below and [Workshop Prep](../../getting-started/workshop-prep/).
- **Output:** Approved Requirements, approved Architecture + `COMPLETE` deterministic `apex_cost` JSON, validated 4K AAC diagram, ADR, and `rubber-duck` review receipts under `agent-output/acme-emea-v2/`.
- **Ready to move on:** Blocking `rubber-duck` findings resolved across Requirements, Architecture, and Cost Feasibility; explicit pod stage approvals; **stop cleanly after Step 3**.
- **Next:** C3 switches to client delivery—reusing Acme's pre-cooked CoE Master Archetype for **MedFresh**.

## The Business Challenge

To accelerate time to market across EMEA engagements (serving clients in London, Frankfurt, Madrid, Warsaw, and Dubai), **Acme's Platform CoE** is authoring a reusable **EMEA v2 Practice Offering** instead of repeating custom architecture, pricing, and diagram work for every new client:

- **Default Brief — EMEA Multi-Region Active-Passive DR Add-on:** Extend Acme's core web/data blueprint for cross-region EU resilience (`swedencentral` primary, `germanywestcentral` secondary, RTO `<= 1 hour`, RPO `<= 15 minutes`, budget ceiling `~€700/month`, GDPR EU residency).
- **Optional Stretch Brief — AI Order-Triage Gateway Offering:** Design an enterprise AI order-triage offering using `apex-azure-aigateway` / `apex-microsoft-foundry` patterns (`swedencentral`, managed identity, token/rate governance, GDPR EU boundary, budget ceiling `~€700/month`).

## Your Tasks

1. **Step 1: Requirements (~15 min).** Select `APEX` and run `/apex-start` for project `acme-emea-v2` (Bicep track, `swedencentral`). Capture functional scope, NFRs, GDPR residency, and budget into `01-requirements.md` and `sku-manifest.{json,md}`. Resolve blocking `rubber-duck` findings and explicitly approve Step 1.
2. **Step 2: Architecture & Deterministic Cost (~25 min).** Let `APEX` dispatch `architect` and `cost-estimate-subagent` (2-call `apex_cost` engine against the Azure Retail Prices API). Verify `02-architecture-assessment.md`, a current registered `COMPLETE` cost estimate (`02-cost-estimate.json` or registered versioned equivalent), and `03-des-cost-estimate.md`. Document USD-to-EUR conversion and usage assumptions explicitly. Resolve both separate `rubber-duck` reviews (architecture + cost feasibility) and approve Step 2.
3. **Step 3: 4K Diagram & ADR (~20 min).** Ask `APEX` to dispatch `design` to generate a zero-pip 4K Azure Architecture Center diagram (`03-des-diagram.{py,png,svg}` via `dlib.py`) and an Architecture Decision Record (`03-des-adr-0001-*.md`) covering context, decision, consequences, and rejected alternatives.
4. **Stop after Step 3.** Do not run Governance, IaC Planning, CodeGen, or Deploy on `acme-emea-v2`—this package represents an approved CoE design ready for backlog implementation.

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Gated discipline | Steps 1 and 2 pass independent `rubber-duck` reviews before approval | Current review receipts + zero unresolved blocking findings |
| Deterministic pricing | Cost estimate uses `apex_cost` with explicit currency and usage math | Registered `COMPLETE` cost JSON + `03-des-cost-estimate.md` |
| Architecture communication | 4K AAC diagram and ADR tell the same trade-off story | `03-des-diagram.{png,svg}` + `03-des-adr-0001-*.md` |
| Scope control | Pod stops cleanly after Step 3 without over-cooking IaC | Approved Step 3 package |

## Watch Out

- Do not compare raw USD retail output directly to the EUR ceiling without documenting the conversion rate.
- Do not merge the architecture and cost-feasibility reviews into a single generic sign-off.
- Do not start Step 4 IaC planning or Step 5 CodeGen here—C3 demonstrates how delivery pods reuse pre-cooked CoE IaC instead of rebuilding from scratch.
