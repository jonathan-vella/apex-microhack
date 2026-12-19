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
⏱️ **90 min** · 🤖 `APEX`, `import-coe-archetype.mjs`, `bicep`, `az deployment sub what-if` · 📄 untouched `university/` + policy delta + `infra/bicep/medfresh-consumer/` + `06-preview-summary.md` + planned-state `07-*.md` drafts
:::

## Objective

- **Do now:** Execute a client delivery loop for **MedFresh** (Madrid & Lisbon) by importing Acme's pinned CoE Master Archetype, catching subscription policy drift, adapting a standalone consumer Bicep copy, validating via preview, and generating pre-deployment handover drafts — **without deploying to Azure**.
- **Input:** Pinned CoE Master Repo (`jonathan-vella/apex-factory-coe` commit `c603ba22ad674485b7279a1d369386d1f056ea38`), `scripts/import-coe-archetype.mjs`, `starter-kit/medfresh-consumer-template/`, and your dedicated sandbox subscription (or the offline static fallback below).
- **Output:** Untouched `agent-output/university/` & `infra/bicep/university/`, documented policy delta, compiled `infra/bicep/medfresh-consumer/`, `agent-output/medfresh-consumer/06-preview-summary.md`, and two planned-state handover drafts (`07-operations-runbook.md` + 1 stakeholder `07-*.md`).
- **Ready to move on:** CoE hashes preserved, policy delta documented, consumer Bicep compiles/lints clean, `what-if` diagnostics (or labeled offline compile-only fallback) recorded, and handover drafts carry accurate non-deployed labels.
- **Next:** C4 switches to Acme's Bid Desk for the **SkandiaMart** RFI/RFP pursuit.

:::caution[Preview-only & dedicated sandbox subscription rules]

