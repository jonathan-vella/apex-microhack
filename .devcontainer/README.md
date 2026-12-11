# Dev Container — APEX vNext Runtime

This minimal runtime-only dev container gives workshop participants a clean environment for APEX vNext (`apex@apex-plugins`) when local host installation is restricted on corporate laptops.

It includes zero synced agents, zero copied skills, and zero workspace MCP files. The plugin installs into `~/.copilot/installed-plugins/` during `postCreateCommand`.

## Included Runtimes

| Tool | Version | Purpose |
|---|---|---|
| Node.js + npm | 26 | Runs `apex-mcp`, `apex-azure-mcp`, and `pretool-guard.mjs` |
| Python | 3.15 (with SQLite FTS5) | Recall index and architecture diagrams |
| Azure CLI (`az`) | Latest | Live Azure Policy discovery, previews, and Step 6 deploy |
| Bicep CLI (`bicep`) | Latest (via Azure CLI) | Bicep build, lint, and ARM preflight |
| Terraform (`terraform`) | Latest | Terraform fmt, validate, and plan |
| GitHub Copilot CLI (`@github/copilot`) | Latest | Plugin install and CLI sessions |
| APEX plugin (`apex@apex-plugins`) | Latest | `APEX` agent, 12 hidden specialists, skills, and bundled MCP servers |

## Using This Container in a Workshop Repository

1. Copy `.devcontainer/` into your clean workshop repository.
2. Open the repository in VS Code and run **Dev Containers: Reopen in Container** (`Ctrl+Shift+P`).
3. Wait for `postCreateCommand` to install `@github/copilot` and `apex@apex-plugins`.
4. Run `/apex-health` in Copilot Chat or Copilot CLI to verify Node 26, Python 3.15 FTS5, `apex-mcp`, and `apex-azure-mcp`.
5. Run `/apex-onboard` if your team wants optional governance baselines, git hooks, or CI validation workflows.
