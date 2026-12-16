---
title: "C1: Assess — Standalone WAF Discovery"
description: Run a standalone five-pillar Azure Well-Architected Framework assessment on FjordDirect's legacy Bicep workload using /apex-waf-assess.
sidebar:
  order: 1
  badge:
    text: 60 min
    variant: note
prev:
  link: ../
  label: Challenges Overview
next:
  link: ../challenge-2-design/
  label: "C2: Design"
---

:::note[Challenge Info]
⏱️ **60 min** · 🤖 `APEX` (`/apex-waf-assess`) · 📄 `agent-output/fjorddirect-assess/` (`02-architecture-assessment.md`, `_meta/waf-scores.json`, AAC 4K diagram, `03-cost-management-report.md`, `04-assessment-action-register.xlsx`)
:::

## Objective

- **Do now:** Assess **FjordDirect's** legacy Bicep workload in your own workshop repository without deploying anything to Azure.
- **Input:** `starter-kit/fjorddirect-legacy/main.bicep` copied from your sibling `apex-microhack` clone.
- **Output:** Accepted assessment bundle under `agent-output/fjorddirect-assess/` with 5-pillar WAF posture metrics, quick wins, AAC-style 4K diagram, retail cost charts, and prioritized `.xlsx` Action Register.
- **Ready to move on:** Explicit read-only scope (`source: iac`, `action_register: true`, `visual_charts: true`), blocking `rubber-duck` findings resolved in the report, top 3 Week-1 quick wins selected, and final bundle accepted.
- **Next:** C2 shifts to authoring Acme's reusable EMEA CoE offering through APEX Steps 1–3.

## The Business Challenge

**FjordDirect** (Stockholm, Sweden) engaged **Acme Cloud Practice** for pre-modernization discovery on an undocumented Azure cold-chain logistics workload defined in a single legacy Bicep file. Instead of spending days writing manual findings and redrawing diagrams, you use `/apex-waf-assess` to produce a five-pillar WAF posture review, AAC architecture diagram, retail cost-driver charts, and a prioritized Excel action register in under an hour.

## Your Tasks

1. **Copy the seeded legacy workload (~5 min).** From the root of your `acme-workshop` repository, copy `starter-kit/fjorddirect-legacy/` from your sibling `apex-microhack` clone (with a destination guard so re-running never creates a nested subfolder):

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   mkdir -p imported
   test ! -e imported/fjorddirect-legacy && cp -r ../apex-microhack/starter-kit/fjorddirect-legacy imported/fjorddirect-legacy
   test -f imported/fjorddirect-legacy/main.bicep && echo "Verified imported/fjorddirect-legacy/main.bicep"
   ```

   **Windows (`pwsh` 7+):**

   ```powershell
   New-Item -ItemType Directory -Force imported | Out-Null
   if (-not (Test-Path "imported\fjorddirect-legacy")) {
     Copy-Item -Recurse "C:\repos\apex-microhack\starter-kit\fjorddirect-legacy" "imported\fjorddirect-legacy"
   }
   Test-Path "imported\fjorddirect-legacy\main.bicep"
   ```

2. **Launch `/apex-waf-assess` with explicit IaC-only scope (~10 min).** Select `APEX` in Copilot and invoke `/apex-waf-assess` for project `fjorddirect-assess` with **`action_register: true`** and **`visual_charts: true`** (the Action Register defaults to `false` for IaC-only runs unless requested):

   ```text
   /apex-waf-assess
   Project: fjorddirect-assess
   Scenario: evidence_only
   Source: iac (imported/fjorddirect-legacy/main.bicep)
   Options: action_register: true, visual_charts: true
   Read-only scope only. Label all cost figures as retail estimates or evidence gaps.
   ```

3. **Inspect deterministic outputs (~20 min).** Verify the generated bundle under `agent-output/fjorddirect-assess/`:
   - `02-architecture-assessment.md` and deterministic `_meta/waf-scores.json` *(note: WAF pillar percentages are Azure workload posture metrics, not student scoring)*.
   - Five-pillar quick wins surfaced in the assessment and Action Register.
   - Existing-state Azure Architecture Center (AAC) diagram validated by `validate-assessment-diagram.py`.
   - `03-cost-management-report.md` and visual charts (`assets/02-waf-posture.png`, `assets/03-cost-drivers.png`), with every figure explicitly labeled as a **retail estimate or evidence gap** (never observed Azure spend).
   - `04-assessment-action-register.md` and `assets/04-assessment-action-register.xlsx`.

4. **Resolve review findings and accept the bundle (~20 min).** Resolve blocking `rubber-duck` findings **in the assessment bundle** (record workload fixes as recommended actions — never edit the read-only legacy Bicep source), select your **top 3 Week-1 quick wins** (for example disabling Storage public blob access + enforcing TLS 1.2, moving SQL to Microsoft Entra-only auth, switching Key Vault to RBAC), and record final bundle acceptance.

5. **Optional stretch (~5 min).** Export the Microsoft WAF/WARP CSV into `assets/04-microsoft-waf-review-export.csv` (unknown items remain unknown; pass `--template <Microsoft-WAF.csv>` only if using a custom portal export template):

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   PLUGIN_ROOT="${PLUGIN_ROOT:-$HOME/.copilot/installed-plugins/apex-plugins/apex}"
   node "$PLUGIN_ROOT/server/scripts/export-waf-review-csv.mjs" \
     --project-dir agent-output/fjorddirect-assess \
     --out agent-output/fjorddirect-assess/assets/04-microsoft-waf-review-export.csv
   ```

   **Windows (`pwsh` 7+):**

   ```powershell
   $PLUGIN_ROOT = Join-Path $HOME ".copilot\installed-plugins\apex-plugins\apex"
   node "$PLUGIN_ROOT\server\scripts\export-waf-review-csv.mjs" --project-dir agent-output/fjorddirect-assess --out agent-output/fjorddirect-assess/assets/04-microsoft-waf-review-export.csv
   ```

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Scope & honesty | IaC intent is separated from live verification; missing data is marked unknown | Assessment scope receipt + explicit evidence gaps |
| Five-pillar coverage | All five WAF pillars and quick wins are evaluated deterministically | `_meta/waf-scores.json` + `02-architecture-assessment.md` |
| Visual clarity | AAC diagram and posture/cost charts render cleanly | Validated diagram + PNG/SVG charts |
| Actionability | Prioritized Excel action register identifies top 3 Week-1 quick wins | `04-assessment-action-register.xlsx` + accepted bundle |

## Watch Out

- Do not forget `action_register: true` in your IaC-only scope request—otherwise the `.xlsx` register is skipped by default.
- Do not edit `imported/fjorddirect-legacy/main.bicep`; remediation steps belong in the Action Register, not the read-only assessment input.
- Never report IaC retail estimates as observed Azure billed spend; missing cost evidence is unknown, not `$0.00`.
- Standalone assessment is **terminal**—do not advance `fjorddirect-assess` into Governance, IaC planning, CodeGen, or deployment.
