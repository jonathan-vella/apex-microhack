---
title: Copilot and APEX workflow guide
description: Use the APEX package set, slash commands, hidden specialists, rubber-duck reviews, and plugin-provided MCP capabilities during the workshop
sidebar:
  order: 1
---

## What APEX adds to Copilot

GitHub Copilot (VS Code, Copilot CLI, or Copilot App) is the interface. The four APEX `v1.9.0` Agent Plugins 1.1.0 packages provide 18 original skills total. Core `apex` adds one visible `APEX` orchestrator, 12 hidden specialists (13 agents total), 14 skills, the portable root `hooks.json` guard, and local `apex-mcp` with 8 tools. The `apex-diagrams`, `apex-rfi-rfp`, and `apex-ops` companions add diagram, pursuit, and operational capabilities.

Select `APEX` in the agent picker and run `/apex-start` (or prompt `APEX` directly). `APEX` dispatches the hidden specialists for bounded tasks, runs adversarial `rubber-duck` reviews, records state through `apex_session` and `apex_review`, and pauses at every human approval gate.

You remain in control:

1. Provide the project name, current evidence, and authorized scope.
2. Inspect the generated artifacts and recorded `rubber-duck` review findings.
3. Resolve blocking findings and approve the stage.
4. Give explicit human approval for the current preview, L3 policy precheck (`PROCEED`), and exact Azure scope before Step 6 `deploy` applies changes.

:::caution

Passing validation or preview does not authorize deployment. The portable Agent Plugins 1.1.0 root hook runs `pretool-guard.mjs` and denies mutating `az`, `azd`, and `terraform` commands in active APEX workspaces until Step 6 is `in_progress` and explicit human approval is recorded. Copilot CLI uses the root hook result directly; Copilot App uses its compatibility bridge to run the same script. If both host paths invoke the guard, both preserve the same denial, so execution remains safe. It is an advisory fence, not an Azure RBAC boundary.

APEX also fences `azd` and upstream generic Azure workflows: use only co-located `infra/{bicep|terraform}/{project}/azure.yaml` with `infra.path: .`; never create repo-root `azure.yaml`, `.azure/plan.md`, or invoke generic `azure-prepare`, `azure-validate`, or `azure-deploy`. Read-only `azd provision --preview` remains allowed before Step 6 for the co-located project.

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
| `/apex-health` | Verify plugin manifests, Node 26 LTS, Python 3.15 with FTS5, local `apex-mcp`, and mandatory prerequisite plugins |
| `/apex-onboard` | Add optional governance baselines, git hooks, repo hygiene, or CI IaC validation |
| `/apex-start` | Start a new APEX delivery workflow (for example `acme-emea-v2`) |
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

Pause for your approval after:

- Requirements and recorded `rubber-duck` findings.
- Architecture, deterministic `apex_cost` evidence, and architecture/cost reviews.
- Governance discovery and reconciliation.
- The IaC plan (`04-implementation-plan.md`, `iac-contract.json`) and its review findings.
- Code validation, exact preview, and L3 policy precheck (`PROCEED`), before explicitly approving Step 6 `deploy`.
- Deployment evidence, before treating the environment as verified.

Challenge 3 imports the pinned `apex-factory-coe` archetype untouched, runs a policy delta check (live into gitignored `tmp/` or offline static comparison), validates a separately named consumer Bicep copy (`infra/bicep/medfresh-consumer/`) with `az deployment sub what-if`, and generates planned-state `as-built` handover drafts (zero live Azure deployments).

## Deterministic pricing evidence

`cost-estimate-subagent` uses the deterministic 2-call `apex_cost` engine (`fetch_catalog` followed by `build_and_publish`) querying the public Azure Retail Prices API with 24-hour local caching, meter hashes, and 6-decimal rounding. `02-cost-estimate.json` is the initial target; a verified registered `COMPLETE` versioned estimate is also valid without an unversioned alias. Keep that JSON alongside `03-des-cost-estimate.md`.

Check currency, usage assumptions, and any USD-to-EUR conversion before comparing with the €500/€700 budget. Retail estimates are not actual Azure bills.

## Prompting APEX

Name the project, the current stage or artifact paths, the requested scope, and explicit boundaries.

