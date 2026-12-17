---
title: "C4: Win — RFI/RFP Audit & Compliance Response"
description: Audit an inherited partner bid workbook and answer SkandiaMart's pan-EMEA GDPR and Azure RFI using /apex-rfi-rfp.
sidebar:
  order: 4
  badge:
    text: 60 min
    variant: caution
prev:
  link: ../challenge-3-deliver/
  label: "C3: Deliver"
next:
  link: ../challenge-5-showcase/
  label: "C5: Showcase"
---

:::note[Challenge Info]
⏱️ **60 min** · 🤖 `/apex-rfi-rfp` (forensic audit slice + `questionnaire_matrix`, `cost-estimate-subagent`) · 📄 `agent-output/skandiamart-rfp/` (`_meta/`, `pursuit-changelog-bridge.md`, `pursuit-compliance-matrix.md`, `README.md`)
:::

## Objective

- **Do now:** Forensically audit an inherited **SkandiaMart** bid workbook and companion pricing fixtures, then produce a source-verified RFI compliance matrix and Keep-vs-Discard reconciliation bridge *(scoped as a forensic audit slice + `questionnaire_matrix`; rebuilding a clean `.xlsx` workbook is an optional stretch)*.
- **Input:** `starter-kit/skandiamart-rfp/` copied read-only into `agent-output/skandiamart-rfp/source/`.
- **Output:** Verified pursuit package under `agent-output/skandiamart-rfp/` with saved audit JSON reports, reconciliation bridge, 12-clause compliance matrix, and 5-H2 `README.md`.
- **Ready to move on:** Immutable SHA-256 `source-manifest.json`, saved SKU/bundle + two-step Excel AST audit JSONs, `pursuit-changelog-bridge.md`, cited `SM-01`–`SM-12` answers in `pursuit-compliance-matrix.md`, and structural `verify_pursuit_package.py` PASS.
- **Next:** C5 compiles your 1-page Practice Readout comparing manual effort vs. actual workshop time.

## The Business Challenge

**SkandiaMart**, a pan-EMEA retail group operating across **Copenhagen, Frankfurt, and Dubai**, issued an urgent 12-clause cloud & GDPR RFI (`SM-RFI-2026-042`) alongside an inherited partner draft workbook (`skandiamart-draft-boq.xlsx`). As **Acme's Bid Desk / Pre-Sales consultant** (`partner_prime_bidder`), submitting the draft as-is would disqualify the bid: it contains retiring SKUs, a `DevTestConsumption` rate, `$0.00`-masked partner services, unrequested active-active multi-region bloat, missing Excel formula `<v>` caches, and an Office-repair-triggering `>255`-character footer.

## Your Tasks

