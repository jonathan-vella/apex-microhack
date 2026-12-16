# Dev Container — APEX vNext Runtime

This minimal runtime-only dev container gives workshop participants a clean environment for APEX vNext (`apex@apex-plugins`) when local host installation is restricted on corporate laptops.

It includes zero synced agents, zero copied skills, and zero workspace MCP files. The plugin installs into `~/.copilot/installed-plugins/` during `postCreateCommand`.

## Included Runtimes

| Tool | Version | Purpose |
|---|---|---|
| Node.js + npm | 26 | Runs `apex-mcp`, `apex-azure-mcp`, and `pretool-guard.mjs` |
| Python | 3.15 (with SQLite FTS5 + `openpyxl`) | Recall index, 4K diagrams, and `/apex-rfi-rfp` workbook auditors |
| PowerShell (`pwsh`) | 7+ | Runs `scripts/*Governance*.ps1` policy lifecycle scripts |
| Azure CLI (`az`) | Latest | Live Azure Policy discovery and `az deployment sub what-if` previews |
| Bicep CLI (`bicep`) | Latest (via Azure CLI) | Bicep build, lint, and ARM preflight |
| GitHub Copilot CLI (`@github/copilot`) | Latest | Plugin install and CLI sessions |
| APEX plugin (`apex@apex-plugins`) | Latest | `APEX` agent, 12 hidden specialists, skills, and bundled MCP servers |

## Using This Container in Your Workshop Repository

1. Copy `.devcontainer/` into your clean private workshop repository.
2. Open the repository in VS Code and run **Dev Containers: Reopen in Container** (`Ctrl+Shift+P`).
3. Wait for `postCreateCommand` to install `openpyxl`, `@github/copilot`, and `apex@apex-plugins`.
4. Run `/apex-health` in Copilot Chat or Copilot CLI to verify Node 26, Python 3.15 FTS5, `apex-mcp`, and `apex-azure-mcp`.
5. Run `/apex-onboard` during Kickoff Onboarding to configure git hooks, repo hygiene, and PR CI validation.