```text
/apex-start
Project: acme-emea-v2 (Acme EMEA CoE).
Region: swedencentral. IaC tool: bicep.
Capture requirements from our scenario answers and run the review. Do not deploy.
```

To continue or inspect a specific stage:

```text
/apex-resume acme-emea-v2
Proceed with Architecture and deterministic cost estimation using the approved
agent-output/acme-emea-v2/01-requirements.md. Do not deploy resources.
```

For deployment (out of scope in this preview-only workshop), authorization must be explicit and scoped:

```text
We reviewed the current what-if preview and policy-precheck PROCEED result for
MedFresh in subscription <subscription-id>, resource group rg-medfresh-dev-swc.
We approve Step 6 deployment for this exact scope.
```

## Plugin and MCP model

Core `apex@apex-plugins` starts one offline stdio MCP server (`plugins/apex/mcp.json`) and exposes the portable `PreToolUse` guard from root `hooks.json`. The two mandatory `awesome-copilot` plugins provide official Microsoft and Azure capabilities:

| Capability | Workshop use |
|---|---|
| `apex-mcp` | 8 local tools: `apex_session`, `apex_requirements`, `apex_cost`, `apex_governance`, `apex_iac`, `apex_review`, `apex_catalog`, `apex_health` |
| `microsoft-docs@awesome-copilot` | Official Microsoft Learn search and retrieval for source verification |
| `azure@awesome-copilot` | Official Azure MCP and service skills for authorized read-only discovery, pricing fallback, and diagnostics |

Run `/apex-health` to confirm local `apex-mcp` and both prerequisite plugins are available. Do not add a legacy workspace `.vscode/mcp.json` or `.mcp.json`. `apex-diagrams@apex-plugins` enables 4K Python diagram rendering; if that optional companion is unavailable, core APEX falls back to editable Mermaid.

## Secrets and sensitive output

- Never paste credentials, access keys, connection strings, or tokens into chat.
- Use managed identities and Key Vault references.
- Review generated files and terminal output before committing.
- Rotate a credential immediately if it appears in chat, output, or Git history.

## Workshop workflow mapping

| MicroHack block | APEX workflow use |
| --- | --- |
| Kickoff Onboarding | `/apex-health`, `/apex-onboard`, pinned `apex-factory-coe` boundary |
| C1: Assess | `/apex-waf-assess` (`workflow_mode=assessment`, `source=iac`, `action_register=true`, `visual_charts=true`, five-pillar quick wins, AAC diagram, `rubber-duck`) |
| C2: Design | `/apex-start`: Step 1 (`requirements`), Step 2 (`architect`, `cost-estimate-subagent`), Step 3 (`design` 4K `dlib.py` diagram + ADR), `rubber-duck` reviews — stop after Step 3 |
| C3: Deliver | `import-coe-archetype.mjs` (pinned `apex-factory-coe`), policy delta (`tmp/` or offline static), standalone `infra/bicep/medfresh-consumer/` copy, `bicep lint`/`build`, `az deployment sub what-if`, planned-state `as-built` drafts — zero live deployment |
| C4: Win | `/apex-rfi-rfp` (`draft_audit_remediation` + `questionnaire_matrix`, `extract_pursuit_sources.py`, `audit_pursuit_skus_and_rates.py`, two-step `xlsx_ast_cache.py --verify`, `apex_cost`, `verify_pursuit_package.py`) |
| C5: Showcase | Live defense of Assess → Design → Deliver → Win + practice time saved |

Challenge 5 is a workshop presentation stage rather than a numbered APEX workflow step. Zero live Azure deployments are executed during this workshop.

## Recovery and blockers

1. Preserve the exact error and current artifacts.
2. Run `/apex-health` to verify plugin status, Node 26, Python 3.15 FTS5, local `apex-mcp`, and both mandatory prerequisite capabilities.
3. Resume the workflow rather than reinitializing or hand-editing `_meta/00-session-state.json`:

   ```text
   /apex-resume acme-emea-v2
   ```

4. Ask the facilitator when a required tool, policy, review, or deployment scope remains blocked.

## Quick reference

| Item | Location |
|---|---|
| Installed plugins | `~/.copilot/installed-plugins/` (two prerequisites plus `apex`, `apex-diagrams`, `apex-rfi-rfp`, and `apex-ops`) |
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
