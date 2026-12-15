---
title: "C3: Deliver — CoE Consumer Adapt, Preview & Handover"
description: Import Acme's pinned CoE Master Archetype for MedFresh, catch Azure Policy drift, adapt a standalone consumer Bicep copy, validate with what-if preview, and generate planned-state handover drafts — with zero live Azure deployments.
sidebar:
  order: 3
  badge:
    text: 90 min
    variant: success
prev:
  link: ../challenge-2-design/
  label: "C2: Design"
next:
  link: ../challenge-4-win/
  label: "C4: Win"
---

:::note[Challenge Info]
⏱️ **90 min** · 🤖 `APEX` (`apex-azure-governance-discovery`, `bicep`, `az deployment sub what-if`, `as-built` planned-state draft mode) · 📄 untouched `university/` provenance + `tmp/` policy delta + `infra/bicep/medfresh-consumer/` + `06-preview-summary.md` + planned-state `07-*.md` drafts
:::

## Objective

- **Do now:** Execute a complete client delivery loop for **MedFresh** (Madrid & Lisbon) by reusing Acme's pinned CoE Master Archetype, catching subscription policy drift, adapting a standalone consumer Bicep copy, validating via preview, and generating planned-state handover drafts — **without deploying to Azure**.
- **Input:** Pinned CoE Master Repo (`jonathan-vella/apex-factory-coe` commit `c603ba22ad674485b7279a1d369386d1f056ea38`), `scripts/import-coe-archetype.mjs`, `starter-kit/medfresh-consumer-template/`, and a policy-seeded Azure subscription (or the offline static fallback below).
- **Output:** Untouched `agent-output/university/` & `infra/bicep/university/`, documented policy delta, compiled `infra/bicep/medfresh-consumer/`, `agent-output/medfresh-consumer/06-preview-summary.md`, and two planned-state handover drafts (`07-operations-runbook.md` + 1 stakeholder `07-*.md`).
- **Ready to move on:** CoE hashes preserved, policy delta documented, consumer Bicep compiles/lints clean, `what-if` diagnostics (or labeled offline fallback) recorded, and planned-state handover drafts explicitly disclaim live deployment.
- **Next:** C4 switches to Acme's Bid Desk for the **SkandiaMart** RFI/RFP pursuit.

:::caution[Preview-only & planned-state boundary — zero live deployments]
Do **not** run `azd provision`, `az deployment sub create`, or `apex:deploy`.

- **Policy discovery** requires read-only Policy Reader access on the subscription.
- **`az deployment sub what-if`** requires `Microsoft.Resources/deployments/*` plus deployment-equivalent resource permissions (typically **Contributor**); having preview RBAC is **not** human authorization to deploy.
- **Planned-state `as-built` drafts**: Because Step 6 (`deploy`) is not complete, per `step_order.py` and `as-built.agent.md`, missing deployment evidence supports an **explicitly requested planned-state draft/gap report**, never a verified full Step 7 suite. Record the human out-of-order reason if invoking via `APEX` recall, and never mark Step 6 complete or claim observed live endpoints/costs.

:::

## The Business Challenge

**MedFresh** (Madrid & Lisbon, Southern Europe) hired **Acme** to stand up a GDPR-compliant EU ordering platform quickly. Rather than rebuilding IaC from scratch, your delivery pod reuses Acme's pre-reviewed CoE Master Archetype (`university` in `jonathan-vella/apex-factory-coe`). However, MedFresh's subscription enforces `microhack-*` Azure Policies (including a mandatory `Project` tag absent from the CoE master) and does **not** have a pre-vended `rg-spoke` hub-and-spoke landing zone.

## Your Tasks

1. **Import the pinned CoE Master Archetype (~8 min).** From your pod's consumer repository root, run the cross-platform Node importer in your cloned `apex-microhack` repo:

   ```bash
   node "<path-to-apex-microhack>/scripts/import-coe-archetype.mjs" --target .
   ```

   Confirm `agent-output/university/` and `infra/bicep/university/` are copied with SHA-256 parity and `.gitignore` contains `agent-output/**/tmp/`. **Leave both imported folders completely untouched**—never edit `challenge-findings-*.json`, `04-governance-*`, or `05-iac-handoff.json`.

