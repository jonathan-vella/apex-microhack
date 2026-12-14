---
title: Setup Guide
description: Pre-event readiness guide for APEX vNext plugin setup, local and dev container tracks, quota, costs, and cleanup
sidebar:
  order: 2
---

<!-- markdownlint-disable MD033 -->

> Canonical pre-event readiness page for APEX MicroHack participants.

---

## Who This Is For

- **Participants**: Complete this page before event day so your team can start on time.
- **Team leads**: Confirm your team's subscription, quota, and cleanup ownership.
- **Self-guided learners**: Follow the same steps when running the workshop outside a live event.

:::caution

Work in a clean private repository created for your team, not in this documentation repository. Install APEX once as a GitHub Copilot plugin (`apex@apex-plugins`). Do not clone the legacy `apex-accelerator` template.

:::

---

## Critical Blockers at a Glance

If any item below fails, your team is not ready to participate:

- GitHub Copilot CLI (`>=1.0.115`) cannot install `apex@apex-plugins` or `/apex-health` fails.
- The `APEX` agent does not appear in your Copilot host (VS Code, Copilot CLI, or Copilot App), or your organization blocks the selected model or subagent tools.
- The bundled `apex-mcp` or read-only `apex-azure-mcp` server fails to start.
- No Azure subscription with the required access is assigned.
- More than one team is trying to share the same subscription.
- Not enough quota in `swedencentral`.
- Neither the local host runtime nor the minimal runtime-only Dev Container works on your machine.

Resolve blockers before event day. Do not leave them for workshop morning.

---

## Prerequisites

### GitHub Copilot access and model policy

:::caution

