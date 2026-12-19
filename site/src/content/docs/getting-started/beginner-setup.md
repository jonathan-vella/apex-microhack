---
title: Beginner Setup (Windows)
description: Step-by-step Windows guide to create a clean workshop repository, install the APEX package set, and open it in VS Code
sidebar:
  order: 3
---

<!-- markdownlint-disable MD033 -->

This page walks you through setting up a Windows 11 laptop from scratch for APEX. If you already have Git, Node 26, Python 3.15, Azure CLI, and VS Code working, skip straight to the [Setup Guide](../setup/).

:::note

**macOS and Linux users**: this walkthrough is Windows-specific. Follow the cross-platform instructions in the [Setup Guide](../setup/) instead.

:::

---

## Step 1: Choose local host or minimal Dev Container

- **Local host (recommended when you can install tools):** Install Node.js 26, Python 3.15 + `openpyxl`, PowerShell 7+ (`pwsh`), Azure CLI, Bicep, Git, and GitHub Copilot CLI directly on Windows (or inside WSL2).
- **Minimal Dev Container (for locked-down laptops):** Install Docker Desktop and VS Code with the Dev Containers extension, then copy `.devcontainer/` from `jonathan-vella/apex-microhack` into your workshop repository.

Pick one host OS per workspace. Windows and WSL2 keep separate `~/.copilot/installed-plugins/` directories and Azure CLI logins.

---

## Step 2: Install core software

:::tip

**Fast path (Windows 11 with `winget`):** To install the Local host runtimes automatically instead of downloading each installer manually, run `setup-windows.ps1 -WithAzureTools` from [`jonathan-vella/apex-plugins`](https://github.com/jonathan-vella/apex-plugins). See [APEX Host setup](https://apexops.pro/docs/start-here/host-setup/) for full instructions.

:::

Or install the tools manually for your chosen track:

| Software | Install link | Notes |
|---|---|---|
| **Visual Studio Code** | [Download VS Code](https://code.visualstudio.com/) | Install `github.copilot-chat` (and `ms-vscode-remote.remote-containers` for the Dev Container track) |
| **Git** | [Download Git](https://git-scm.com/) | Or use [GitHub Desktop](https://desktop.github.com/) |
| **Node.js 26 LTS** | [Download Node.js](https://nodejs.org/) | Requires `>=26.13.1` locally for `apex-mcp` and `pretool-guard.mjs` (preinstalled in Dev Container) |
| **Python 3.15+ & `openpyxl`** | [Download Python](https://www.python.org/) (`python -m pip install openpyxl`) | Requires `>=3.15.0` with SQLite FTS5 + `openpyxl` (preinstalled in Dev Container) |
| **PowerShell 7+ (`pwsh`)** | `winget install Microsoft.PowerShell` | Required to run `scripts/*Governance*.ps1` (preinstalled in Dev Container) |
| **GitHub Copilot CLI** | `winget install GitHub.Copilot` (or `npm install -g @github/copilot@latest`) | Requires `>=1.0.128` for Agent Plugins 1.1.0 (preinstalled in Dev Container) |
| **Azure CLI + Bicep** | [Install Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli-windows) | Run `az bicep install` after installing Azure CLI (preinstalled in Dev Container) |
| **Docker Desktop** | [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/) | Required only if you use the minimal Dev Container track |

Install the VS Code extensions from a terminal:

```bash
code --install-extension github.copilot-chat
code --install-extension ms-vscode-remote.remote-containers
```

:::caution

Installing software is not enough for this MicroHack. Before event day, run `/apex-health` and verify every item in the [Setup Guide Participation Gate](../setup/#participation-gate).

:::

---

## Step 3: Clone `apex-microhack` and create your clean workshop repository

1. Open PowerShell 7 (`pwsh`), create `C:\repos`, and clone `jonathan-vella/apex-microhack` (which holds the starter kits and scripts):

```powershell
New-Item -ItemType Directory -Force C:\repos | Out-Null
Set-Location C:\repos
git clone https://github.com/jonathan-vella/apex-microhack.git
```

2. Open GitHub and click **New** to create a new **Private** repository for yourself (for example `acme-workshop`), initialized with a `README.md`.
3. Clone `acme-workshop` **alongside** `C:\repos\apex-microhack` (never inside it):

```powershell
Set-Location C:\repos
git clone https://github.com/YOUR-OWNER/acme-workshop.git
Set-Location C:\repos\acme-workshop
Test-Path C:\repos\apex-microhack\scripts\import-coe-archetype.mjs
```

![Code dropdown showing Open with GitHub Desktop on your repository](../../../assets/images/getting-started/02-your-repo-open-github-desktop.png)

:::caution

Always work inside your own clean `acme-workshop` repository. Keep `C:\repos\apex-microhack` as a read-only sibling folder for starter assets and scripts.

:::

---

## Step 4: Install the required plugins

On the **Local host** track, run for a fresh installation:

```bash
copilot plugin install microsoft-docs@awesome-copilot
copilot plugin install azure@awesome-copilot
copilot plugin marketplace add jonathan-vella/apex-plugins
copilot plugin install apex@apex-plugins
copilot plugin install apex-diagrams@apex-plugins
copilot plugin install apex-rfi-rfp@apex-plugins
copilot plugin install apex-ops@apex-plugins
```

If plugins are already installed, close VS Code and Copilot App, then update every installed Copilot CLI plugin:

```bash
copilot plugin marketplace update
copilot plugin update --all
copilot plugin list
```

`copilot plugin update --all` updates every installed plugin, including all four APEX packages and the mandatory `microsoft-docs@awesome-copilot` and `azure@awesome-copilot` prerequisites together. It is not an APEX-only command. Use `copilot plugin list` to verify the packages and confirm all four APEX packages report `1.9.0`.

On the **Minimal Dev Container** track, copy `.devcontainer/` from `jonathan-vella/apex-microhack` into your cloned repository folder, open the repository in VS Code, and run **Dev Containers: Reopen in Container** (`F1`). Its `postCreateCommand` installs `@github/copilot`, both mandatory prerequisites, and all four APEX packages automatically.

---

## Step 5: Open in Visual Studio Code and verify

Open your workshop repository in VS Code (from GitHub Desktop or `code .`).

![GitHub Desktop Open in Visual Studio Code button](../../../assets/images/getting-started/03-github-desktop-open-vscode.png)

1. Reload VS Code if it was already open when you installed the plugin.
2. Open Copilot Chat (`Ctrl+Alt+I`) and select `APEX` in the agent picker.
3. Run `/apex-health` and confirm all checks pass.
4. Follow [Kickoff Onboarding](../setup/#kickoff-onboarding) (`/apex-onboard` and `.gitignore` check).
5. If running live Challenge 3 checks on your own dedicated sandbox subscription, follow [Azure Policy Setup](../setup/#azure-policy-setup) (shared subscriptions are not supported).

---

## What to do next

Once `/apex-health` passes and you have completed the [Setup Guide](../setup/) checks, read [Workshop Prep](../workshop-prep/) for the Acme Cloud Practice EMEA scenario before event day.
