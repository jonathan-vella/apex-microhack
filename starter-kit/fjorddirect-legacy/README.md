# FjordDirect Legacy Workload (Challenge 1 Starter)

This folder contains the intentionally flawed legacy Bicep template for **FjordDirect** (Stockholm, Sweden), a cold-chain logistics client engaging **Acme Cloud Practice** for pre-modernization discovery.

## Purpose

Use this folder as the read-only IaC input for **Challenge 1 (Assess)** (`/apex-waf-assess` with `source: iac`, `action_register: true`, and `visual_charts: true`).

## Planted 5-Pillar WAF Gaps

- **Reliability**: Single-instance `B1` App Service Plan, `zoneRedundant: false`, `Standard_LRS` storage, no backup/DR strategy.
- **Security**: SQL password authentication, open `0.0.0.0` SQL firewall rule, Storage `supportsHttpsTrafficOnly: false`, `TLS1_0`, `allowBlobPublicAccess: true`, `httpsOnly: false` on App Service, legacy Key Vault access policies (`enableRbacAuthorization: false`) with purge protection disabled, no Managed Identity.
- **Cost Optimization**: Oversized `S3` (100 DTU) SQL Database for a small legacy catalog, no budgets or lifecycle policies.
- **Operational Excellence**: Raw ARM resources instead of Azure Verified Modules (AVM), no `Environment`/`Project` tags, no Log Analytics or Application Insights diagnostic settings.
- **Performance Efficiency**: No autoscale rules, `alwaysOn: false`, no caching layer.
