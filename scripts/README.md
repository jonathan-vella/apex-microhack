# Scripts

Utility scripts for facilitators, participants, and repository CI validation. For detailed governance-policy parameters and usage examples, see the [Governance Scripts Reference](../site/src/content/docs/reference/governance-scripts.md).

| Script | Purpose | Audience |
| --- | --- | --- |
| `Setup-GovernancePolicies.ps1` | Assigns the 8 `microhack-*` Azure Policies to a dedicated sandbox subscription pre-event (`pwsh` 7+) | Students (BYO sandbox) / Facilitators |
| `Get-GovernanceStatus.ps1` | Verifies the 8 `microhack-*` assignments exist with `EnforcementMode: Default` (`pwsh` 7+) | Students (BYO sandbox) / Facilitators |
| `Remove-GovernancePolicies.ps1` | Removes all `microhack-*` policy assignments at wrap-up (`pwsh` 7+) | Students (BYO sandbox) / Facilitators |
| `import-coe-archetype.mjs` | Imports the pinned CoE archetype (`jonathan-vella/apex-factory-coe`) into a consumer repo with SHA-256 verification and `agent-output/**/tmp/` gitignore | Participants (C3) |
| `generate-skandiamart-fixtures.py` | Deterministically regenerates Challenge 4 (`starter-kit/skandiamart-rfp/`) `.xlsx` and JSON pursuit fixtures | Maintainers |
| `check-content-invariants.mjs` | Verifies challenge counts, durations, zero-scoring, and retired-pattern guards | CI / Maintainers |
| `check-internal-links.mjs` | Verifies all internal links and fragments resolve in the built Astro site | CI / Maintainers |
