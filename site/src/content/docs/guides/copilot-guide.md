---
title: Copilot and APEX workflow guide
description: Use the APEX plugin, slash commands, hidden specialists, rubber-duck reviews, and bundled MCP servers during the workshop
sidebar:
  order: 1
---

## What APEX adds to Copilot

GitHub Copilot (VS Code, Copilot CLI, or Copilot App) is the interface. The `apex@apex-plugins` plugin adds one visible `APEX` orchestrator, 12 hidden specialist agents, 41 skills, a safety hook (`pretool-guard.mjs`), and two bundled stdio MCP servers (`apex-mcp` and read-only `apex-azure-mcp`).

Select `APEX` in the agent picker and run `/apex-start` (or prompt `APEX` directly). `APEX` dispatches the hidden specialists for bounded tasks, runs adversarial `rubber-duck` reviews, records state through `apex_session` and `apex_review`, and pauses at every human approval gate.

The team remains in control:

1. Provide the project name, current evidence, and authorized scope.
2. Inspect the generated artifacts and recorded `rubber-duck` review findings.
3. Resolve blocking findings and approve the stage.
4. Give explicit human approval for the current preview, L3 policy precheck (`PROCEED`), and exact Azure scope before Step 6 `deploy` applies changes.

:::caution

Passing validation or preview does not authorize deployment. `pretool-guard.mjs` blocks mutating `az`, `azd`, and `terraform` commands in APEX workspaces until Step 6 is `in_progress` and explicit human approval is recorded.

:::

## VS Code basics

