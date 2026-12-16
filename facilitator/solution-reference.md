# Solution Reference

> **For MicroHack coaches and facilitators only.**

## Kickoff & Onboarding

Expected files in each student's consumer repository:

- `.apex/defaults.json`, `lefthook.yml`, `.github/hooks/apex-repo-hooks.json`, PR CI workflow, and `.gitignore` containing `agent-output/**/tmp/`.

## C1: Assess — FjordDirect WAF Discovery (`starter-kit/fjorddirect-legacy/main.bicep`)

Expected planted findings and Week-1 quick wins:

- **Security**: SQL password auth + `0.0.0.0` firewall rule, Storage `supportsHttpsTrafficOnly: false` + `TLS1_0` + `allowBlobPublicAccess: true`, App Service `httpsOnly: false` + `TLS 1.0`, Key Vault access policies (`enableRbacAuthorization: false`) + `enablePurgeProtection: false`, no Managed Identity.
- **Reliability**: Single-instance `B1` App Service Plan, `zoneRedundant: false`, `Standard_LRS` storage.
- **Cost Optimization**: Oversized `S3` (100 DTU) SQL Database for low-traffic legacy catalog.
- **Operational Excellence**: Raw ARM resources instead of AVM, missing `Environment`/`Project` tags, missing Log Analytics/App Insights diagnostics.
- **Performance Efficiency**: `alwaysOn: false`, no autoscale rules, no caching layer.

## C2: Design — Acme EMEA CoE Offering

Expected package under `agent-output/acme-emea-v2/`:

- Approved `01-requirements.md`, `sku-manifest.{json,md}`, and resolved `challenge-findings-requirements.json`.
- Approved `02-architecture-assessment.md`, registered `COMPLETE` `apex_cost` JSON + `03-des-cost-estimate.md` with explicit USD-to-EUR conversion, and resolved separate architecture + cost `rubber-duck` reviews.
- Validated 4K AAC diagram (`03-des-diagram.{py,png,svg}`) and `03-des-adr-0001-*.md`. Stops cleanly after Step 3.

## C3: Deliver — MedFresh Consumer Adapt, Preview & Handover

- Pinned import (`c603ba22ad674485b7279a1d369386d1f056ea38`) leaves `agent-output/university/` and `infra/bicep/university/` byte-for-byte untouched.
- Policy delta (live in gitignored `agent-output/university/tmp/` or offline static comparison against `Setup-GovernancePolicies.ps1`) flags `microhack-require-project-tag` (absent in `university/main.bicep`) and confirms `rg-spoke` is absent.
- Consumer adaptation in `infra/bicep/medfresh-consumer/` (`starter-kit/medfresh-consumer-template/`) passes `bicep lint` + `bicep build` and runs `az deployment sub what-if` (or labeled offline fallback) with `06-preview-summary.md` explicitly marked as **new, unreviewed consumer evidence**.
- Planned-state handover drafts (`07-operations-runbook.md` + 1 additional `07-*.md`) grounded in `infra/bicep/medfresh-consumer/` and `06-preview-summary.md`, explicitly labeled **planned / preview-verified (not live-deployed)** with a post-deploy verification gap list.

## C4: Win — SkandiaMart RFI/RFP Answer Key (`starter-kit/skandiamart-rfp/`)

| Check | Tool / Method | Expected Catch |
| --- | --- | --- |
| Retiring SKUs (3) | `audit_pursuit_skus_and_rates.py --audit-skus skandiamart-draft-skus.json` | `Azure Cache for Redis Standard C1` (→ Azure Managed Redis), `Application Insights Classic` (→ Workspace-based), `Public IP Basic` (→ Standard) |
| Advisory SKU (1) | `audit_pursuit_skus_and_rates.py --audit-skus` | `Virtual Machines Standard_B2s` (`PURSUIT_TRAP_ADVISORY` → Bsv2/Basv2) |
| Prohibited Rate & Unverified Evidence | `audit_pursuit_skus_and_rates.py --validate-bundle skandiamart-draft-pricing-bundle.json` | `Standard_B2s: DevTestConsumption meter is forbidden`; missing raw-response pricing evidence |
| Excel Footer >255 chars | `xlsx_ast_cache.py --workbook skandiamart-draft-boq.xlsx --verify --json` | `HeaderFooterLimitError` (320 chars > 255); original SHA-256 unchanged |
| Missing `<v>` Formula Caches | `xlsx_ast_cache.py --verify` on footer-fixed working copy | Fails on uncached formula cells (`I2:I9`) |
| Scope Bloat & `$0.00` Masking | Commercial Keep-vs-Discard review (`pursuit-changelog-bridge.md`) | Remove unrequested `L02` `germanywestcentral` active-active stamp (violates `SM-03`); replace `L07` `$0.00` with `"PARTNER QUOTE REQUIRED"` (violates `SM-12`) |
