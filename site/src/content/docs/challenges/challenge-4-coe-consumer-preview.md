---
title: "C4: CoE Consumer Adapt & Preview"
description: Import the pinned CoE Master Archetype from apex-factory-coe, run a live governance delta check, adapt a standalone consumer Bicep copy, and validate with what-if preview — with zero live Azure deployments.
sidebar:
  order: 4
  badge:
    text: 60 min
    variant: success
prev:
  link: ../challenge-3-coe-authoring/
  label: "C3: CoE Authoring"
next:
  link: ../challenge-5-rfi-rfp-pursuit/
  label: "C5: RFI/RFP Pursuit"
---

:::note[Challenge Info]
⏱️ **60 min** · 🏆 **25 pts** (+5 bonus) · 🤖 `APEX` (`apex-azure-governance-discovery`, `bicep`, `az deployment sub what-if`) · 📄 untouched CoE provenance + `tmp/` governance delta + `infra/bicep/freshconnect-consumer/` + `06-preview-summary.md`
:::

## Objective

- **Do now:** Consume a pre-validated CoE Master Archetype into your team's consumer repository, catch subscription policy drift, adapt a separate standalone consumer Bicep copy, and validate via preview—**without deploying to Azure**.
- **Input:** Pinned CoE Master Repo (`jonathan-vella/apex-factory-coe` commit `c603ba22ad674485b7279a1d369386d1f056ea38`), `scripts/Import-CoeArchetype.ps1` (or `.sh`), `starter-kit/freshconnect-consumer-template/`, and a policy-seeded Azure subscription.
- **Output:** Untouched imported CoE tree (`agent-output/university/`, `infra/bicep/university/`), documented governance delta from gitignored `agent-output/university/tmp/`, compiled consumer copy at `infra/bicep/freshconnect-consumer/`, and `agent-output/freshconnect-consumer/06-preview-summary.md`.
- **Required to move on:** CoE hashes preserved, live governance delta documented (including the missing `Project` tag catch), consumer copy compiles and lints clean, and `az deployment sub what-if` diagnostics (or explicitly labeled offline compile fallback) recorded.
- **Decisions now:** Which CoE patterns to keep, how to satisfy consumer-specific Azure Policies, and how to separate unreviewed consumer evidence from CoE-approved provenance.
- **Next:** C5 switches to commercial pursuit auditing with `/apex-rfi-rfp`; C6 generates planned-state `as-built` drafts from your adapted C4 IaC.

:::caution[Preview-only boundary — zero live deployments]
Do **not** run `azd provision`, `az deployment sub create`, or `apex:deploy`. Preview permissions (`Microsoft.Resources/deployments/*` plus deployment-equivalent resource permissions on the target subscription) allow running `az deployment sub what-if`; they do **not** authorize deploying resources. If your account lacks live `what-if` RBAC, use the explicitly labeled offline compile-only fallback below.
:::

## The Business Challenge

**MedFresh Logistics** (Madrid & Lisbon, Southern Europe) hired **Acme** to stand up their **FreshConnect** ordering platform quickly under EU GDPR guardrails. Rather than rebuilding infrastructure from scratch, your delivery pod reuses Acme's pre-reviewed CoE Master Archetype (`university` in `jonathan-vella/apex-factory-coe`). However, MedFresh's Azure subscription enforces `microhack-*` Azure Policies (including a mandatory `Project` tag absent from the CoE master) and does **not** have a pre-vended `rg-spoke` hub-and-spoke landing zone.

## Your Tasks

1. **Import the pinned CoE Master Archetype (~8 min).** From your team consumer repo root, run the pinned importer script located in your cloned `apex-microhack` repository:

   ```powershell
   # PowerShell (Windows / pwsh)
   & "<path-to-apex-microhack>/scripts/Import-CoeArchetype.ps1" -TargetRepo .
   ```

   ```bash
   # Bash (macOS / Linux / Dev Container)
   bash "<path-to-apex-microhack>/scripts/import-coe-archetype.sh" --target .
   ```

   Confirm `agent-output/university/` and `infra/bicep/university/` are copied with SHA-256 parity and `.gitignore` contains `agent-output/**/tmp/`. **Leave both imported folders completely untouched**—never edit `challenge-findings-*.json`, `04-governance-*`, or `05-iac-handoff.json`.

2. **Run a lightweight live governance delta check (~12 min).** Using `apex-azure-governance-discovery` (`discover.py` or `apex_governance`), query your subscription's active Azure Policy assignments and write the output **only** to gitignored `agent-output/university/tmp/`. Compare active Deny policies against the CoE's packaged `agent-output/university/04-governance-constraints.json`:
   - Confirm you catch the consumer-specific Deny delta (notably `microhack-require-project-tag` and `microhack-require-environment-tag`—`university/main.bicep` has no `Project` tag).
   - Note why `/apex-adapt-archetype` and `policy-precheck-subagent` intentionally **stop** here: `rg-spoke` is absent and a new applicable Deny policy exists. Do **not** expect L3 `PROCEED` on the immutable CoE envelope or claim partial discovery is a clean L3 check.