1. **Set `$PLUGIN_ROOT` and freeze read-only sources (~8 min).** Copy `starter-kit/skandiamart-rfp/source/` (`.md` + `.xlsx`) into `agent-output/skandiamart-rfp/source/` and `starter-kit/skandiamart-rfp/fixtures/` (companion `.json` audit inputs) into `agent-output/skandiamart-rfp/_meta/fixtures/`, then hash `source/` with `--root agent-output/skandiamart-rfp` so `source-manifest.json` paths match `verify_pursuit_package.py` without manual edits:

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   PLUGIN_ROOT="${PLUGIN_ROOT:-$HOME/.copilot/installed-plugins/apex-plugins/apex-rfi-rfp}"
   test -f "$PLUGIN_ROOT/skills/apex-rfi-rfp/scripts/verify_pursuit_package.py" && echo "Plugin scripts verified"

   mkdir -p agent-output/skandiamart-rfp/_meta
   test ! -e agent-output/skandiamart-rfp/source && cp -r ../apex-microhack/starter-kit/skandiamart-rfp/source agent-output/skandiamart-rfp/source
   test ! -e agent-output/skandiamart-rfp/_meta/fixtures && cp -r ../apex-microhack/starter-kit/skandiamart-rfp/fixtures agent-output/skandiamart-rfp/_meta/fixtures

   python3 "$PLUGIN_ROOT/skills/apex-rfi-rfp/scripts/extract_pursuit_sources.py" \
     --source-dir agent-output/skandiamart-rfp/source \
     --root agent-output/skandiamart-rfp \
     --manifest-out agent-output/skandiamart-rfp/_meta/source-manifest.json \
     --markdown-out agent-output/skandiamart-rfp/_meta/extracted-sources.md
   ```

   **Windows (`pwsh` 7+ — uses `python`, not the `python3` Store alias):**

   ```powershell
   $PLUGIN_ROOT = Join-Path $HOME ".copilot\installed-plugins\apex-plugins\apex-rfi-rfp"
   Test-Path "$PLUGIN_ROOT\skills\apex-rfi-rfp\scripts\verify_pursuit_package.py"

   New-Item -ItemType Directory -Force agent-output\skandiamart-rfp\_meta | Out-Null
   if (-not (Test-Path "agent-output\skandiamart-rfp\source")) {
     Copy-Item -Recurse "C:\repos\apex-microhack\starter-kit\skandiamart-rfp\source" "agent-output\skandiamart-rfp\source"
   }
   if (-not (Test-Path "agent-output\skandiamart-rfp\_meta\fixtures")) {
     Copy-Item -Recurse "C:\repos\apex-microhack\starter-kit\skandiamart-rfp\fixtures" "agent-output\skandiamart-rfp\_meta\fixtures"
   }

   python "$PLUGIN_ROOT\skills\apex-rfi-rfp\scripts\extract_pursuit_sources.py" --source-dir agent-output/skandiamart-rfp/source --root agent-output/skandiamart-rfp --manifest-out agent-output/skandiamart-rfp/_meta/source-manifest.json --markdown-out agent-output/skandiamart-rfp/_meta/extracted-sources.md
   ```

2. **Run deterministic SKU and pricing-bundle audits (~10 min).** `audit_pursuit_skus_and_rates.py` audits structured SKU JSON/CSV and pricing bundles (not raw `.xlsx`). Save both JSON reports to `_meta/`:
   - `--audit-skus` exits **`0`** (with `--report-only`) and flags **3 retiring SKUs** (`Azure Cache for Redis Standard C1`, `Application Insights Classic`, `Public IP Basic`) + **1 `Bv1` advisory** (`Standard_B2s`).
   - `--validate-bundle` intentionally exits **`1`** (`ok: false`) because `DevTestConsumption` meters and missing raw-response pricing evidence fail closed even with `--report-only`.

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   python3 "$PLUGIN_ROOT/skills/apex-rfi-rfp/scripts/audit_pursuit_skus_and_rates.py" \
     --audit-skus agent-output/skandiamart-rfp/_meta/fixtures/skandiamart-draft-skus.json \
     --out agent-output/skandiamart-rfp/_meta/sku-audit.json --report-only

   python3 "$PLUGIN_ROOT/skills/apex-rfi-rfp/scripts/audit_pursuit_skus_and_rates.py" \
     --validate-bundle agent-output/skandiamart-rfp/_meta/fixtures/skandiamart-draft-pricing-bundle.json \
     --out agent-output/skandiamart-rfp/_meta/bundle-audit.json --report-only || true
   ```

   **Windows (`pwsh` 7+):**

   ```powershell
   python "$PLUGIN_ROOT\skills\apex-rfi-rfp\scripts\audit_pursuit_skus_and_rates.py" --audit-skus agent-output/skandiamart-rfp/_meta/fixtures/skandiamart-draft-skus.json --out agent-output/skandiamart-rfp/_meta/sku-audit.json --report-only

   python "$PLUGIN_ROOT\skills\apex-rfi-rfp\scripts\audit_pursuit_skus_and_rates.py" --validate-bundle agent-output/skandiamart-rfp/_meta/fixtures/skandiamart-draft-pricing-bundle.json --out agent-output/skandiamart-rfp/_meta/bundle-audit.json --report-only
   # Expected exit code: 1 (DevTestConsumption + missing meter evidence caught)
   ```

