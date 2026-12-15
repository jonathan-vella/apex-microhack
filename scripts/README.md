# Scripts

Utility scripts for facilitators, participants, and repository CI validation. For detailed governance-policy parameters and usage examples, see the [Governance Scripts Reference](../site/src/content/docs/reference/governance-scripts.md).

| Script | Purpose | Audience |
| --- | --- | --- |
| `Setup-GovernancePolicies.ps1` | Assigns the `microhack-*` Azure Policies to a workshop subscription pre-event | Facilitators |
| `Get-GovernanceStatus.ps1` | Checks activation and compliance state of `microhack-*` policies | Facilitators |
| `Remove-GovernancePolicies.ps1` | Removes all `microhack-*` policy assignments at wrap-up | Facilitators |
| `import-coe-archetype.mjs` | Imports the pinned CoE archetype (`jonathan-vella/apex-factory-coe`) into a consumer repo with SHA-256 verification and `agent-output/**/tmp/` gitignore | Participants (C3) |
| `check-content-invariants.mjs` | Verifies challenge counts, durations, zero-scoring, and retired-pattern guards | CI / Maintainers |
| `check-internal-links.mjs` | Verifies all internal links and fragments resolve in the built Astro site | CI / Maintainers |