3. **Create a separately named standalone consumer copy (~15 min).** Copy `starter-kit/freshconnect-consumer-template/` into `infra/bicep/freshconnect-consumer/` (or adapt a copy of `infra/bicep/university/` into `infra/bicep/freshconnect-consumer/`) so it:
   - Removes external `rg-spoke`, hub `LOG_ANALYTICS_WORKSPACE_ID`, `SQLMI_DIRECTORY_IDENTITY_ID`, and `preflight.ps1` dependencies.
   - Adds explicit parameters in `main.bicepparam` (`suffix`, `location`, `environment`, `projectName`, `costCenter`) satisfying every `microhack-*` Deny policy (`Environment` + `Project` tags, `swedencentral`/`germanywestcentral`, Storage HTTPS/TLS 1.2/no public blob, App Service HTTPS-only, Key Vault RBAC + purge protection).
   - Clearly labels the folder and its outputs as **new, unreviewed consumer evidence**—not the CoE-approved deployment.

4. **Compile, lint, and run `what-if` preview (~20 min).** Validate your adapted consumer copy:

   ```bash
   bicep lint infra/bicep/freshconnect-consumer/main.bicep
   bicep build infra/bicep/freshconnect-consumer/main.bicep --stdout > /dev/null
   ```

   Then run subscription-scope `what-if` preview (never `create`):

   ```bash
   az deployment sub what-if \
     --location swedencentral \
     --template-file infra/bicep/freshconnect-consumer/main.bicep \
     --parameters infra/bicep/freshconnect-consumer/main.bicepparam
   ```

   Record exit status, planned resource changes, **and** any `what-if` diagnostics (including unanalyzed nested-deployment resources) in `agent-output/freshconnect-consumer/06-preview-summary.md`.
   - **Offline compile-only fallback:** If your subscription account lacks `what-if` RBAC (`Microsoft.Resources/deployments/*` + resource permissions), record the exact RBAC gap alongside passing `bicep lint` and `bicep build` output, and label `06-preview-summary.md` as **offline compile-only (live preview not executed)**.

5. **Document the provenance and safety boundary (~5 min).** In `agent-output/freshconnect-consumer/06-preview-summary.md`, summarize: (a) pinned CoE commit SHA, (b) governance delta caught in `tmp/`, (c) consumer adaptations made, and (d) how `pretool-guard.mjs` prevents preview output from silently authorizing cloud writes.

6. **Optional bonus (+5 pts).** Extend `infra/bicep/freshconnect-consumer/` with a local VNet + Private Endpoint subnet for Key Vault or Storage and verify `bicep build` + `what-if` cleanly.

## Key Decisions

- Which CoE security and naming patterns carried straight over into `freshconnect-consumer`, and which hub/spoke assumptions had to be replaced?
- Why is keeping `agent-output/university/` immutable while writing consumer changes into `freshconnect-consumer/` essential for auditability?
- What parts of a nested Bicep deployment does ARM `what-if` report as unanalyzed, and how should an engineer verify them before any future deployment?

## Deliverables

- Untouched `agent-output/university/` and `infra/bicep/university/` imported from pinned `apex-factory-coe` commit `c603ba22ad674485b7279a1d369386d1f056ea38`.
- Private live governance delta under gitignored `agent-output/university/tmp/` (never committed).
- Adapted consumer Bicep at `infra/bicep/freshconnect-consumer/` (`main.bicep`, `main.bicepparam`, `modules/workload.bicep`) passing `bicep lint` and `bicep build`.
- `agent-output/freshconnect-consumer/06-preview-summary.md` recording governance delta, adaptations, `az deployment sub what-if` exit status + diagnostics (or labeled offline compile-only fallback), and explicit "new, unreviewed consumer evidence" labeling.

## Success Criteria

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| CoE immutability | Imported CoE tree and review hashes remain byte-for-byte intact | Unmodified `agent-output/university/` + pinned SHA recorded |
| Governance delta | Live subscription Deny policies are compared against CoE baseline | Documented `Project` tag + policy delta from `tmp/` |
| Consumer adaptation | Standalone Bicep compiles and lints clean with all required tags/controls | Passing `bicep lint` + `bicep build` on `infra/bicep/freshconnect-consumer/` |
| Honest preview evidence | `what-if` exit status and diagnostics (or offline fallback) are recorded without deploying | `agent-output/freshconnect-consumer/06-preview-summary.md` |

## Watch Out

- Never run `azd provision` or `az deployment sub create` during the workshop.
- Never commit `agent-output/university/tmp/` or subscription IDs into Git.
- Never edit packaged `challenge-findings-*.json`, `04-governance-*`, or `05-iac-handoff.json` inside `agent-output/university/`.
- Do not represent a partial discovery or adapted consumer preview as a clean L3 `PROCEED` on the CoE-approved package.

## Artifact Handoff

| Item | Value |
| --- | --- |
| **Input from** | Pinned `jonathan-vella/apex-factory-coe` + `starter-kit/freshconnect-consumer-template/` + policy-seeded subscription |
| **Your output** | `infra/bicep/freshconnect-consumer/` + `agent-output/freshconnect-consumer/06-preview-summary.md` |
| **Next challenge uses** | C6 uses your adapted consumer Bicep and preview evidence to generate planned-state `as-built` drafts |
