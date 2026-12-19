# Facilitator Guide

> **For MicroHack coaches and facilitators only.**

## Event Overview

| Aspect | Details |
| --- | --- |
| Duration | 1 day (09:00–17:00) · **330 min** across 5 blocks (Assess → Design → Deliver → Win → Showcase) |
| Participant Model | **Individual students** (each in their own clean private repo `acme-workshop` + sibling `apex-microhack` clone; no teams) |
| Subscription Rule | **One dedicated non-production / sandbox Azure subscription per student** (shared subscriptions out of scope; offline static fallback available in C3) |
| Format | Microsoft Partner-centric (EMEA multi-client day), preview-only (**zero live Azure deployments**), Bicep-only, **no scoring**, two mandatory official prerequisites + four APEX `v1.9.0` Agent Plugins 1.1.0 packages |
| CoE Master Repo | `jonathan-vella/apex-factory-coe` pinned at commit `c603ba22ad674485b7279a1d369386d1f056ea38` |
| North-Star Outcome | Attendees leave convinced GitHub Copilot + APEX dramatically improves time to market, delivery speed, quality, and repeatability while cutting manual time on docs, diagrams, pricing, and RFP/RFI audits |

---

## Pre-Event Readiness Checklist (T-1 to T-2 Days)

- [ ] **Plugins & runtime verified**: `microsoft-docs@awesome-copilot`, `azure@awesome-copilot`, `apex@apex-plugins`, `apex-diagrams@apex-plugins`, `apex-rfi-rfp@apex-plugins`, and `apex-ops@apex-plugins` at current `v1.9.0`; Copilot CLI `>=1.0.128`, Node 26 LTS, Python 3.15 + SQLite FTS5 + `openpyxl`, PowerShell 7+ (`pwsh`), Azure CLI (`az`), and Bicep CLI (`bicep`) pass `/apex-health`.
- [ ] **Dev Container smoke-tested**: `.devcontainer/` builds cleanly and `python3 -c "import openpyxl, sqlite3"` plus `pwsh --version` succeed.
- [ ] **Starter assets verified**: `npm test` passes (invariants, internal links, CoE importer, governance scripts, starter Bicep build/lint/params, two-step Excel AST & SKU/bundle/verify pursuit audits).
- [ ] **Dedicated per-student sandbox subscriptions & policies ready**: Confirm shared subscriptions are not used. From `apex-microhack/scripts` (outside student workspaces), ensure `Setup-GovernancePolicies.ps1` has been run at least 30 minutes before C3 on each student's dedicated sandbox subscription (by the facilitator for organizer-vended subscriptions, or by the student for BYO subscriptions) and `Get-GovernanceStatus.ps1 -MicrohackOnly` lists all 8 `Assigned` policies.
- [ ] **RBAC verified**: Confirm students running live C3 checks have Policy Reader + `Contributor` (`Microsoft.Resources/deployments/*`), OR coach C3's offline static + compile-only fallback.

---

## Block-by-Block Coaching Notes

### Kickoff Onboarding (09:00–09:45 · 45 min)

- Demo the CoE Master → Consumer pattern and highlight the north-star value outcomes.
- Confirm every student has both `apex-microhack` and their private `acme-workshop` cloned side by side, completes `#kickoff-onboarding` (`/apex-health`, `/apex-onboard --dry-run` + apply, `agent-output/**/tmp/` in `.gitignore`, manual-effort baseline note), and does **not** run `/apex-start` yet or run the Entra OIDC bootstrap script.

### C1: Assess — FjordDirect WAF Discovery (09:45–10:45 · 60 min)

- Remind students to explicitly pass **`action_register: true`** and **`visual_charts: true`** for IaC-only mode.
- Confirm cost outputs are labeled as **retail estimates / evidence gaps**, never observed spend, and resolve review findings in the bundle without editing the legacy Bicep input.

### C2: Design — Acme EMEA CoE Offering (10:45–11:45 · 60 min)

- Keep pace: Step 1 (~15 min), Step 2 (~25 min), Step 3 (~20 min), with a 45-minute checkpoint.
- Enforce the hard stop after Step 3—students do not run Step 4 IaC planning or Step 5 CodeGen here.

### C3: Deliver — MedFresh Consumer Adapt, Preview & Handover (12:30–14:00 · 90 min)

- Verify students import `apex-factory-coe` via `scripts/import-coe-archetype.mjs` and leave `agent-output/university/` and `infra/bicep/university/` **completely untouched**.
- Key teaching moment: policy delta catches `microhack-require-project-tag` (missing from `university/main.bicep`), explaining why `/apex-adapt-archetype` and `policy-precheck-subagent` stop on drift and missing `rg-spoke`.
- Students copy `starter-kit/medfresh-consumer-template/` into `infra/bicep/medfresh-consumer/`, run `bicep lint`/`build` + `az deployment sub what-if` (or offline fallback), label `06-preview-summary.md` as **new, unreviewed consumer evidence**, and finish with two planned-state `as-built` `07-*.md` drafts using accurate labels (`what-if analyzed`, `unanalyzed nested resource`, or `compile-validated only`). Never allow `azd provision` or `az deployment sub create`.

### C4: Win — SkandiaMart RFI/RFP Audit & Response (14:15–15:15 · 60 min)

- Ensure students place read-only inputs in `agent-output/skandiamart-rfp/source/` and run extraction with `--root agent-output/skandiamart-rfp` so `verify_pursuit_package.py` resolves manifest paths cleanly.
- Remind students `audit_pursuit_skus_and_rates.py` audits `skandiamart-draft-skus.json` and `skandiamart-draft-pricing-bundle.json` (`--validate-bundle` intentionally exits `1` on `DevTestConsumption`).
- Coach the **two-step** `xlsx_ast_cache.py --verify` flow: Step A on original `.xlsx` catches `HeaderFooterLimitError`; Step B on a scripted `_meta/` working copy catches `CacheParityError`.

### C5: Showcase — Practice Readout & Debrief (15:30–16:30 · 60 min)

- Students complete their 1-page `agent-output/acme-practice-readout.md` comparing Kickoff manual baseline hours vs. actual workshop time.
- Host 4–6 volunteer lightning readouts (5 min each screen-sharing a favorite artifact or catch) + cohort debrief on applying APEX in partner engagements.

---

## Wrap-Up & Cleanup (16:30–17:00)

- Ensure `Remove-GovernancePolicies.ps1 -Subscription "<sub-id>"` is run from `apex-microhack/scripts` on every dedicated sandbox subscription (by facilitators for organizer-vended subscriptions, or by students for BYO subscriptions).
- Confirm `az group list --query "[?starts_with(name, 'rg-medfresh')]"` returns empty (zero live deployments).
- Collect feedback and close.