3. **Run the two-step Excel AST / OOXML audit (~10 min).** `xlsx_ast_cache.py --verify` fails closed on the `>255`-char footer **before** checking `<v>` formula caches. Never open/resave the workbook in Desktop Excel during this check:
   - **Step A** (original workbook — expected exit `1`, `HeaderFooterLimitError`, original SHA-256 preserved) and **Step B** (scripted footer-only fix on a `_meta/` working copy — expected exit `1`, `CacheParityError` on uncached formulas `I2:I9`):

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   python3 "$PLUGIN_ROOT/skills/apex-rfi-rfp/scripts/xlsx_ast_cache.py" \
     --workbook agent-output/skandiamart-rfp/source/skandiamart-draft-boq.xlsx \
     --verify --json > agent-output/skandiamart-rfp/_meta/xlsx-step-a-footer.json || true

   python3 -c "import shutil, openpyxl; shutil.copyfile('agent-output/skandiamart-rfp/source/skandiamart-draft-boq.xlsx', 'agent-output/skandiamart-rfp/_meta/working-fixed-footer.xlsx'); wb=openpyxl.load_workbook('agent-output/skandiamart-rfp/_meta/working-fixed-footer.xlsx'); wb['BoQ_Draft'].oddFooter.center.text='SkandiaMart Draft'; wb.save('agent-output/skandiamart-rfp/_meta/working-fixed-footer.xlsx')"

   python3 "$PLUGIN_ROOT/skills/apex-rfi-rfp/scripts/xlsx_ast_cache.py" \
     --workbook agent-output/skandiamart-rfp/_meta/working-fixed-footer.xlsx \
     --verify --json > agent-output/skandiamart-rfp/_meta/xlsx-step-b-cache.json || true
   ```

   **Windows (`pwsh` 7+):**

   ```powershell
   python "$PLUGIN_ROOT\skills\apex-rfi-rfp\scripts\xlsx_ast_cache.py" --workbook agent-output/skandiamart-rfp/source/skandiamart-draft-boq.xlsx --verify --json | Set-Content -Encoding utf8 agent-output/skandiamart-rfp/_meta/xlsx-step-a-footer.json

   python -c "import shutil, openpyxl; shutil.copyfile('agent-output/skandiamart-rfp/source/skandiamart-draft-boq.xlsx', 'agent-output/skandiamart-rfp/_meta/working-fixed-footer.xlsx'); wb=openpyxl.load_workbook('agent-output/skandiamart-rfp/_meta/working-fixed-footer.xlsx'); wb['BoQ_Draft'].oddFooter.center.text='SkandiaMart Draft'; wb.save('agent-output/skandiamart-rfp/_meta/working-fixed-footer.xlsx')"

   python "$PLUGIN_ROOT\skills\apex-rfi-rfp\scripts\xlsx_ast_cache.py" --workbook agent-output/skandiamart-rfp/_meta/working-fixed-footer.xlsx --verify --json | Set-Content -Encoding utf8 agent-output/skandiamart-rfp/_meta/xlsx-step-b-cache.json
   ```

4. **Re-price, reconcile, and answer all 12 RFI clauses (~25 min).** Invoke `/apex-rfi-rfp` with your saved forensic evidence in `agent-output/skandiamart-rfp/_meta/`:

   ```text
   /apex-rfi-rfp
   Project: skandiamart-rfp
   Existing hashed inputs & forensic reports: agent-output/skandiamart-rfp/source/ and agent-output/skandiamart-rfp/_meta/ (do not modify source/).
   Persona: partner_prime_bidder
   Scope: Forensic audit reconciliation + questionnaire_matrix (no rebuilt .xlsx required unless doing optional stretch).
   1. Route rightsized single-region multi-AZ swedencentral pricing through cost-estimate-subagent (apex_cost).
   2. Write agent-output/skandiamart-rfp/pursuit-changelog-bridge.md documenting all Keep-vs-Discard decisions (removing unrequested germanywestcentral active-active stamp L02, replacing retiring SKUs, removing DevTestConsumption, and replacing L07 $0.00 with "PARTNER QUOTE REQUIRED").
   3. Write agent-output/skandiamart-rfp/pursuit-compliance-matrix.md answering SM-01 through SM-12 with verified Microsoft Learn <title> citations and epistemic tags (source-verified, customer-reported, vendor confirmation required, drill unproven).
   4. Write agent-output/skandiamart-rfp/README.md using the 5 exact required H2 headings stating no numbered delivery step completion is asserted.
   ```

   Ensure `agent-output/skandiamart-rfp/README.md` uses these **5 exact second-level (`##`) headings in order**:
   - `## 📋 Project Summary`
   - `## ✅ Workflow Progress`
   - `## 🏛️ Architecture`
   - `## 📄 Generated Artifacts`
   - `## 🔗 Related Resources`

   *45-minute timebox checkpoint:* Make sure `pursuit-changelog-bridge.md`, `pursuit-compliance-matrix.md`, and `README.md` are written by minute 50 so you have time to run structural verification.