- **Zero live deployments:** Never run `azd provision`, `az deployment sub create`, or `apex:deploy`. The Agent Plugins 1.1.0 root hook runs `pretool-guard.mjs` as an **advisory agent-tool guard** on direct mutating CLI commands in active APEX sessions. Copilot CLI and Copilot App use the same deny policy safely; this is not an Azure RBAC permission boundary or terminal firewall.
- **Azure Policy setup (Why / Where / Who / How):** Live discovery and `what-if` use **your own dedicated non-production / sandbox subscription** (shared subscriptions are out of scope) with the 8 `microhack-*` policies assigned at least 30 minutes beforehand via [Azure Policy Setup](../../getting-started/setup/#azure-policy-setup). Policy Reader allows live discovery; `Microsoft.Resources/deployments/*` + resource permissions (typically `Contributor`) allow `what-if`. If you have no dedicated sandbox subscription, use the **offline static fallback** and **offline compile-only fallback** below.
- **Pre-deployment handover drafts:** Request two **planned-state draft/gap** documents; do not claim Step 6 deployment succeeded or mark Step 7 complete.

:::

## The Business Challenge

**MedFresh** (Madrid & Lisbon, Southern Europe) hired **Acme** to stand up a GDPR-compliant EU ordering platform quickly. Rather than rebuilding IaC from scratch, you reuse Acme's pre-reviewed CoE Master Archetype (`university` in `jonathan-vella/apex-factory-coe`). However, MedFresh's subscription enforces the 8 `microhack-*` `Deny` Azure Policies (including a mandatory `Project` tag absent from the CoE master) and does **not** have a pre-vended `rg-spoke` hub-and-spoke landing zone.

## Your Tasks

1. **Import the pinned CoE Master Archetype (~8 min).** From the root of `acme-workshop`, run the cross-platform Node importer in your sibling `apex-microhack` clone:

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   node "../apex-microhack/scripts/import-coe-archetype.mjs" --target .
   ```

   **Windows (`pwsh` 7+):**

   ```powershell
   node "C:\repos\apex-microhack\scripts\import-coe-archetype.mjs" --target .
   ```

   Confirm `agent-output/university/` and `infra/bicep/university/` are copied with SHA-256 parity and `.gitignore` contains `agent-output/**/tmp/`. **Leave both imported folders completely untouched**—never edit `challenge-findings-*.json`, `04-governance-*`, or `05-iac-handoff.json`.

2. **Check the governance delta (~12 min).** Choose the live route (if your dedicated sandbox subscription has the 8 `microhack-*` policies seeded) or the **offline static fallback**:
   - **Live path (dedicated sandbox subscription):** Prompt `APEX` to run read-only policy discovery into gitignored `agent-output/university/tmp/` (do **not** type `/apex-azure-governance-discovery` as a slash command — it is an internal skill):

     ```text
     Run read-only Azure Policy discovery for subscription <your-subscription-id> and write all output ONLY to agent-output/university/tmp/ (never modify agent-output/university/04-governance-* or any CoE file).
     Compare active Deny policies against agent-output/university/04-governance-constraints.json and infra/bicep/university/main.bicep.
     Report COMPLETE/PARTIAL/FAILED status honestly and list every consumer policy delta (such as microhack-require-project-tag). Do not deploy or run L3 precheck on the unmodified CoE envelope.
     ```

   - **Offline static fallback (no Azure sign-in):** Prompt `APEX` to compare the policy script statically with zero Azure calls:

     ```text
     Offline static comparison only (make zero Azure CLI or MCP calls):
     Compare ../apex-microhack/scripts/Setup-GovernancePolicies.ps1 against agent-output/university/04-governance-constraints.json and infra/bicep/university/main.bicep.
     List every Deny policy delta (including microhack-require-project-tag) and label the output "offline static comparison (live policy discovery not executed)".
     ```

3. **Create a separately named standalone consumer copy (~20 min).** Copy `starter-kit/medfresh-consumer-template/` into `infra/bicep/medfresh-consumer/` *(primary path — full surgery on a copy of `infra/bicep/university/` is an optional stretch)*:

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   mkdir -p infra/bicep
   test ! -e infra/bicep/medfresh-consumer && cp -r ../apex-microhack/starter-kit/medfresh-consumer-template infra/bicep/medfresh-consumer
   test -f infra/bicep/medfresh-consumer/main.bicep && echo "Verified infra/bicep/medfresh-consumer/main.bicep"
   ```

   **Windows (`pwsh` 7+):**

   ```powershell
   New-Item -ItemType Directory -Force infra\bicep | Out-Null
   if (-not (Test-Path "infra\bicep\medfresh-consumer")) {
     Copy-Item -Recurse "C:\repos\apex-microhack\starter-kit\medfresh-consumer-template" "infra\bicep\medfresh-consumer"
   }
   Test-Path "infra\bicep\medfresh-consumer\main.bicep"
   ```

   Inspect `infra/bicep/medfresh-consumer/` (`main.bicep`, `main.bicepparam`, `modules/workload.bicep`) and verify:
   - **Seeded `microhack-*` Deny policies satisfied:** `swedencentral`/`germanywestcentral` location, `Environment` + `Project` tags on the RG and all resources, Storage HTTPS/TLS 1.2/no public blob, and App Service `httpsOnly: true` *(note: `microhack-sql-aad-only-auth` is not applicable to this reduced web/storage/KV starter)*.
   - **Additional workshop security baselines included:** Key Vault RBAC (`enableRbacAuthorization: true`) + purge protection, and system-assigned Managed Identity.
   - **Deliberate scope reductions vs. CoE Master:** Record omitted CoE services (SQL Managed Instance, Service Bus, Container Registry, and `rg-spoke` Private Endpoints) as intentional consumer scope reductions / handover gaps, and label `infra/bicep/medfresh-consumer/` as **new, unreviewed consumer evidence**.

4. **Compile, lint, and run `what-if` preview (~20 min).** Validate your adapted consumer copy and run subscription-scope `what-if` (never `create`):

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   bicep lint infra/bicep/medfresh-consumer/main.bicep
   bicep build infra/bicep/medfresh-consumer/main.bicep --stdout > /dev/null

   az deployment sub what-if \
     --name "medfresh-whatif-01" \
     --location swedencentral \
     --template-file infra/bicep/medfresh-consumer/main.bicep \
     --parameters infra/bicep/medfresh-consumer/main.bicepparam
   ```

   **Windows (`pwsh` 7+):**

   ```powershell
   bicep lint infra/bicep/medfresh-consumer/main.bicep
   bicep build infra/bicep/medfresh-consumer/main.bicep --stdout | Out-Null
   if ($LASTEXITCODE -ne 0) { throw "Bicep build failed" }

   az deployment sub what-if --name "medfresh-whatif-01" --location swedencentral --template-file infra/bicep/medfresh-consumer/main.bicep --parameters infra/bicep/medfresh-consumer/main.bicepparam
   ```

   Record exit status, planned changes, any unanalyzed nested-deployment diagnostics, pinned CoE SHA, policy delta, omitted CoE services, and the portable root-hook advisory boundary in `agent-output/medfresh-consumer/06-preview-summary.md` (labeled **new, unreviewed consumer evidence**).
   - **Offline compile-only fallback:** If you lack a dedicated sandbox subscription or `what-if` RBAC, record passing `bicep lint` + `bicep build` output alongside the exact gap, and label `06-preview-summary.md` as **offline compile-only (live preview not executed)**.
   - *(Optional stretch)* Add a local VNet + Private Endpoint subnet for Key Vault or Storage and re-verify `bicep build` + `what-if`.

5. **Generate planned-state `as-built` handover drafts (~30 min).** Prompt `APEX` for a **two-document planned-state draft/gap package** in a separate `medfresh-consumer` draft context:

   ```text
   Treat medfresh-consumer as a separate draft-only context (never modify agent-output/university/ and do not start delivery Steps 1-6).
   Generate a two-document planned-state draft/gap package grounded in infra/bicep/medfresh-consumer/ and agent-output/medfresh-consumer/06-preview-summary.md:
   - agent-output/medfresh-consumer/07-operations-runbook.md
   - agent-output/medfresh-consumer/07-design-document.md (or 07-backup-dr-plan.md)
   Label each resource accurately according to our actual C3 path ("what-if analyzed", "unanalyzed nested resource", or "compile-validated only — live preview not executed") — never claim live deployment, runtime verification, or Step 6/7 completion. List omitted CoE services and post-deploy verification gaps explicitly.
   ```

   <details>
   <summary>Troubleshooting note: APEX recall out-of-order flag</summary>

   If `APEX` routes through numeric Step 7 recall entry on an initialized session, instruct it to pass the human out-of-order reason via `--allow-out-of-order` without marking Step 6 complete or marking full Step 7 complete.

   </details>

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| CoE immutability | Imported `university/` tree and review hashes remain untouched | Unmodified `agent-output/university/` + pinned SHA recorded |
| Governance delta | Seeded `microhack-*` Deny policies (incl. `Project` tag) separated from KV/MI baselines | Documented delta from `tmp/` (or labeled offline static comparison) |
| Consumer preview | Standalone Bicep compiles/lints clean; `what-if` exit status & diagnostics (or offline compile fallback) recorded without deploying | `infra/bicep/medfresh-consumer/` + `06-preview-summary.md` labeled new, unreviewed consumer evidence |
| Handover honesty | Two `07-*.md` drafts match adapted Bicep, use accurate evidence labels, and list omitted CoE services + post-deploy gaps | `07-operations-runbook.md` + 1 `07-*.md` draft |

## Watch Out

- Never run `azd provision` or `az deployment sub create` during the workshop.
- Never commit `agent-output/university/tmp/` or subscription IDs into Git.
- Never edit packaged `challenge-findings-*.json`, `04-governance-*`, or `05-iac-handoff.json` inside `agent-output/university/`.
- Do not label an offline compile-only run as `"preview-verified"`, and do not claim Step 6 deployment succeeded or mark Step 7 complete.
