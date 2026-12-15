# SkandiaMart RFI/RFP Pursuit Packet (Challenge 4 Starter)

Read-only solicitation inputs for **Challenge 4 (Win)** (`/apex-rfi-rfp` in `draft_audit_remediation` + `questionnaire_matrix` modes).

## Files

| File | Purpose |
| --- | --- |
| `skandiamart-rfi-clauses.md` | 12 mandatory cloud & GDPR RFI clauses (`SM-01`–`SM-12`) |
| `skandiamart-draft-boq.xlsx` | Intentionally flawed inherited partner workbook (never mutate in place; hash first with `extract_pursuit_sources.py`) |
| `skandiamart-draft-skus.json` | Companion SKU candidate list with row provenance for `audit_pursuit_skus_and_rates.py --audit-skus` |
| `skandiamart-draft-pricing-bundle.json` | Companion pricing bundle for `audit_pursuit_skus_and_rates.py --validate-bundle` |
| `generate_pursuit_fixtures.py` | Deterministic generator script used to reproduce all fixtures |

## Two-Step Workbook Audit Note

`xlsx_ast_cache.py --verify` fails closed on the `>255`-character worksheet footer **before** checking `<v>` formula caches. Audit in two explicit steps:

1. Run `xlsx_ast_cache.py --workbook skandiamart-draft-boq.xlsx --verify` to catch the oversized footer while preserving the original file's SHA-256 hash.
2. Copy to a working file, repair only the footer, and re-run `--verify` to surface the missing `<v>` formula caches before rebuilding a clean workbook.