APEX requires GitHub Copilot with an organization-permitted model and access to plugin agents and subagents. Copilot plans and organization policies change, so do not assume that only Business or Enterprise plans are compatible. Check the current [GitHub Copilot plan entitlements](https://docs.github.com/en/copilot/get-started/plans) and your organization's model policy.

:::

Before the event:

1. Sign in to GitHub in your chosen host (VS Code, GitHub Copilot CLI, or GitHub Copilot App) with the account you will use during the workshop.
2. Install `apex@apex-plugins` once through GitHub Copilot CLI (`>=1.0.115`). VS Code and Copilot App read the same `~/.copilot/installed-plugins/` directory automatically.
3. Do not install a second copy inside VS Code after installing through Copilot CLI. Duplicate installs cause conflicting agent registrations.
4. Open your clean workshop repository and confirm the `APEX` agent appears in the agent picker.

### Bundled MCP servers

APEX vNext bundles two stdio MCP servers inside `apex@apex-plugins` (`plugins/apex/mcp.json`). You do not maintain a workspace `.vscode/mcp.json` or `.mcp.json` for APEX.

| MCP server | Purpose |
|---|---|
| `apex-mcp` | Local stdio server with 8 tools for workflow state, deterministic retail pricing (`apex_cost`), governance, IaC checks, reviews, and health |
| `apex-azure-mcp` | Pinned `@azure/mcp@3.0.0` running read-only across 44 Azure namespaces |

The `astro-docs` server in this documentation repository is only for maintaining the docs site and is not part of the participant toolchain.

Current APEX reference: [MCP servers](https://apexops.pro/docs/architecture/mcp-servers/).

### Azure subscription and access

:::caution

This is a bring-your-own-subscription event. Azure is required because teams deploy real infrastructure, validate quota, apply governance constraints, and clean up real resources.

:::

| Subscription type | Compatible |
|---|---|
| Azure in CSP | Yes |
| Enterprise Agreement (EA) | Yes |
| Pay As You Go | Yes |
| Visual Studio subscription | Yes |
| Azure Free Account (with credit card) | Yes |
| **Azure Pass** | **No** |

- **One Azure subscription per team** is the only supported model. Shared subscriptions are not supported.
- **Owner** is the preferred role because facilitators deploy Azure Policy assignments for governance challenges.
- If your organization restricts Owner, confirm with your facilitator whether **Contributor** plus **Resource Policy Contributor** is accepted for your event.
- Your subscription must have enough quota in `swedencentral`. See [Quota and Estimated Costs](#quota-and-estimated-costs).

Verify with:

```bash
az login
az account show --output table
```

### Choose your environment track

APEX vNext runs on either a local host or a minimal runtime-only Dev Container. Pick one track before event day:

| Track | Best for | What it installs |
|---|---|---|
| **Local host** | Machines where you can install Node 26, Python 3.15, and Azure/IaC CLIs natively (Windows, WSL2, Linux, and macOS on Apple Silicon / M1+ with Homebrew) | Host runtimes + `apex@apex-plugins` in `~/.copilot/installed-plugins/` |
| **Minimal Dev Container** | Locked-down corporate laptops where local runtime installs are restricted, or Intel Macs (alternatively use GitHub Codespaces or Remote Linux) | Runtime-only container (Node 26, Python 3.15 with FTS5, `az`, `bicep`, `terraform`, `@github/copilot`, and `postCreateCommand` installing `apex@apex-plugins`) with zero synced agents or workspace MCP files |

<details>
<summary>Local host runtime prerequisites</summary>

| Tool | Required version | Purpose |
|---|---|---|
| GitHub Copilot CLI | `>=1.0.115` | Plugin marketplace install and CLI sessions |
| Node.js | `26 LTS` (`>=26.13.1`) | Runs `apex-mcp`, `apex-azure-mcp`, and `pretool-guard.mjs` |
| Python | `>=3.15.0` with SQLite FTS5 | Recall index and diagram generation |
| Azure CLI (`az`) | `>=2.55.0` | Live Azure Policy discovery, previews, and Step 6 deploy |
| Bicep CLI (`bicep`) | `>=0.21.0` | Bicep build, lint, and ARM preflight (Bicep track) |
| Terraform (`terraform`) | `>=1.11.0` | `terraform fmt`, `validate`, and `plan` (Terraform track) |
| Git | Current stable | Repository version control |

Automated setup scripts are available in [`jonathan-vella/apex-plugins`](https://github.com/jonathan-vella/apex-plugins): `setup-windows.ps1` (pass `-WithAzureTools` on Windows), `setup-macos.sh` on Apple Silicon macOS (Homebrew), and `setup-linux.sh` on Linux/WSL2. See [APEX Host setup](https://apexops.pro/docs/start-here/host-setup/) for platform-specific install commands.

Windows and WSL2 maintain separate `~/.copilot/installed-plugins/` directories, `PATH` entries, and Azure CLI token caches. Pick one host per workspace and run both Copilot and Azure CLI inside that same host.

</details>

<details>
<summary>Minimal Dev Container prerequisites</summary>

Use a local container runtime and VS Code with the Dev Containers extension:

- **Windows or macOS**: [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or [Rancher Desktop](https://rancherdesktop.io/), [Podman Desktop](https://podman-desktop.io/), [Colima](https://github.com/abiosoft/colima))
- **Linux**: [Docker Engine](https://docs.docker.com/engine/install/)
- **VS Code extensions**:

```bash
code --install-extension ms-vscode-remote.remote-containers
code --install-extension github.copilot-chat
```

</details>

### Network access

Confirm your network allows outbound HTTPS to:

| Service | Domains |
|---|---|
| GitHub | `github.com`, `api.github.com` |
| GitHub Copilot | `copilot.github.com`, `api.githubcopilot.com`, `*.githubusercontent.com` |
| Azure | `*.azure.com`, `*.microsoft.com`, `login.microsoftonline.com` |
| Microsoft Learn and APEX docs | `learn.microsoft.com`, `apexops.pro` |
| `npm` and PyPI (plugin/runtime install) | `registry.npmjs.org`, `pypi.org` |
| Terraform registry | `registry.terraform.io` |
| Container registries (Dev Container track) | `mcr.microsoft.com`, `ghcr.io` |

---

## Participation Gate

:::tip

Run this gate before the event starts. Every item below is a true blocker.

:::

| # | Check | How to verify | Why it blocks |
|---|---|---|---|
| 1 | **Plugin installed** | `copilot plugin list` shows `apex@apex-plugins` | Required for `APEX`, hidden specialists, skills, and MCP servers |
| 2 | **Runtime health passes** | `/apex-health` passes for Node 26, Python 3.15 FTS5, `apex-mcp`, and `apex-azure-mcp` | Broken runtimes or MCP servers stop workflow stages |
| 3 | **`APEX` agent and model access** | `APEX` appears in the agent picker and your organization permits the selected model and subagent tools | A blocked agent or model stops delegation and reviews |
| 4 | **Clean workshop repository** | Team has a clean private repository (with optional `/apex-onboard` modules) | All workshop artifacts and IaC live in your team repository |
| 5 | **Azure subscription with required access** | `az login && az account show` succeeds and target permissions are confirmed | You cannot discover live policies, preview, or deploy without it |
| 6 | **One subscription per team** | Confirm with your facilitator or team lead | Shared subscriptions are not supported |
| 7 | **Quota in `swedencentral`** | `az vm list-usage -l swedencentral -o table` | Insufficient quota blocks deployment |

:::caution

If any gate item fails, resolve it before the event or contact your facilitator immediately.

:::

---

## Setup Steps

:::tip

Complete all steps below before event day so your team starts Challenge 1 without delay.

:::

<details>
<summary>1. Create a clean workshop repository</summary>

:::tip

**New to GitHub or Windows setup?** Follow [Beginner Setup (Windows)](../beginner-setup/) for a step-by-step walkthrough.

:::

1. Create a new **Private** repository on GitHub for your team (for example `freshconnect-workshop`), initialized with a `README.md`.
2. Clone it locally:

```bash
git clone https://github.com/YOUR-OWNER/freshconnect-workshop.git
cd freshconnect-workshop
```

</details>

<details>
<summary>2. Install APEX (Local Host track)</summary>

Skip this step if you are using the [Dev Container track](#dev-container-track).

Run these two commands in a terminal with GitHub Copilot CLI `>=1.0.115`:

```bash
copilot plugin marketplace add jonathan-vella/apex-plugins
copilot plugin install apex@apex-plugins
```

If your organization mirrors `github/awesome-copilot`, install from that catalog instead:

```bash
copilot plugin marketplace add github/awesome-copilot
copilot plugin install apex@awesome-copilot
```

Reload VS Code or Copilot App after installing so the host picks up `~/.copilot/installed-plugins/`. On Windows, close VS Code and Copilot App before updating or uninstalling the plugin so running MCP server processes do not lock plugin files.

</details>

### Dev Container Track

<details>
<summary>2b. Open the minimal runtime-only Dev Container (alternative to local host)</summary>

Use this track if corporate laptop policies block local installation of Node 26, Python 3.15, Azure CLI, Bicep, or Terraform.

The `.devcontainer/` folder in [`jonathan-vella/apex-microhack`](https://github.com/jonathan-vella/apex-microhack/tree/main/.devcontainer) is a minimal runtime-only container with zero synced agents, zero copied skills, and zero workspace MCP files. It installs only:

- Node.js 26
- Python 3.15 with SQLite FTS5
- Azure CLI (`az`) and Bicep (`bicep`)
- Terraform (`terraform`)
- `@github/copilot` CLI
- `postCreateCommand` running `copilot plugin marketplace add jonathan-vella/apex-plugins` and `copilot plugin install apex@apex-plugins`

Steps:

1. Copy the `.devcontainer/` directory from `jonathan-vella/apex-microhack` into the root of your clean workshop repository.
2. Open your workshop repository in VS Code.
3. Press `F1` and run **Dev Containers: Reopen in Container**.
4. Wait for the build and `postCreateCommand` to finish.
5. Verify the runtimes in the container terminal:

```bash
node --version
python3 --version
az version
bicep --version
terraform version
copilot --version
```

</details>

<details>
<summary>3. Run /apex-health and /apex-onboard</summary>

Open your workshop repository in VS Code Copilot Chat, Copilot CLI (`copilot`), or Copilot App.

1. Run `/apex-health` to verify:
   - Plugin manifest and version (`apex@apex-plugins`)
   - Node.js `26 LTS` (`>=26.13.1`)
   - Python `3.15+` with SQLite FTS5
   - `apex-mcp` stdio startup (8 tools)
   - `apex-azure-mcp` (`@azure/mcp@3.0.0`) read-only launch (44 namespaces)
2. Run `/apex-onboard` to configure optional repository modules (governance baseline, git hooks, repo hygiene, or CI IaC validation) as needed by your team.
3. Commit any onboarding files added to your workshop repository:

```bash
git --no-pager status
git add -A && git commit -m "chore: onboard repository with apex"
git push
```

See [APEX Repo onboarding](https://apexops.pro/docs/start-here/repo-onboarding/) for module details.

</details>

<details>
<summary>4. Sign in to Azure</summary>

```bash
az login
az account set --subscription "<your-subscription-id>"
az account show --query "{Name:name, SubscriptionId:id, TenantId:tenantId}" -o table
```

</details>

<details>
<summary>5. Verify the APEX agent and start the workflow</summary>

Open Copilot Chat (`Ctrl+Alt+I`), Copilot CLI, or Copilot App, select the `APEX` agent, and run `/apex-start` (or prompt `APEX` directly):

```text
/apex-start
Start a new project named freshconnect using the Nordic Fresh Foods scenario.
Region: swedencentral. IaC tool: bicep (or terraform).
Capture requirements and ask us for any missing decisions. Do not deploy.
```

`APEX` is the single visible orchestrator. It dispatches 12 hidden specialist agents for bounded tasks, runs adversarial `rubber-duck` reviews, tracks state through `apex_session` and `apex_review`, and pauses for your approval at every consequential gate:

1. **Step 1: Requirements** (`requirements`) — writes `01-requirements.md` and structured state in `agent-output/freshconnect/_meta/00-session-state.json`.
2. **Step 2: Architecture** (`architect`, `cost-estimate-subagent`) — produces the WAF architecture assessment and deterministic retail cost estimate through `apex_cost`, reviewed by `rubber-duck`.
3. **Step 3: Design (optional)** (`design`) — produces Python architecture diagrams and ADRs when helpful.
4. **Step 3.5: Governance** (`governance`) — discovers live subscription and inherited Azure Policy assignments into `governance-constraints.json`.
5. **Step 4: IaC Plan** (`iac-planner`) — produces the implementation plan and `iac-contract.json` using AVM (Bicep) or AVM-TF (Terraform).
6. **Step 5: CodeGen** (`codegen`, `iac-validate-subagent`) — generates IaC code, validates lint/build/security/governance rules, and emits `05-iac-handoff.json`.
7. **Step 6: Deploy** (`deploy`, `iac-preview-subagent`, `policy-precheck-subagent`) — runs `what-if` or `terraform plan`, executes live L3 policy prechecks (`PROCEED` or `BLOCK`), and waits for explicit human approval before any cloud write. `pretool-guard.mjs` blocks mutating `az`, `azd`, and `terraform` commands until Step 6 is `in_progress` and approval is recorded.
8. **Step 7: As-Built** (`as-built`) — queries deployed Azure state read-only and writes evidence-backed documentation without modifying infrastructure.

To resume after a pause or in a new chat session, run:

```text
/apex-resume freshconnect
```

The MicroHack scores this work across eight workshop challenges. Challenges 5, 7, and 8 are workshop stages rather than numbered APEX workflow steps, and Challenge 4 sends the team back through affected decisions and approvals.

</details>

---

## Ready-to-Start Check

Confirm every item before event day:

- [ ] My team has a clean private workshop repository (not a clone of `apex-microhack`).
- [ ] Either local host prerequisites or the minimal runtime-only `.devcontainer/` track is working.
- [ ] `apex@apex-plugins` is installed via Copilot CLI (no duplicate VS Code install).
- [ ] `/apex-health` passes for Node 26, Python 3.15 FTS5, `apex-mcp`, and `apex-azure-mcp`.
- [ ] `/apex-onboard` has been run if our team wants optional onboarding modules.
- [ ] `APEX` appears in the Copilot agent picker and our organization permits the selected model and subagents.
- [ ] `az account show` returns our dedicated team subscription.
- [ ] My team has verified quota in `swedencentral` and named a cleanup owner.

---

## Quota and Estimated Costs

:::caution

Verify subscription quota before the microhack. Quota issues are one of the most common reasons teams lose time.

:::

<details>
<summary>Per-team resource profile</summary>

| Resource type | Quantity | SKU or tier | Region |
|---|---|---|---|
| Resource groups | 1-2 | N/A | Sweden Central |
| App Service plan | 1 | P1v3 or P1v4 (P1v3+), or S1 | Sweden Central |
| App Services | 1-2 | N/A | Sweden Central |
| Azure SQL server | 1 | N/A | Sweden Central |
| Azure SQL database | 1 | S0 or Basic | Sweden Central |
| Storage accounts | 1-2 | Standard_LRS | Sweden Central |
| Key Vault | 1 | Standard | Sweden Central |
| Application Insights | 1 | N/A | Sweden Central |
| Log Analytics workspace | 1 | Per-GB | Sweden Central |

</details>

<details>
<summary>Optional Challenge 4 disaster recovery resources</summary>

| Resource type | Quantity | SKU or tier | Region |
|---|---|---|---|
| Resource groups | 1 | N/A | Germany West Central |
| App Service plan | 1 | P1v3 or P1v4 (P1v3+), or S1 | Germany West Central |
| App Services | 1 | N/A | Germany West Central |
| Azure SQL database replica | 1 | S0 or Basic | Germany West Central |
| Storage account | 1 | Standard_GRS | Sweden Central |

Optional advanced services such as Front Door, Application Gateway, WAF, or Traffic Manager may increase quota and spend if your team chooses them.

</details>

<details>
<summary>Check quota and request increases</summary>

Use the Azure portal search for **Quotas**, filter by region, and review the resource families your team expects to deploy.

Useful CLI checks:

```bash
az vm list-usage --location swedencentral --output table
az storage account list --query "length(@)"
```

Common issues:

| Issue | Response |
|---|---|
| "Subscription not registered" | `az provider register --namespace Microsoft.Web` |
| "Quota exceeded" | Request an increase in Azure portal → Quotas |
| "Region not available" | Confirm with your facilitator before changing regions |
| "SKU not available in region" | Pick an approved alternative SKU |

:::caution

Request quota increases at least one week before the event when possible.

:::

</details>

<details>
<summary>Estimated event cost</summary>

| Configuration | Estimated cost for ~8 hours |
|---|---|
| Single team, core path | €5-10 |
| Single team with Challenge 4 DR work | €10-20 |

Delete all event resources immediately after the workshop to avoid unnecessary spend.

</details>

<details>
<summary>Optional pre-event quota smoke test</summary>

```powershell
az login
az account set --subscription "<your-subscription-id>"
az group create --name rg-quota-test --location swedencentral
az group delete --name rg-quota-test --yes --no-wait
```

</details>

---

## Cleanup

:::caution

The team lead is responsible for cleanup. Before leaving the event, delete team resources and confirm cleanup is complete. Do not leave workshop resources running overnight.

:::

Cleanup steps:

1. Delete all resource groups created during the microhack:

   ```bash
   az group delete -n rg-freshconnect-dev-swc --yes --no-wait
   # Repeat for any additional resource groups (e.g., secondary region)
   az group delete -n rg-freshconnect-dev-gwc --yes --no-wait
   ```

2. Ask your facilitator to remove governance policies from the team subscription.
   If you are running the workshop as a facilitator or self-guided owner, use the
   [Governance Scripts](../../reference/governance-scripts/) reference in this docs repo.

3. Verify cleanup is complete:

   ```bash
   az group list --query "[?starts_with(name, 'rg-freshconnect')]" -o table
   # Expected: empty result
   ```

Cleanup must be confirmed before the team leaves the event venue.

---

## Need Help?

- Ask your facilitator if you are blocked on subscription access, policy permissions, or quota approval.
- Use the [Copilot Guide](../../guides/copilot-guide/) for `APEX` usage, slash commands, and prompting tips.
- Use [Troubleshooting](../../reference/troubleshooting/) if `/apex-health`, Azure auth, or container startup fails.
- Review [APEX Quickstart](https://apexops.pro/docs/start-here/quickstart/) for plugin installation details.
- Review [Workshop Prep](../workshop-prep/) after setup if you still need the scenario and team-role context.
