---
title: Quick Reference Card
description: At-a-glance reference card for challenges, APEX commands, naming, and security baselines
sidebar:
  order: 3
---

> **Print this page** (Ctrl+P → Save as PDF or print double-sided). Optimized for A4 paper and narrow screens.

---

## Key Actions at a Glance

1. **Before the event** → Run the [Participation Gate](../../getting-started/setup/#participation-gate) and confirm `openpyxl` is installed
2. **Kickoff (09:00–09:45)** → Complete [Kickoff & Onboarding](../../getting-started/setup/#kickoff-onboarding) (`/apex-health` + `/apex-onboard`)
3. **4 Partner Motions** → **C1 Assess** (`/apex-waf-assess`), **C2 Design** (`/apex-start` Steps 1–3), **C3 Deliver** (CoE import + `what-if` + planned-state `as-built`), **C4 Win** (`/apex-rfi-rfp`)
4. **End of day** → Facilitators remove `microhack-*` policies (`Remove-GovernancePolicies.ps1`); zero workshop resource groups were deployed

---

## Hackathon Schedule (1 Day · Preview-Only)

| Time | Block | Duration | Focus |
| --- | --- | --- | --- |
| 09:00-09:45 | **Kickoff & Onboarding** | 45 min | `/apex-health`, `/apex-onboard`, CoE demo |
| 09:45-10:45 | **C1: Assess** | 60 min | **FjordDirect** (Stockholm) standalone WAF assessment |
| 10:45-11:45 | **C2: Design** | 60 min | **Acme EMEA** CoE reusable offering (Steps 1–3) |
| 11:45-12:30 | 🍽️ Lunch | 45 min | Break |
| 12:30-14:00 | **C3: Deliver** | 90 min | **MedFresh** (Madrid & Lisbon) CoE adapt, `what-if` & handover drafts |
| 14:00-14:15 | ☕ Break | 15 min | Break & checkpoint |
| 14:15-15:15 | **C4: Win** | 60 min | **SkandiaMart** (Copenhagen/Frankfurt/Dubai) RFI/RFP audit |
| 15:15-15:30 | 🎯 Prep | 15 min | Stage 4 visuals |
| 15:30-16:30 | **C5: Showcase** | 60 min | Executive & Practice Review |
| 16:30-17:00 | Wrap-up | 30 min | Retrospective & facilitator policy cleanup |

---

## APEX Slash Commands & Hidden Specialists

| Slash command | Purpose | Block |
| --- | --- | --- |
| `/apex-health` | Verify plugin, Node 26, Python 3.15 FTS5, `openpyxl`, `apex-mcp`, and `apex-azure-mcp` | Kickoff |
| `/apex-onboard` | Configure `.apex/defaults.json`, `lefthook.yml`, advisory hooks, and PR CI validation | Kickoff |
| `/apex-waf-assess` | Standalone 5-pillar WAF assessment (`source=iac`, `action_register: true`, `visual_charts: true`) | C1 |
| `/apex-start` / `/apex-resume` | Start or resume gated delivery Steps 1–3 (`requirements`, `architect` + `apex_cost`, `design`) | C2 |
| `/apex-rfi-rfp` | Forensic bid audit (`draft_audit_remediation`) and cited compliance matrix (`questionnaire_matrix`) | C4 |

**Safety guard**: `pretool-guard.mjs` blocks mutating `az`, `azd`, and `terraform` commands in APEX workspaces without explicit human Step 6 approval. Zero live deployments occur in this workshop.

---

## Essential CLI Commands

```bash
az account show --query name -o tsv
bicep --version
python3 -c "import openpyxl; print(openpyxl.__version__)"

# C3: Import pinned CoE Master Archetype from your cloned apex-microhack repo
node "<path-to-apex-microhack>/scripts/import-coe-archetype.mjs" --target .

# Validate adapted MedFresh consumer Bicep
bicep lint infra/bicep/medfresh-consumer/main.bicep
bicep build infra/bicep/medfresh-consumer/main.bicep --stdout > /dev/null

# Preview-only what-if (never run create or azd provision!)
az deployment sub what-if \
  --location swedencentral \
  --template-file infra/bicep/medfresh-consumer/main.bicep \
  --parameters infra/bicep/medfresh-consumer/main.bicepparam
```

---

## Expected Outputs

| Block | Input | Output |
| --- | --- | --- |
| **C1: Assess** | `starter-kit/fjorddirect-legacy/` | `02-architecture-assessment.md`, `_meta/waf-scores.json`, AAC diagram, cost charts, `04-assessment-action-register.xlsx` |
| **C2: Design** | Acme EMEA v2 brief | Approved `01-requirements.md`, `02-architecture-assessment.md`, `COMPLETE` `apex_cost` JSON, 4K `dlib.py` diagram, ADR (stop after Step 3) |
| **C3: Deliver** | Pinned `apex-factory-coe` + `medfresh-consumer-template` | Untouched `university/`, policy delta, `infra/bicep/medfresh-consumer/`, `06-preview-summary.md`, planned-state `07-operations-runbook.md` + 1 `07-*.md` |
| **C4: Win** | `starter-kit/skandiamart-rfp/` | `source-manifest.json`, SKU/bundle + two-step `xlsx_ast_cache.py` audits, `pursuit-changelog-bridge.md`, `pursuit-compliance-matrix.md` |
| **C5: Showcase** | All C1–C4 artifacts | Live walkthrough & Q&A across Assess → Design → Deliver → Win |

---

## Security Baseline & Guardrails

- [ ] `supportsHttpsTrafficOnly: true`, `minimumTlsVersion: 'TLS1_2'`, `allowBlobPublicAccess: false`
- [ ] `enableRbacAuthorization: true` + `enablePurgeProtection: true` (Key Vault)
- [ ] `httpsOnly: true` (App Service) + Managed Identity (no connection strings / SQL passwords)
- [ ] Required `Environment` and `Project` tags on every resource
- [ ] Keep `agent-output/university/` untouched; keep `agent-output/**/tmp/` gitignored
- [ ] Label C3 `as-built` outputs as **planned / preview-verified (not live-deployed)**