2. **Check the governance delta (~12 min).**
   - **Live path (Policy Reader access):** Run `apex-azure-governance-discovery` (`discover.py` or `apex_governance`) writing output **only** to gitignored `agent-output/university/tmp/`. Compare active Deny policies against `agent-output/university/04-governance-constraints.json` and confirm you catch `microhack-require-project-tag` (missing from `university/main.bicep`). Note why `/apex-adapt-archetype` and `policy-precheck-subagent` intentionally stop on drift and missing `rg-spoke`—do **not** claim L3 `PROCEED` on the immutable CoE envelope.
   - **Offline static fallback (no Azure sign-in):** Compare `scripts/Setup-GovernancePolicies.ps1` statically against `agent-output/university/04-governance-constraints.json` and `infra/bicep/university/main.bicep` to document the `Project` tag and security policy delta, explicitly labeling it **offline static comparison (live policy discovery not executed)**.

3. **Adapt a separately named standalone consumer copy (~20 min).** Copy `starter-kit/medfresh-consumer-template/` into `infra/bicep/medfresh-consumer/` (or adapt a copy of `infra/bicep/university/` into `infra/bicep/medfresh-consumer/`) so it:
   - Removes external `rg-spoke`, hub `LOG_ANALYTICS_WORKSPACE_ID`, `SQLMI_DIRECTORY_IDENTITY_ID`, and `preflight.ps1` dependencies.
   - Supplies explicit parameters in `main.bicepparam` (`suffix`, `location`, `environment`, `projectName`, `costCenter`) satisfying every `microhack-*` Deny policy (`Environment` + `Project` tags, `swedencentral`/`germanywestcentral`, Storage HTTPS/TLS 1.2/no public blob, App Service HTTPS-only, Key Vault RBAC + purge protection).
   - Explicitly labels the folder and outputs as **new, unreviewed consumer evidence**—not the CoE-approved deployment.

4. **Compile, lint, and run `what-if` preview (~20 min).** Validate your adapted consumer copy:

   ```bash
   bicep lint infra/bicep/medfresh-consumer/main.bicep
   bicep build infra/bicep/medfresh-consumer/main.bicep --stdout > /dev/null
   ```

   Then run subscription-scope `what-if` preview (never `create`):

   ```bash
   az deployment sub what-if \
     --location swedencentral \
     --template-file infra/bicep/medfresh-consumer/main.bicep \
     --parameters infra/bicep/medfresh-consumer/main.bicepparam
   ```

   Record exit status, planned changes, any unanalyzed nested-deployment diagnostics, pinned CoE SHA, governance delta, and how `pretool-guard.mjs` separates preview from deployment authorization in `agent-output/medfresh-consumer/06-preview-summary.md`.
   - **Offline compile-only fallback:** If your account lacks live `what-if` RBAC, record passing `bicep lint` + `bicep build` output alongside the exact RBAC gap, and label `06-preview-summary.md` as **offline compile-only (live preview not executed)**.
   - *(Optional stretch)* Add a local VNet + Private Endpoint subnet for Key Vault or Storage and verify `bicep build` + `what-if`.

5. **Generate planned-state `as-built` handover drafts (~30 min).** Prompt `APEX` (`as-built`) explicitly for a **two-document planned-state draft/gap scope** grounded in `infra/bicep/medfresh-consumer/` and `agent-output/medfresh-consumer/06-preview-summary.md`:
   - `agent-output/medfresh-consumer/07-operations-runbook.md` (pre-deploy checks, required tags, managed identity & Key Vault RBAC checks, Log Analytics/App Insights triage steps, escalation triggers).
   - One additional stakeholder `07-*.md` draft (`07-design-document.md` or `07-backup-dr-plan.md`).
   - Confirm both documents label all resources as **planned / preview-verified (not live-deployed)** and list post-deploy verification gaps (`actual_sku` drift check, live telemetry validation).

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| CoE immutability | Imported `university/` tree and review hashes remain untouched | Unmodified `agent-output/university/` + pinned SHA recorded |
| Governance delta | Consumer Deny policies (incl. `Project` tag) are identified and satisfied | Documented delta from `tmp/` (or labeled offline static comparison) |
| Consumer preview | Standalone Bicep compiles/lints clean; `what-if` exit status & diagnostics recorded without deploying | `infra/bicep/medfresh-consumer/` + `06-preview-summary.md` labeled new unreviewed consumer evidence |
| Handover honesty | Two `07-*.md` drafts match adapted Bicep and clearly separate planned from observed state | `07-operations-runbook.md` + 1 `07-*.md` draft + post-deploy gap list |

## Watch Out

- Never run `azd provision` or `az deployment sub create` during the workshop.
- Never commit `agent-output/university/tmp/` or subscription IDs into Git.
- Never edit packaged `challenge-findings-*.json`, `04-governance-*`, or `05-iac-handoff.json` inside `agent-output/university/`.
- Do not claim Step 6 deployment succeeded or mark Step 7 complete in session state.