5. **Run structural verification & review (~7 min).** Run `verify_pursuit_package.py` to confirm source SHA-256 immutability, the 5 `README.md` H2 headings, and local link integrity — **and** manually verify that all 12 `SM-01`–`SM-12` clauses, Learn citations, and `"PARTNER QUOTE REQUIRED"` sentinels are complete *(structural `PASS` alone does not fetch external URLs or check clause count)*:

   **macOS / Linux / Dev Container (Bash):**

   ```bash
   python3 "$PLUGIN_ROOT/skills/apex-rfi-rfp/scripts/verify_pursuit_package.py" \
     --project-dir agent-output/skandiamart-rfp
   ```

   **Windows (`pwsh` 7+):**

   ```powershell
   python "$PLUGIN_ROOT\skills\apex-rfi-rfp\scripts\verify_pursuit_package.py" --project-dir agent-output/skandiamart-rfp
   ```

6. **Optional stretch.** Complete full workbook remediation: generate a clean rebuilt `.xlsx` under `agent-output/skandiamart-rfp/deliverables/` via a reproducible Python builder script, verify `xlsx_ast_cache.py --verify` exits `0`, and run `code-review` on the generator.

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Forensic discipline | Originals in `source/` are hashed and never mutated | `_meta/source-manifest.json` + `verify_pursuit_package.py` PASS |
| Deterministic catches | Retiring SKUs, `Bv1` advisory, `DevTestConsumption`, `HeaderFooterLimitError`, and `CacheParityError` saved | `_meta/sku-audit.json`, `bundle-audit.json`, `xlsx-step-a-footer.json`, `xlsx-step-b-cache.json` |
| Commercial honesty | `L02` scope bloat removed and `L07` `$0.00` replaced with `"PARTNER QUOTE REQUIRED"` | `pursuit-changelog-bridge.md` |
| Cited compliance | All `SM-01`–`SM-12` answers carry verified Learn `<title>` citations and epistemic tags | `pursuit-compliance-matrix.md` + 5-H2 `README.md` |

## Watch Out

- Never hand-edit `source/skandiamart-draft-boq.xlsx` or run `xlsx_ast_cache.py` without `--verify` on the original input file.
- Do not fabricate inline Azure retail rates; route all Azure pricing through `cost-estimate-subagent` (`apex_cost`).
- External `.zip` packaging or sharing outside your internal workspace requires explicit sensitivity-label owner approval.