| Feature | Shortcut | Use during the workshop |
|---|---|---|
| Command Palette | `Ctrl+Shift+P` | Run VS Code and Dev Container commands |
| Integrated Terminal | `` Ctrl+` `` | Run validation, Azure CLI, Bicep, Python (`openpyxl`), and Git commands |
| Explorer | `Ctrl+Shift+E` | Inspect `agent-output/`, `infra/`, and configuration |
| Search | `Ctrl+Shift+F` | Find artifacts, identifiers, and old assumptions |
| Copilot Chat | `Ctrl+Alt+I` | Select `APEX`, invoke slash commands, and review results |
| Inline Chat | `Ctrl+I` | Make a small local edit when a full workflow step is not required |

Work in your clean private workshop repository, either on your local host or inside the minimal runtime-only `.devcontainer/` track.

## Slash commands

| Command | Purpose |
|---|---|
| `/apex-health` | Verify plugin manifest, Node 26 LTS, Python 3.15 with FTS5, `apex-mcp`, and `apex-azure-mcp` |
| `/apex-onboard` | Add optional governance baselines, git hooks, repo hygiene, or CI IaC validation |
| `/apex-start` | Start a new APEX delivery workflow (for example `freshconnect`) |
| `/apex-resume` | Resume a paused or interrupted workflow from persisted session state |
| `/apex-waf-assess` | Standalone read-only Well-Architected Framework and cost review |
| `/apex-rfi-rfp` | Standalone compliance matrix and BoQ pricing verification |

## Visible orchestrator and hidden specialists

You interact with `APEX`. `APEX` dispatches 12 hidden specialist agents behind the scenes:

| Workflow step | Hidden specialist | Responsibility |
|---|---|---|
| Step 1: Requirements | `requirements` | Captures goals, NFRs, compliance, budget, and IaC tool into `01-requirements.md` and `_meta/00-session-state.json` |
| Step 2: Architecture | `architect`, `cost-estimate-subagent` | Evaluates WAF trade-offs and produces deterministic retail pricing via `apex_cost` |
| Step 3: Design (optional) | `design` | Generates Python architecture diagrams and ADRs |
| Step 3.5: Governance | `governance` | Queries live subscription and inherited Azure Policy assignments into `governance-constraints.json` |
| Step 4: IaC Plan | `iac-planner` | Produces `04-implementation-plan.md` and `iac-contract.json` for AVM (Bicep) or AVM-TF (Terraform) |
| Step 5: CodeGen | `codegen`, `iac-validate-subagent` | Generates IaC code, validates lint/build/security/governance rules, and emits `05-iac-handoff.json` |
| Step 6: Deploy | `deploy`, `iac-preview-subagent`, `policy-precheck-subagent` | Runs `what-if` / `terraform plan`, executes live L3 policy prechecks (`PROCEED` or `BLOCK`), and applies after human approval |
| Step 7: As-Built | `as-built` | Queries deployed Azure state read-only and writes evidence-backed documentation |

## Adversarial reviews (`rubber-duck`)

Built-in read-only `rubber-duck` reviews artifacts before consequential stage gates, and `APEX` records findings and gate decisions through `apex_review` and `apex_session`.

| Stage | Default review expectation |
|---|---|
| Requirements | Comprehensive `rubber-duck` review |
| Architecture | Separate architecture and cost-feasibility reviews |
| Optional design | Explicit opt-in |
| Governance | Adversarial review of policy constraints and reconciliation |
| IaC plan | Comprehensive `rubber-duck` review |
| Generated code | Deterministic validation via `iac-validate-subagent` |
| Deployment | Preview (`iac-preview-subagent`), live L3 policy precheck (`policy-precheck-subagent`), and explicit human approval |

Resolve blocking findings before approving a gate. Missing, failed, or stale findings block progression.

## Approval gates during the workshop

Pause for team approval after:

- Requirements and recorded `rubber-duck` findings.
- Architecture, deterministic `apex_cost` evidence, and architecture/cost reviews.
- Governance discovery and reconciliation.
- The IaC plan (`04-implementation-plan.md`, `iac-contract.json`) and its review findings.
- Code validation, exact preview, and L3 policy precheck (`PROCEED`), before explicitly approving Step 6 `deploy`.
- Deployment evidence, before treating the environment as verified.

Challenge 4 imports the pinned `apex-factory-coe` archetype untouched, runs a live governance delta check into gitignored `tmp/`, and validates a separately named consumer Bicep copy with `az deployment sub what-if` (zero live Azure deployments).

## Deterministic pricing evidence

`cost-estimate-subagent` uses the deterministic 2-call `apex_cost` engine (`fetch_catalog` followed by `build_and_publish`) querying the public Azure Retail Prices API with 24-hour local caching, meter hashes, and 6-decimal rounding. `02-cost-estimate.json` is the initial target; a verified registered `COMPLETE` versioned estimate is also valid without an unversioned alias. Keep that JSON alongside `03-des-cost-estimate.md`.

Check currency, usage assumptions, and any USD-to-EUR conversion before comparing with the €500/€700 budget. Retail estimates are not actual Azure bills.

## Prompting APEX

Name the project, the current stage or artifact paths, the requested scope, and explicit boundaries.

```text
/apex-start
Project: freshconnect (Nordic Fresh Foods).
Region: swedencentral. IaC tool: bicep.
Capture requirements from our scenario answers and run the review. Do not deploy.
```

To continue or inspect a specific stage:

```text
/apex-resume freshconnect
Proceed with Architecture and deterministic cost estimation using the approved
agent-output/freshconnect/01-requirements.md. Do not deploy resources.
```

For deployment, authorization must be explicit and scoped:

```text
We reviewed the current what-if preview and policy-precheck PROCEED result for
FreshConnect in subscription <subscription-id>, resource group rg-freshconnect-dev-swc.
We approve Step 6 deployment for this exact scope.
```

## Bundled MCP servers

`apex@apex-plugins` bundles two stdio MCP servers (`plugins/apex/mcp.json`) that start automatically in your Copilot host:

| Server | Workshop use |
|---|---|
| `apex-mcp` | 8 local tools: `apex_session`, `apex_requirements`, `apex_cost`, `apex_governance`, `apex_iac`, `apex_review`, `apex_catalog`, `apex_health` |
| `apex-azure-mcp` | Pinned `@azure/mcp@3.0.0` running read-only across 44 Azure namespaces |

Run `/apex-health` to confirm both servers start cleanly. Do not add a legacy `.vscode/mcp.json` for APEX in your workshop repository.

## Secrets and sensitive output

- Never paste credentials, access keys, connection strings, or tokens into chat.
- Use managed identities and Key Vault references.
- Review generated files and terminal output before committing.
- Rotate a credential immediately if it appears in chat, output, or Git history.

## Workshop workflow mapping

| MicroHack challenge | APEX workflow use |
| --- | --- |
| 1. Onboarding & CoE Blueprint | `/apex-health`, `/apex-onboard`, pinned `apex-factory-coe` inspection |
| 2. Standalone WAF Assessment | `/apex-waf-assess` (`workflow_mode=assessment`, `source=iac`, `action_register=true`, `visual_charts=true`, five-pillar quick wins, AAC diagram, `rubber-duck`) |
| 3. CoE Authoring (Steps 1–3) | `/apex-start`: Step 1 (`requirements`), Step 2 (`architect`, `cost-estimate-subagent`), Step 3 (`design` 4K `dlib.py` diagram + ADR), `rubber-duck` reviews — stop after Step 3 |
| 4. CoE Consumer Adapt & Preview | `import-coe-archetype.mjs` (pinned `apex-factory-coe`), `apex-azure-governance-discovery` into gitignored `tmp/`, standalone `infra/bicep/freshconnect-consumer/` copy, `bicep lint`/`build`, `az deployment sub what-if` (or offline compile fallback) — zero live deployment |
| 5. RFI/RFP Audit & Response | `/apex-rfi-rfp` (`draft_audit_remediation` + `questionnaire_matrix`, `extract_pursuit_sources.py`, `audit_pursuit_skus_and_rates.py`, two-step `xlsx_ast_cache.py --verify`, `apex_cost`, `verify_pursuit_package.py`) |
| 6. Planned-State As-Built Drafts | `APEX` (`as-built` explicitly requested planned-state draft/gap scope from adapted C4 consumer Bicep + preview summary — not Step 7 completion) |
| 7. Executive Stakeholder Showcase | Live defense of WAF, CoE design, consumer governance delta/preview/drafts, and RFP audit |

Challenge 7 is a workshop presentation stage rather than a numbered APEX workflow step. Zero live Azure deployments are executed during this workshop.

## Recovery and blockers

1. Preserve the exact error and current artifacts.
2. Run `/apex-health` to verify plugin status, Node 26, Python 3.15 FTS5, and both MCP servers.
3. Resume the workflow rather than reinitializing or hand-editing `_meta/00-session-state.json`:

   ```text
   /apex-resume freshconnect
   ```

4. Ask the facilitator when a required tool, policy, review, or deployment scope remains blocked.

## Quick reference

| Item | Location |
|---|---|
| Installed plugin | `~/.copilot/installed-plugins/` (`apex@apex-plugins`) |
| Workflow artifacts | `agent-output/{project}/` |
| Session state | `agent-output/{project}/_meta/00-session-state.json` |
| Bicep projects | `infra/bicep/{project}/` |
| Terraform projects | `infra/terraform/{project}/` |

## See also

- [Setup Guide](../../getting-started/setup/)
- [Quick Reference Card](../quick-reference-card/)
- [Hints and Tips](../hints-and-tips/)
- [Troubleshooting](../../reference/troubleshooting/)
- [APEX Seven-Step Delivery Workflow](https://apexops.pro/docs/workflows/delivery/)
