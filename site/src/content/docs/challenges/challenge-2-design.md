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
⏱️ **60 min** · 🤖 `APEX` (`requirements`, `architect`, `cost-estimate-subagent`, `design`, `rubber-duck`) · 📄 `agent-output/acme-emea-v2/` (`01-requirements.md`, `02-architecture-assessment.md`, `02-cost-estimate.json`, `03-des-diagram.{py,png,svg}`, `03-des-adr-0001-*.md`)
:::

## Objective

- **Do now:** Act as **Acme's Platform CoE** and author a reviewed, deterministically priced EMEA v2 offering through APEX Steps 1–3.
- **Input:** Acme EMEA baseline blueprint & v2 offering brief below.
- **Output:** Approved Requirements, approved Architecture + `COMPLETE` deterministic `apex_cost` JSON, validated 4K AAC diagram, ADR, and `rubber-duck` review receipts under `agent-output/acme-emea-v2/`.
- **Ready to move on:** Blocking `rubber-duck` findings resolved across Requirements, Architecture, and Cost Feasibility; explicit human stage approvals; **stop cleanly after Step 3**.
- **Next:** C3 switches to client delivery—reusing Acme's pre-cooked CoE Master Archetype for **MedFresh**.

## The Business Challenge

To accelerate time to market across EMEA engagements (serving clients in London, Frankfurt, Madrid, Warsaw, and Dubai), **Acme's Platform CoE** is authoring a reusable **EMEA v2 Practice Offering** instead of repeating custom architecture, pricing, and diagram work for every new client:

- **Default Brief — EMEA Multi-Region Active-Passive DR Add-on:** Extend Acme's baseline web/data blueprint for cross-region EU resilience (`swedencentral` primary, `germanywestcentral` secondary, RTO `<= 1 hour`, RPO `<= 15 minutes`, **total two-region monthly ceiling `~€700/month`**, GDPR EU residency).
- **Optional Stretch Brief — AI Order-Triage Gateway Offering:** Design an enterprise AI order-triage offering using `apex-azure-aigateway` / `apex-microsoft-foundry` patterns (`swedencentral`, managed identity, token/rate governance, GDPR EU boundary, **total monthly ceiling `~€700/month`**).

:::note[Baseline Blueprint & Sizing Assumptions (Default Brief)]
Start from this single-region baseline (~500 peak concurrent users, 3× seasonal spikes) so you do not lose time inventing quantities:

- **Compute:** Linux App Service Plan `P0v3` (2 instances in `swedencentral`; evaluate warm standby vs. scale-on-failover in `germanywestcentral`)
- **Database:** Azure SQL Database Standard `S2` (50 GB) or Serverless GP with geo-replication / auto-failover group
- **Storage & Secrets:** Storage Account (`200 GB`, evaluate `RAGZRS` vs. `GRS`) + Key Vault Standard (RBAC)
- **Routing & Telemetry:** Global HTTP failover routing (Azure Front Door Standard with App Service public endpoint restricted to `AzureFrontDoor.Backend` + `X-Azure-FDID` under an Online landing-zone posture / explicit policy exception, or Traffic Manager) + Log Analytics / Workspace-based Application Insights (`~15 GB/month`)
- **Budget rule:** `~€700/month` is the **total** monthly infrastructure ceiling across both regions. If deterministic retail pricing exceeds `€700/month`, right-size standby SKUs or document the exact budget gap and trade-off honestly rather than fudging quantities.

:::

## Your Tasks

1. **Step 1: Requirements (~15 min).** Select `APEX` and run `/apex-start` for project `acme-emea-v2` (Bicep track, `swedencentral`). Capture functional scope, NFRs, GDPR residency, and budget into `01-requirements.md` and `sku-manifest.{json,md}`. Resolve blocking `rubber-duck` findings and explicitly approve Step 1:

   ```text
   /apex-start
   Project: acme-emea-v2 (Acme EMEA Platform CoE v2 DR offering).
   Target environment: prod. Storage replication: GRS. Purchasing commitment: On-demand only.
   Posture: Online landing zone (explicit exception allowing App Service public endpoint restricted to AzureFrontDoor.Backend + X-Azure-FDID for Front Door Standard; no Application Gateway).
   Baseline: Linux App Service P0v3 x2, Azure SQL S2 (50 GB), Storage (200 GB), Key Vault Standard, App Insights + Log Analytics (15 GB/mo).
   Primary region: swedencentral; secondary region: germanywestcentral.
   Targets: RTO <= 1 hour, RPO <= 15 minutes, GDPR EU residency, total two-region budget ceiling ~€700/month.
   IaC tool: bicep. Stop after Step 3 (Design). Do not run Governance, CodeGen, or Deploy.
   ```

2. **Step 2: Architecture & Deterministic Cost (~25 min).** Let `APEX` dispatch `architect` and `cost-estimate-subagent` (2-call `apex_cost` engine against the Azure Retail Prices API). Verify `02-architecture-assessment.md`, a current registered `COMPLETE` cost estimate (`02-cost-estimate.json` or registered versioned equivalent), and `03-des-cost-estimate.md`. Document USD-to-EUR conversion and usage assumptions explicitly. Resolve both separate `rubber-duck` reviews (architecture + cost feasibility) and approve Step 2.

3. **Step 3: 4K Diagram & ADR (~20 min).** Ask `APEX` to dispatch `design` to generate a zero-pip 4K Azure Architecture Center diagram (`03-des-diagram.{py,png,svg}` via `dlib.py`) and an Architecture Decision Record (`03-des-adr-0001-*.md`) covering context, decision, consequences, and rejected alternatives:

   ```text
   /apex-resume acme-emea-v2
   Proceed with Step 3 (Design) using the approved architecture and cost estimate.
   Generate the 4K AAC diagram (03-des-diagram.{py,png,svg}) and ADR (03-des-adr-0001-*.md).
   Stop cleanly after Step 3.
   ```

4. **Stop after Step 3.** Do not run Governance, IaC Planning, CodeGen, or Deploy on `acme-emea-v2`—this package represents an approved CoE design ready for backlog implementation.
   - *45-minute timebox checkpoint:* If Step 2 review revisions run past minute 45, record any remaining non-critical trade-off as an explicit assumption in the ADR rather than skipping `rubber-duck` gates, and move to Step 3 so your 4K diagram is ready before lunch.

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Gated discipline | Steps 1 and 2 pass independent `rubber-duck` reviews before approval | Current review receipts + zero unresolved blocking findings |
| Deterministic pricing | Cost estimate uses `apex_cost` with explicit currency and usage math against the `~€700/mo` total ceiling | Registered `COMPLETE` cost JSON + `03-des-cost-estimate.md` |
| Architecture communication | 4K AAC diagram and ADR tell the same trade-off story | `03-des-diagram.{png,svg}` + `03-des-adr-0001-*.md` |
| Scope control | Stops cleanly after Step 3 without over-cooking IaC | Approved Step 3 package |

## Watch Out

- Do not compare raw USD retail output directly to the EUR ceiling without documenting the conversion rate.
- Do not merge the architecture and cost-feasibility reviews into a single generic sign-off.
- Do not start Step 4 IaC planning or Step 5 CodeGen here—C3 demonstrates how delivery consultants reuse pre-cooked CoE IaC instead of rebuilding from scratch.
