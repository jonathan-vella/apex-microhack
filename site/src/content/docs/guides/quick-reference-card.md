---
title: Quick Reference Card
description: At-a-glance reference card for challenges, scoring, agents, and key commands
sidebar:
  order: 3

---

> **Print this page** (Ctrl+P → Save as PDF or print double-sided). Optimized for A4 paper and narrow screens.

---

## Key Actions at a Glance

1. **Before the event** → Run the [Participation Gate](../../getting-started/setup/#participation-gate) and confirm `openpyxl` is installed
2. **First 10 minutes** → Open your clean workshop repo (local host or minimal Dev Container) and run `/apex-health`
3. **APEX modes** → Use `/apex-onboard` (C1), `/apex-waf-assess` (C2), `/apex-start` Steps 1–3 (C3), CoE import + `what-if` preview (C4), `/apex-rfi-rfp` (C5), and planned-state `as-built` drafts (C6)
4. **End of day** → Facilitators remove `microhack-*` policies (`Remove-GovernancePolicies.ps1`); zero workshop resource groups were deployed

---

## Hackathon Schedule (1 Day)

| Time        | Challenge       | Duration | Points |
| ----------- | --------------- | -------- | ------ |
| 09:00-09:45 | Kickoff & Demo  | 45 min   | —      |
| 09:45-10:20 | **Challenge 1** | 35 min   | 10     |
| 10:20-11:10 | **Challenge 2** | 50 min   | 20     |
| 11:10-12:00 | **Challenge 3** | 50 min   | 20     |
| 12:00-12:45 | 🍽️ Lunch        | 45 min   | —      |
| 12:45-13:45 | **Challenge 4** | 60 min   | 25     |
| 13:45-14:00 | ☕ Break        | 15 min   | —      |
| 14:00-15:00 | **Challenge 5** | 60 min   | 15     |
| 15:00-15:30 | **Challenge 6** | 30 min   | 5      |
| 15:30-16:40 | **Challenge 7** | 70 min   | 10     |
| 16:40-17:00 | Wrap-up         | 20 min   | —      |

**Total Points**: 105 base + 20 bonus = 125 max

## Scoring & Leaderboard

| Method              | How                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------ |
| **Rubric scoring**  | All scoring is manual. Facilitators review team artifacts and preview evidence against the rubric. |
| **Leaderboard**     | Use your facilitator worksheet or HackerBoard instance if your event package includes one         |
| **Tooling**         | Optional: record rubric-based totals in HackerBoard when available (it does not calculate scores automatically) |
| **Rubric**          | Scoring Rubric (available from facilitator) — single source of truth for points |

---

## Keyboard Shortcuts

| Shortcut       | Action                        |
| -------------- | ----------------------------- |
| `Ctrl+Alt+I`   | Open Chat view                |
| `Ctrl+Shift+I` | Switch to Agent mode          |
| `Ctrl+I`       | Inline chat (editor/terminal) |
| `Ctrl+N`       | New chat session              |
| `Ctrl+Alt+.`   | Model picker                  |
| `Tab`          | Accept suggestion             |
| `Escape`       | Dismiss suggestion            |

---

## APEX Agents and Slash Commands

Select `APEX` in Copilot Chat, Copilot CLI, or Copilot App. `APEX` is the single visible orchestrator; it dispatches 12 hidden specialists and built-in `rubber-duck` reviews while pausing at every human gate.

| Slash command | Purpose | Challenges |
| --- | --- | --- |
| `/apex-health` | Verify plugin, Node 26, Python 3.15 FTS5, `openpyxl`, `apex-mcp`, and `apex-azure-mcp` | Kickoff, C1 |
| `/apex-onboard` | Configure `.apex/defaults.json`, `lefthook.yml`, advisory hooks, and PR CI validation | C1 |
| `/apex-waf-assess` | Standalone 5-pillar WAF assessment (`source=iac`, `action_register: true`, `visual_charts: true`) | C2 |
| `/apex-start` / `/apex-resume` | Start or resume gated delivery Steps 1–3 (`requirements`, `architect` + `apex_cost`, `design`) | C3 |
| `/apex-rfi-rfp` | Forensic bid audit (`draft_audit_remediation`) and cited compliance matrix (`questionnaire_matrix`) | C5 |

| Hidden specialist | Purpose | Challenges |
| --- | --- | --- |
| **requirements** | Capture requirements and initial SKU evidence | C3 |
| **architect** + **cost-estimate-subagent** | WAF assessment and deterministic `apex_cost` retail estimate | C2, C3, C5 |
| **design** | 4K AAC Python architecture diagrams (`dlib.py`) and ADRs | C2, C3 |
| **governance** (`apex-azure-governance-discovery`) | Live subscription policy delta into gitignored `tmp/` | C4 |
| **as-built** | Planned-state draft/gap operational docs from adapted C4 consumer Bicep | C6 |

**Safety guard**: `pretool-guard.mjs` blocks mutating `az`, `azd`, and `terraform` commands in APEX workspaces without explicit human Step 6 approval. Zero live deployments occur in this workshop.

**Resume**: Use `/apex-resume <project>` after a pause or in a new chat session. Never hand-edit `_meta/00-session-state.json`.

---

## Chat Features

| Feature             | How to Use                                 |
| ------------------- | ------------------------------------------ |
| **Context**         | `#file`, `#folder`, `#symbol`, drag & drop |
| **Codebase search** | `#codebase` in prompt                      |
| **Fetch web page**  | `#fetch url`                               |
| **Workspace**       | `@workspace` for workspace questions       |
| **Terminal**        | `@terminal` for shell help                 |
| **Slash commands**  | `/fix`, `/explain`, `/tests`, `/doc`       |

---

## Essential CLI Commands

Zero live Azure deployments occur during this workshop. Use the read-only,
local validation, CoE import, and `what-if` preview commands below. Preview
permissions allow `az deployment sub what-if`, not deploying resources.

```bash
az account show --query name -o tsv
bicep --version
python3 -c "import openpyxl; print(openpyxl.__version__)"

# Challenge 4: Import pinned CoE Master Archetype from your cloned apex-microhack repo
node "<path-to-apex-microhack>/scripts/import-coe-archetype.mjs" --target .

# Validate adapted consumer Bicep
bicep lint infra/bicep/freshconnect-consumer/main.bicep
bicep build infra/bicep/freshconnect-consumer/main.bicep --stdout > /dev/null

# Preview-only what-if (never run create or azd provision!)
az deployment sub what-if \
  --location swedencentral \
  --template-file infra/bicep/freshconnect-consumer/main.bicep \
  --parameters infra/bicep/freshconnect-consumer/main.bicepparam
```

At wrap-up, facilitators run `Remove-GovernancePolicies.ps1` to remove `microhack-*` policies. No workshop resource groups are created.

---

## Bonus Targets (+20 max)

| Enhancement | Points | What to prove |
| --- | --- | --- |
| WAF / WARP CSV Export | +5 | `assets/04-microsoft-waf-review-export.csv` from `export-waf-review-csv.mjs` (C2) |
| AI Gateway / Foundry CoE Extension | +5 | AI Order-Triage extension designed, priced, and diagrammed in C3 |
| Private Endpoints in Preview | +5 | Local VNet + Private Endpoint adapted cleanly in `freshconnect-consumer` preview (C4) |
| Clean Rebuilt RFP Workbook | +5 | Rebuilt `.xlsx` passing `xlsx_ast_cache.py --verify` with zero errors (C5) |

---

## Expected Outputs

| Challenge | Input evidence | Output evidence | Next action |
| --- | --- | --- | --- |
| 1 | Clean repo + brief | `.apex/defaults.json`, `lefthook.yml`, `.github/hooks/`, `.gitignore` (`agent-output/**/tmp/`), `coe-onboarding-notes.md` | C2: WAF Assessment |
| 2 | `starter-kit/fjorddirect-legacy/` | `02-architecture-assessment.md`, `_meta/waf-scores.json`, AAC diagram, cost charts, `04-assessment-action-register.xlsx` | C3: CoE Authoring |
| 3 | FreshConnect v2 brief | Approved `01-requirements.md`, `02-architecture-assessment.md`, `COMPLETE` `apex_cost` JSON, 4K `dlib.py` diagram, ADR (stop after Step 3) | C4: Consumer Preview |
| 4 | Pinned `apex-factory-coe` + consumer starter | Untouched `university/`, `tmp/` governance delta, `infra/bicep/freshconnect-consumer/`, `06-preview-summary.md` | C5: RFI/RFP Pursuit |
| 5 | `starter-kit/skandiamart-rfp/` | `source-manifest.json`, SKU/bundle + two-step `xlsx_ast_cache.py` audits, `pursuit-changelog-bridge.md`, `pursuit-compliance-matrix.md` | C6: As-Built Drafts |
| 6 | C4 consumer Bicep + preview summary | Planned-state `07-operations-runbook.md` + 1 stakeholder `07-*.md` draft (explicitly labeled planned/unobserved) | C7: Showcase |
| 7 | All C1–C6 artifacts | 7-minute live executive pitch + 5-minute Q&A | Wrap-up |

## Artifact Handoff Contract

- Check the required inputs and current review evidence before continuing with an owner.
- Save each artifact at the expected path and keep machine-readable sidecars with their Markdown artifact.
- For pricing, `02-cost-estimate.json` is the initial target; a current registered, validated `COMPLETE` versioned result is valid without an unversioned alias. Record source, currency, usage, and conversion assumptions.
- Resolve blocking independent findings and verify fresh recorded evidence before approval.
- Reopen affected work after material changes; preserve review history and obtain the required renewed approvals.
- Keep validation and previews separate from scoped deployment authorization.
- Name assumptions, failures, and verification limits clearly.
- Leave usable evidence for the next challenge, not a successful-looking chat response alone.

## Prompt Recipe

Use this short recipe when a challenge page tells you to prompt an agent:

```text
Goal: [artifact or decision]
Context: [FreshConnect facts + prior artifact path]
Decisions now: [2-4 key trade-offs]
Return: [file name, format, and evidence required]
```

## Mermaid & ADR Conventions

- Mermaid diagrams should show the services, data flow, boundaries, and failure or
  handoff path that matters for the challenge.
- C3 Mermaid workflow diagrams should show delegation, independent review, team gates, and return paths.
- Optional rendered Azure architecture diagrams use `apex-python-diagrams` with `.py`, editable `.svg`, and `.png` outputs; they are distinct from the Mermaid workflow.
- ADRs should always cover `Context`, `Decision`, `Consequences`, and `Alternatives`.
- Keep diagrams readable enough to present in Challenge 7 without rework.

## Offline Compile-Only Fallback Rules

- Use the offline compile-only fallback in Challenge 4 if your account lacks live `what-if` RBAC (`Microsoft.Resources/deployments/*` + resource permissions).
- Record passing `bicep lint` and `bicep build` output alongside the exact RBAC gap.
- Never claim a live `what-if` preview succeeded when running offline.

---

## Pro Tips

**Challenge 3 — Mermaid Flowcharts:**

````markdown
```mermaid
%%{init: {'theme':'neutral'}}%%
flowchart TD
    A[Orchestrator] --> B[Owner task]
    B --> C[Independent review]
    C -->|Findings to resolve| B
    C -->|Recorded, current evidence| D{Team gate}
    D -->|Continue| E[Next owner]
    D -->|Pause| F[Resume later]
    D -->|Revise| B
```
````

Deployment still requires a current preview and separate scoped authorization.

**Challenge 3 — ADR Template:**

```markdown
# ADR: FreshConnect v2 Capability Extension

## Context

[Business trigger, EU GDPR, €700/month budget ceiling]

## Decision

[Chosen DR or AI Gateway extension approach]

## Consequences

[Cost, complexity, operational impact, rejected alternatives]
```

**Challenge 6 — Planned-State Documentation Prompts:**

- "Generate planned-state `07-operations-runbook.md` from `infra/bicep/freshconnect-consumer/` and `06-preview-summary.md`, explicitly labeling planned vs. unobserved state"
- "Generate planned-state `07-design-document.md` or `07-backup-dr-plan.md` with post-deployment verification gaps"

---

## Naming Conventions

| Resource    | Pattern                        | Max |
| ----------- | ------------------------------ | --- |
| Key Vault   | `kv-{project}-{suffix}`        | 24  |
| Storage     | `st{project}{suffix}`          | 24  |
| SQL Server  | `sql-{project}-{suffix}`       | 63  |
| App Service | `app-{project}-{suffix}`       | 60  |

---

## Security Checklist

- [ ] `supportsHttpsTrafficOnly: true`
- [ ] `minimumTlsVersion: 'TLS1_2'`
- [ ] `allowBlobPublicAccess: false`
- [ ] `enableRbacAuthorization: true` + `enablePurgeProtection: true` (Key Vault)
- [ ] `httpsOnly: true` (App Service) + Managed Identity
- [ ] Required `Environment` and `Project` tags on every resource

---

## Budget Guide

| Scope | Budget Ceiling | Region |
| --- | --- | --- |
| FreshConnect MVP Baseline | ~€500/month | `swedencentral` |
| C3 v2 Capability Extension | ~€700/month | `swedencentral` (+ `germanywestcentral` for DR track) |

---

## Help

| Problem | Solution |
| --- | --- |
| Agent not responding | Run `/apex-health` and check Copilot target/model |
| Bicep won't compile | Run `bicep lint` and `bicep build` on `infra/bicep/freshconnect-consumer/main.bicep` |
| Missing `what-if` RBAC in C4 | Use the explicitly labeled offline compile-only fallback |
| `openpyxl` missing in C5 | Run `python3 -m pip install openpyxl` or use `.devcontainer/` |

---

**Team**: **\*\*\*\***\_**\*\*\*\*** **Score**: **\_**/125
