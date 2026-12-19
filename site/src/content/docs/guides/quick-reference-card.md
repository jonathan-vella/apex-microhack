---
title: Quick Reference Card
description: At-a-glance reference card for individual participants — schedule, APEX commands, OS-safe CLI snippets, and security guardrails
sidebar:
  order: 3
---

> **Print this page** (Ctrl+P → Save as PDF or print double-sided). Optimized for A4 paper and narrow screens.

---

## Key Actions at a Glance

1. **Before the event** → Clone `apex-microhack` and your private `acme-workshop` side by side, verify [Participation Gate](../../getting-started/setup/#participation-gate), and seed [Azure Policies](../../getting-started/setup/#azure-policy-setup) on your dedicated sandbox subscription (30+ min before C3, or use C3's offline route).
2. **Kickoff (09:00–09:45)** → Complete [Kickoff Onboarding](../../getting-started/setup/#kickoff-onboarding) (`/apex-health`, `/apex-onboard`, `agent-output/**/tmp/` gitignore, manual-effort baseline).
3. **4 Partner Motions** → **C1 Assess** (`/apex-waf-assess`), **C2 Design** (`/apex-start` Steps 1–3), **C3 Deliver** (CoE import + `what-if` + planned-state `as-built`), **C4 Win** (`/apex-rfi-rfp`).
4. **Wrap-up (16:30–17:00)** → Run `Remove-GovernancePolicies.ps1` on your dedicated sandbox subscription (or confirm your facilitator removed them on organizer-vended subscriptions). Zero Azure resource groups were deployed.

---

## Hackathon Schedule (1 Day · Individual · Preview-Only)

| Time | Block | Duration | Focus |
| --- | --- | --- | --- |
| 09:00-09:45 | **Kickoff Onboarding** | 45 min | `/apex-health`, `/apex-onboard`, CoE demo, manual baseline |
| 09:45-10:45 | **C1: Assess** | 60 min | **FjordDirect** (Stockholm) standalone WAF assessment |
| 10:45-11:45 | **C2: Design** | 60 min | **Acme EMEA** CoE reusable offering (Steps 1–3) |
| 11:45-12:30 | 🍽️ Lunch | 45 min | Break |
| 12:30-14:00 | **C3: Deliver** | 90 min | **MedFresh** (Madrid & Lisbon) CoE adapt, `what-if` & handover drafts |
| 14:00-14:15 | ☕ Break | 15 min | Break & checkpoint |
| 14:15-15:15 | **C4: Win** | 60 min | **SkandiaMart** (Copenhagen/Frankfurt/Dubai) RFI/RFP audit |
| 15:15-15:30 | 🎯 Prep | 15 min | Write `acme-practice-readout.md` & stage 4 artifacts |
| 15:30-16:30 | **C5: Showcase** | 60 min | Practice Readout & Cohort Debrief |
| 16:30-17:00 | Wrap-up | 30 min | Retrospective & dedicated sandbox policy cleanup |

---

## APEX Slash Commands

| Slash command | Purpose | Block |
| --- | --- | --- |
| `/apex-health` | Verify plugins, Node 26, Python 3.15 FTS5, local `apex-mcp`, and prerequisite capabilities | Kickoff |
| `/apex-onboard` | Configure `.apex/defaults.json`, `lefthook.yml`, advisory hooks, and PR CI validation | Kickoff |
| `/apex-waf-assess` | Standalone 5-pillar WAF assessment (`source=iac`, `action_register: true`, `visual_charts: true`) | C1 |
| `/apex-start` / `/apex-resume` | Start or resume gated delivery Steps 1–3 (`requirements`, `architect` + `apex_cost`, `design`) | C2 |
| `/apex-rfi-rfp` | Forensic bid audit slice + cited compliance matrix (`questionnaire_matrix`) | C4 |

**Advisory guard**: the Agent Plugins 1.1.0 root hook runs `pretool-guard.mjs` for direct mutating `az`/`azd`/`terraform` command strings when Step 6 is inactive. Copilot CLI and Copilot App execute the same policy safely, including when compatibility paths invoke it twice. It is not an Azure RBAC firewall. Zero live deployments occur in this workshop.

---

## Essential CLI Commands

Install the two mandatory prerequisites and all four APEX `v1.9.0` packages with Copilot CLI `>=1.0.128`.

Fresh installation:

```bash
copilot plugin install microsoft-docs@awesome-copilot
copilot plugin install azure@awesome-copilot
copilot plugin marketplace add jonathan-vella/apex-plugins
copilot plugin install apex@apex-plugins
copilot plugin install apex-diagrams@apex-plugins
copilot plugin install apex-rfi-rfp@apex-plugins
copilot plugin install apex-ops@apex-plugins
```

Existing installation (updates every installed plugin):

```bash
copilot plugin marketplace update
copilot plugin update --all
copilot plugin list
```

This updates all four APEX packages and the mandatory `awesome-copilot` prerequisites together with any other installed Copilot CLI plugins. It is not an APEX-only command. Use `copilot plugin list` to verify the installed packages and versions.

**macOS / Linux / Dev Container (Bash):**

```bash
az account show --query name -o tsv
bicep --version
python3 -c "import openpyxl; print(openpyxl.__version__)"

# C3: Import pinned CoE Master Archetype from sibling apex-microhack clone
node "../apex-microhack/scripts/import-coe-archetype.mjs" --target .

# C3: Validate & preview adapted MedFresh consumer Bicep (never run create!)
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
az account show --query name -o tsv
bicep --version
python -c "import openpyxl; print(openpyxl.__version__)"

# C3: Import pinned CoE Master Archetype from sibling apex-microhack clone
node "C:\repos\apex-microhack\scripts\import-coe-archetype.mjs" --target .

# C3: Validate & preview adapted MedFresh consumer Bicep (never run create!)
bicep lint infra/bicep/medfresh-consumer/main.bicep
bicep build infra/bicep/medfresh-consumer/main.bicep --stdout | Out-Null
if ($LASTEXITCODE -ne 0) { throw "Bicep build failed" }
az deployment sub what-if --name "medfresh-whatif-01" --location swedencentral --template-file infra/bicep/medfresh-consumer/main.bicep --parameters infra/bicep/medfresh-consumer/main.bicepparam
```

---

## Expected Outputs

| Block | Input | Output |
| --- | --- | --- |
| **C1: Assess** | `starter-kit/fjorddirect-legacy/` | `02-architecture-assessment.md`, `_meta/waf-scores.json`, AAC diagram, cost charts, `04-assessment-action-register.xlsx` |
| **C2: Design** | Acme EMEA v2 brief & baseline | Approved `01-requirements.md`, `02-architecture-assessment.md`, `COMPLETE` `apex_cost` JSON, 4K `dlib.py` diagram, ADR (stop after Step 3) |
| **C3: Deliver** | Pinned `apex-factory-coe` + `medfresh-consumer-template` | Untouched `university/`, policy delta, `infra/bicep/medfresh-consumer/`, `06-preview-summary.md`, planned-state `07-operations-runbook.md` + 1 `07-*.md` |
| **C4: Win** | `starter-kit/skandiamart-rfp/` (in `source/`) | `_meta/source-manifest.json` + audit JSONs, `pursuit-changelog-bridge.md`, `pursuit-compliance-matrix.md`, 5-H2 `README.md` |
| **C5: Showcase** | All C1–C4 artifacts + Kickoff baseline | `agent-output/acme-practice-readout.md` + lightning readout / cohort debrief |

---

## Security Baseline & Guardrails

- [ ] One dedicated non-production/sandbox subscription per student (shared subscriptions out of scope)
- [ ] `supportsHttpsTrafficOnly: true`, `minimumTlsVersion: 'TLS1_2'`, `allowBlobPublicAccess: false`
- [ ] `enableRbacAuthorization: true` + `enablePurgeProtection: true` (Key Vault baseline)
- [ ] `httpsOnly: true` (App Service) + Managed Identity (no connection strings / SQL passwords)
- [ ] Required `Environment` and `Project` tags on every resource
- [ ] Keep `agent-output/university/` untouched; keep `agent-output/**/tmp/` gitignored
- [ ] Label C3 `as-built` outputs accurately (`what-if analyzed`, `unanalyzed nested resource`, or `compile-validated only`)
