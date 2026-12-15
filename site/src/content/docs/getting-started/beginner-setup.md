---
title: Beginner Setup (Windows)
description: Step-by-step Windows guide to create a clean workshop repository, install the APEX plugin, and open it in VS Code
sidebar:
  order: 3
---

<!-- markdownlint-disable MD033 -->

This page walks you through setting up a Windows 11 laptop from scratch for APEX vNext. If you already have Git, Node 26, Python 3.15, Azure CLI, and VS Code working, skip straight to the [Setup Guide](../setup/).

:::note

**macOS and Linux users**: this walkthrough is Windows-specific. Follow the cross-platform instructions in the [Setup Guide](../setup/) instead.

:::

---

## Step 1: Choose local host or minimal Dev Container

- **Local host (recommended when you can install tools):** Install Node.js 26, Python 3.15 + `openpyxl`, Azure CLI, Bicep, Git, and GitHub Copilot CLI directly on Windows (or inside WSL2).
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
| **Node.js 26 LTS** | [Download Node.js](https://nodejs.org/) | Requires `>=26.13.1` locally for `apex-mcp` and `apex-azure-mcp` (preinstalled in Dev Container) |
| **Python 3.15+** | [Download Python](https://www.python.org/) | Requires `>=3.15.0` with SQLite FTS5 (preinstalled in Dev Container) |
| **GitHub Copilot CLI** | `winget install GitHub.Copilot` (or `npm install -g @github/copilot`) | Requires `>=1.0.115` (preinstalled in Dev Container) |
| **Azure CLI + Bicep** | [Install Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli-windows) | Run `az bicep install` after installing Azure CLI (preinstalled in Dev Container) |
| **Terraform** | [Install Terraform](https://developer.hashicorp.com/terraform/install) | Required for the Terraform track (preinstalled in Dev Container) |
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

## Step 3: Create your clean workshop repository

1. Open GitHub and click **New** to create a new **Private** repository for your team (for example `freshconnect-workshop`).
2. Initialize it with a `README.md` and click **Create repository**.
3. Clone it locally using Git or GitHub Desktop:

```bash
git clone https://github.com/YOUR-OWNER/freshconnect-workshop.git
cd freshconnect-workshop
```

![Code dropdown showing Open with GitHub Desktop on your repository](../../../assets/images/getting-started/02-your-repo-open-github-desktop.png)

:::caution

Create a clean repository for your team. Do not clone `apex-microhack` (this docs repo) or the retired `apex-accelerator` template.

:::

---

## Step 4: Install the APEX plugin

On the **Local host** track, run:

```bash
copilot plugin marketplace add jonathan-vella/apex-plugins
copilot plugin install apex@apex-plugins
```

On the **Minimal Dev Container** track, copy `.devcontainer/` from `jonathan-vella/apex-microhack` into your cloned repository folder, open the repository in VS Code, and run **Dev Containers: Reopen in Container** (`F1`). Its `postCreateCommand` installs `@github/copilot` and `apex@apex-plugins` automatically.

---

## Step 5: Open in Visual Studio Code and verify

Open your workshop repository in VS Code (from GitHub Desktop or `code .`).

![GitHub Desktop Open in Visual Studio Code button](../../../assets/images/getting-started/03-github-desktop-open-vscode.png)

1. Reload VS Code if it was already open when you installed the plugin.
2. Open Copilot Chat (`Ctrl+Alt+I`) and select `APEX` in the agent picker.
3. Run `/apex-health` and confirm all checks pass.
4. Run `/apex-onboard` if your team wants optional governance baselines, git hooks, or CI validation.
5. Sign in to Azure with `az login` and confirm your team subscription.

---

## What to do next

Once `/apex-health` passes and you have completed the [Setup Guide](../setup/) checks, read [Workshop Prep](../workshop-prep/) for the Nordic Fresh Foods scenario and team roles before event day.
