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
⏱️ **60 min** · 🤖 `/apex-rfi-rfp` (`draft_audit_remediation` + `questionnaire_matrix`, `cost-estimate-subagent`) · 📄 `_meta/source-manifest.json`, `pursuit-changelog-bridge.md`, `pursuit-compliance-matrix.md`, `README.md`
:::

## Objective

- **Do now:** Forensically audit an inherited **SkandiaMart** bid workbook and companion pricing fixtures, then produce a source-verified RFI compliance matrix and Keep-vs-Discard reconciliation bridge.
- **Input:** `starter-kit/skandiamart-rfp/` (`skandiamart-rfi-clauses.md`, `skandiamart-draft-boq.xlsx`, `skandiamart-draft-skus.json`, `skandiamart-draft-pricing-bundle.json`).
- **Output:** Complete pursuit package under `agent-output/skandiamart-rfp/` passing `verify_pursuit_package.py`.
- **Ready to move on:** Immutable SHA-256 source manifest, deterministic SKU/bundle audit outputs, two-step Excel AST/OOXML verification, Keep-vs-Discard reconciliation bridge, cited compliance matrix (`SM-01`–`SM-12`) with epistemic tags, and passing `verify_pursuit_package.py`.
- **Next:** C5 presents Acme's full **Assess → Design → Deliver → Win** story to the executive panel.

## The Business Challenge

**SkandiaMart**, a pan-EMEA retail group operating across **Copenhagen, Frankfurt, and Dubai**, issued an urgent 12-clause cloud & GDPR RFI (`SM-RFI-2026-042`) alongside an inherited partner draft workbook (`skandiamart-draft-boq.xlsx`). As **Acme's Bid Desk / Pre-Sales pod** (`partner_prime_bidder`), submitting the draft as-is would disqualify the bid: it contains retiring SKUs, a `DevTestConsumption` rate, `$0.00`-masked partner services, unrequested active-active multi-region bloat, missing Excel formula `<v>` caches, and an Office-repair-triggering `>255`-character footer.

## Your Tasks

1. **Freeze read-only sources (~8 min).** Copy `starter-kit/skandiamart-rfp/` into a read-only input directory (never edit originals) and run `extract_pursuit_sources.py` via `/apex-rfi-rfp` to record SHA-256 hashes in `agent-output/skandiamart-rfp/_meta/source-manifest.json`.
2. **Run deterministic SKU and pricing-bundle audits (~12 min).** Because `audit_pursuit_skus_and_rates.py` audits structured SKU JSON/CSV and pricing bundles (not raw `.xlsx`), run it against both companion fixtures:
   - `--audit-skus skandiamart-draft-skus.json` — verify it flags 3 retiring SKUs (`Azure Cache for Redis Standard C1`, `Application Insights Classic`, `Public IP Basic`) and 1 advisory SKU (`Standard_B2s`).
   - `--validate-bundle skandiamart-draft-pricing-bundle.json` — verify it flags the prohibited `DevTestConsumption` meter and missing verified raw-response pricing evidence.
3. **Run the two-step Excel AST / OOXML audit (~10 min).** `xlsx_ast_cache.py --verify` fails closed on the `>255`-char footer **before** checking `<v>` formula caches, so verify in two explicit steps:
   - **Step A:** Run `xlsx_ast_cache.py --workbook skandiamart-draft-boq.xlsx --verify --json` and confirm `HeaderFooterLimitError` while the original file's SHA-256 stays unchanged.
   - **Step B:** Copy the workbook to a working copy in `agent-output/skandiamart-rfp/_meta/`, shorten only the footer, and re-run `--verify` to expose the missing `<v>` formula caches.
4. **Re-price, reconcile, and answer all 12 RFI clauses (~25 min).** Using `/apex-rfi-rfp` (`draft_audit_remediation` + `questionnaire_matrix`, persona `partner_prime_bidder` or `microsoft_1p_partner_advisory`):
   - Dispatch `cost-estimate-subagent` (`apex_cost`) for the rightsized single-region multi-AZ `swedencentral` scope.
   - Write `agent-output/skandiamart-rfp/pursuit-changelog-bridge.md` documenting every Keep-vs-Discard decision (including removing the unrequested `germanywestcentral` active-active stamp `L02` and replacing `$0.00` on `L07` with `"PARTNER QUOTE REQUIRED"` as evidence-based commercial review findings).
   - Write `agent-output/skandiamart-rfp/pursuit-compliance-matrix.md` answering `SM-01` through `SM-12` with verified Microsoft Learn `<title>` citations and epistemic tags (`source-verified`, `customer-reported`, `vendor confirmation required`).
   - Author `agent-output/skandiamart-rfp/README.md` with the 5 `PROJECT-README` H2s stating no numbered delivery step completion is asserted.
5. **Verify the package (~5 min).** Run `verify_pursuit_package.py --project-dir agent-output/skandiamart-rfp` and resolve any parity, link, or sentinel errors.
6. **Optional stretch.** Generate a clean rebuilt `.xlsx` via a Python generator script and prove it passes `xlsx_ast_cache.py --verify` with zero errors.

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Forensic discipline | Originals are hashed and never mutated | `_meta/source-manifest.json` matches source SHA-256 |
| Deterministic catches | Retiring SKUs, `Bv1` advisory, `DevTestConsumption`, oversized footer, and missing `<v>` caches are surfaced | Audit JSON reports + two-step `xlsx_ast_cache.py` outputs |
| Commercial honesty | Scope bloat removed and `$0.00` replaced with explicit quote sentinel | `pursuit-changelog-bridge.md` |
| Cited compliance | Every `SM-01`–`SM-12` answer carries a verified Learn citation and epistemic tag | `pursuit-compliance-matrix.md` + `verify_pursuit_package.py` PASS |

## Watch Out

- Never hand-edit `skandiamart-draft-boq.xlsx` in place or run `xlsx_ast_cache.py` without `--verify` on the original input file.
- Do not fabricate inline Azure retail rates; route all Azure pricing through `cost-estimate-subagent` (`apex_cost`).
- Do not package an external `.zip` without explicit Purview sensitivity clearance (`RD-05`).
