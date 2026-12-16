# MedFresh Consumer Adaptation Starter (Challenge 3)

A self-contained, subscription-scope Bicep consumer starter adapted from `jonathan-vella/apex-factory-coe` (`university` archetype) so participants can run `bicep lint`, `bicep build`, and `az deployment sub what-if` on a dedicated sandbox subscription without a pre-vended `rg-spoke` or hub landing zone.

## Key Adaptations vs. `apex-factory-coe`

1. **Governance delta satisfied**: Adds required `Environment` and `Project` tags enforced by `scripts/Setup-GovernancePolicies.ps1`, plus HTTPS-only App Service, TLS 1.2 + HTTPS + no public blob on Storage, and RBAC-enabled Key Vault.
2. **Self-contained preview**: Removes external `rg-spoke`, hub `LOG_ANALYTICS_WORKSPACE_ID`, `SQLMI_DIRECTORY_IDENTITY_ID`, and `preflight.ps1` dependencies so `az deployment sub what-if` can execute directly with explicit parameters.
3. **Provenance boundary**: Lives in a separately named consumer folder (`infra/bicep/medfresh-consumer/`) so imported CoE artifacts under `agent-output/university/` and `infra/bicep/university/` remain completely untouched. Label this template and its preview output as **new, unreviewed consumer evidence**.
