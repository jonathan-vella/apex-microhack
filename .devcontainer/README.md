# Dev Container — APEX Runtime

This minimal runtime-only dev container gives workshop participants a clean APEX `v1.9.0` Agent Plugins 1.1.0 environment when local host installation is restricted on corporate laptops. It installs the mandatory `microsoft-docs@awesome-copilot` and `azure@awesome-copilot` prerequisites plus all four APEX packages.

It includes zero synced agents, zero copied skills, and zero workspace MCP files. The plugin installs into `~/.copilot/installed-plugins/` during `postCreateCommand`.

## Included Runtimes

| Tool | Version | Purpose |
|---|---|---|
| Node.js + npm | 26 | Runs `apex-mcp`, imported scripts, and `pretool-guard.mjs` |
| Python | 3.15 (with SQLite FTS5 + `openpyxl`) | Recall index, 4K diagrams, and `/apex-rfi-rfp` workbook auditors |
| PowerShell (`pwsh`) | 7+ | Runs `scripts/*Governance*.ps1` policy lifecycle scripts |
| Azure CLI (`az`) | Latest | Live Azure Policy discovery and `az deployment sub what-if` previews |
| Bicep CLI (`bicep`) | Latest (via Azure CLI) | Bicep build, lint, and ARM preflight |
| GitHub Copilot CLI (`@github/copilot`) | `>=1.0.128` | Agent Plugins 1.1.0 install and CLI sessions |
| Mandatory `awesome-copilot` plugins | Latest | Official Microsoft Learn and Azure MCP capabilities and service skills |
| APEX packages | `v1.9.0` | 13 agents, 18 original skills, local `apex-mcp`, portable root hook, diagrams, pursuits, and operations |

## Using This Container in Your Workshop Repository

1. Copy `.devcontainer/` into your clean private workshop repository.
2. Open the repository in VS Code and run **Dev Containers: Reopen in Container** (`Ctrl+Shift+P`).
3. Wait for `postCreateCommand` to install `openpyxl`, `@github/copilot`, both mandatory prerequisites, and all four APEX packages.
4. Run `/apex-health` in Copilot Chat or Copilot CLI to verify Node 26, Python 3.15 FTS5, local `apex-mcp`, and the prerequisite plugins.
5. Run `/apex-onboard` during Kickoff Onboarding to configure git hooks, repo hygiene, and PR CI validation.
