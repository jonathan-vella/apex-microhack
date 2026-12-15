---
title: "C6: Planned-State As-Built Drafts & Prep"
description: Generate explicitly labeled planned-state operational documentation drafts from your adapted C4 consumer Bicep and preview evidence, then prepare your executive showcase.
sidebar:
  order: 6
  badge:
    text: 30 min
    variant: note
prev:
  link: ../challenge-5-rfi-rfp-pursuit/
  label: "C5: RFI/RFP Pursuit"
next:
  link: ../challenge-7-executive-showcase/
  label: "C7: Executive Showcase"
---

:::note[Challenge Info]
⏱️ **30 min** · 🏆 **5 pts** · 🤖 `APEX` (`as-built` planned-state draft/gap mode) · 📄 `07-operations-runbook.md` + 1 additional `07-*.md` draft + showcase outline
:::

## Objective

- **Do now:** Generate a scoped two-document **planned-state draft/gap package** grounded in your adapted C4 consumer Bicep and `what-if` preview evidence, then assemble your C7 Executive Showcase.
- **Input:** `infra/bicep/freshconnect-consumer/` and `agent-output/freshconnect-consumer/06-preview-summary.md` from C4, plus C2/C3/C5 artifacts.
- **Output:** `agent-output/freshconnect-consumer/07-operations-runbook.md`, one additional stakeholder `07-*.md` draft (such as `07-design-document.md` or `07-backup-dr-plan.md`), and a 4-artifact showcase plan.
- **Required to move on:** Two audience-specific `07-*.md` drafts grounded in the adapted consumer IaC with explicit **planned / unobserved live state** disclaimers—never claiming Step 6 completion or verified deployed resources.
- **Decisions now:** Which second stakeholder document closes the biggest gap before go-live, and which four artifacts anchor your C7 pitch.
- **Next:** C7 defends your team's full platform engineering story to the stakeholder panel.

:::caution[Planned-state draft mode — not Step 7 completion]
Because this workshop performs **zero live Azure deployments**, Step 6 (`deploy`) is not complete. Per APEX's `step_order.py` and `as-built.agent.md`, missing deployment evidence supports an **explicitly requested planned-state draft/gap report**, never a verified full Step 7 as-built suite. If invoking `as-built` through `APEX` recall, record the explicit human out-of-order reason (`preview-only workshop; planned-state draft from adapted consumer IaC`). Never mark Step 6 complete or claim observed endpoints, resource IDs, or billed costs.
:::

## The Business Challenge

Handover documentation is where partner delivery teams routinely lose days of billable effort. **MedFresh Logistics'** operations and security leads want pre-deployment handover drafts for FreshConnect tied directly to your adapted Bicep and `what-if` diagnostics — with honest tracking of every item that can only be verified after a real deployment.

## Your Tasks

1. **Request a scoped two-document planned-state draft from `APEX` (`as-built`) (~15 min).** Prompt `APEX` explicitly for a **planned-state draft/gap scope** (not observed as-built completion) over `infra/bicep/freshconnect-consumer/` and `agent-output/freshconnect-consumer/06-preview-summary.md`:
   - `agent-output/freshconnect-consumer/07-operations-runbook.md` (pre-deploy checks, required tags, managed identity & Key Vault RBAC checks, Log Analytics/App Insights triage steps, escalation triggers).
   - One additional `07-*.md` document for a second audience (`07-design-document.md` or `07-backup-dr-plan.md`).
2. **Verify epistemic honesty (~5 min).** Confirm both files:
   - Reference the actual adapted consumer Bicep resources, SKUs, and `microhack-*` policy controls from C4.
   - Explicitly label all resources as **planned / preview-verified (not live-deployed)** and list post-deploy verification gaps (such as observed `actual_sku` drift checks and live telemetry validation).
3. **Assemble your C7 Executive Showcase (~10 min).** Pick one presenter per workstream and stage four concrete artifacts:
   - **C2:** FjordDirect WAF posture chart + top 3 Week-1 quick wins.
   - **C3:** CoE v2 4K AAC diagram + ADR + `apex_cost` summary.
   - **C4 + C6:** Pinned `apex-factory-coe` governance delta (`Project` tag catch) + consumer `what-if` diagnostics + planned-state operations runbook.
   - **C5:** SkandiaMart RFP planted defects caught + cited compliance matrix.

## Key Decisions

- Which second `07-*.md` document solves the highest-risk stakeholder question (architecture orientation vs. backup/DR readiness)?
- Which verification checks must stay flagged as "pending live deployment"?
- How will you split the 7-minute C7 pitch across all teammates without reading files aloud?

## Deliverables

- `agent-output/freshconnect-consumer/07-operations-runbook.md` (labeled planned-state draft)
- One additional `agent-output/freshconnect-consumer/07-*.md` stakeholder draft (labeled planned-state draft)
- Explicit post-deployment verification gap list (no fabricated live endpoints or observed costs)
- Assigned C7 presenter roles and 4 staged artifacts

## Success Criteria

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| IaC grounding | Runbook and second doc match actual adapted C4 Bicep resources and SKUs | Concrete parameters, tags, and service names from `freshconnect-consumer` |
| Epistemic honesty | Planned/preview state is clearly separated from observed live state | Explicit planned-state banner + post-deploy verification gap section |
| Operational value | First-minute triage checks and escalation thresholds are actionable | Structured commands, KQL templates, and escalation triggers |
| Showcase readiness | Four artifacts are staged with clear speaking ownership | Ready to present at 15:30 |

## Watch Out

- Do not claim Step 6 deployment succeeded or mark Step 7 complete in session state.
- Do not copy generic Azure background prose that ignores your adapted `freshconnect-consumer` template.
- Do not present `what-if` output as observed runtime health or measured SLA compliance.

## Artifact Handoff

| Item | Value |
| --- | --- |
| **Input from** | C4 adapted consumer Bicep + `06-preview-summary.md` (plus C2, C3, C5 outputs) |
| **Your output** | Two planned-state `07-*.md` drafts + staged showcase deck/artifacts |
| **Next challenge uses** | C7 Executive Stakeholder Showcase |
