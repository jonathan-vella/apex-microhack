# Solution Reference

> **For MicroHack coaches and facilitators only.**

## C1: Repo Onboarding & CoE Blueprint

Expected files in each team's consumer repository:

- `.apex/defaults.json`, `lefthook.yml`, `.github/hooks/apex-repo-hooks.json`, PR CI workflow, `.gitignore` containing `agent-output/**/tmp/`.
- `agent-output/coe-onboarding-notes.md` distinguishing immutable CoE provenance (`challenge-findings-*.json`, `04-governance-*`, `05-iac-handoff.json`, `02-cost-estimate.json`) from consumer-owned artifacts.

## C2: Standalone WAF Assessment (`starter-kit/fjorddirect-legacy/main.bicep`)

Expected planted findings and Week-1 quick wins:

- **Security**: SQL password auth + `0.0.0.0` firewall rule, Storage `supportsHttpsTrafficOnly: false` + `TLS1_0` + `allowBlobPublicAccess: true`, App Service `httpsOnly: false` + `TLS 1.0`, Key Vault access policies (`enableRbacAuthorization: false`) + `enablePurgeProtection: false`, no Managed Identity.
- **Reliability**: Single-instance `B1` App Service Plan, `zoneRedundant: false`, `Standard_LRS` storage.
- **Cost Optimization**: Oversized `S3` (100 DTU) SQL Database for low-traffic legacy catalog.
- **Operational Excellence**: Raw ARM resources instead of AVM, missing `Environment`/`Project` tags, missing Log Analytics/App Insights diagnostics.
- **Performance Efficiency**: `alwaysOn: false`, no autoscale rules, no caching layer.

## C3: CoE Authoring (Steps 1–3)

Expected package under `agent-output/freshconnect-v2/`:

- Approved `01-requirements.md`, `sku-manifest.{json,md}`, and resolved `challenge-findings-requirements.json`.
- Approved `02-architecture-assessment.md`, registered `COMPLETE` `apex_cost` JSON + `03-des-cost-estimate.md` with explicit USD-to-EUR conversion, and resolved separate architecture + cost `rubber-duck` reviews.
- Validated 4K AAC diagram (`03-des-diagram.{py,png,svg}`) and `03-des-adr-0001-*.md`. Stops cleanly after Step 3.

## C4: CoE Consumer Adapt & Preview

- Pinned import (`c603ba22ad674485b7279a1d369386d1f056ea38`) leaves `agent-output/university/` and `infra/bicep/university/` byte-for-byte untouched.
- Governance delta in gitignored `agent-output/university/tmp/` flags `microhack-require-project-tag` (absent in `university/main.bicep`) and confirms `rg-spoke` is absent.
- Consumer adaptation in `infra/bicep/freshconnect-consumer/` (`starter-kit/freshconnect-consumer-template/`) passes `bicep lint` + `bicep build` and runs `az deployment sub what-if` (or labeled offline compile fallback) with `06-preview-summary.md` explicitly marked as **new, unreviewed consumer evidence**.

## C5: SkandiaMart RFI/RFP Answer Key (`starter-kit/skandiamart-rfp/`)

| Check | Tool / Method | Expected Catch |
| --- | --- | --- |
| Retiring SKUs (3) | `audit_pursuit_skus_and_rates.py --audit-skus skandiamart-draft-skus.json` | `Azure Cache for Redis Standard C1` (→ Azure Managed Redis), `Application Insights Classic` (→ Workspace-based), `Public IP Basic` (→ Standard) |
| Advisory SKU (1) | `audit_pursuit_skus_and_rates.py --audit-skus` | `Virtual Machines Standard_B2s` (`PURSUIT_TRAP_ADVISORY` → Bsv2/Basv2) |
| Prohibited Rate & Unverified Evidence | `audit_pursuit_skus_and_rates.py --validate-bundle skandiamart-draft-pricing-bundle.json` | `Standard_B2s: DevTestConsumption meter is forbidden`; missing raw-response pricing evidence |
| Excel Footer >255 chars | `xlsx_ast_cache.py --workbook skandiamart-draft-boq.xlsx --verify --json` | `HeaderFooterLimitError` (320 chars > 255); original SHA-256 unchanged |
| Missing `<v>` Formula Caches | `xlsx_ast_cache.py --verify` on footer-fixed working copy | Fails on uncached formula cells (`I2:I9`) |
| Scope Bloat & `$0.00` Masking | Commercial Keep-vs-Discard review (`pursuit-changelog-bridge.md`) | Remove unrequested `L02` `germanywestcentral` active-active stamp (violates `SM-03`); replace `L07` `$0.00` with `"PARTNER QUOTE REQUIRED"` (violates `SM-12`) |

## C6: Planned-State As-Built Drafts

- `agent-output/freshconnect-consumer/07-operations-runbook.md` + 1 additional `07-*.md` draft (`07-design-document.md` or `07-backup-dr-plan.md`), grounded in `infra/bicep/freshconnect-consumer/` and `06-preview-summary.md`, explicitly labeled **planned / preview-verified (not live-deployed)** with a post-deploy verification gap list.
