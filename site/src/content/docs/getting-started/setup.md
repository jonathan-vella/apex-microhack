---
title: Setup Guide
description: Pre-event readiness guide for individual students — APEX v1.9.0 Agent Plugins 1.1.0 package setup, local and dev container tracks, dedicated sandbox Azure Policy setup, and cleanup
sidebar:
  order: 2
---

<!-- markdownlint-disable MD033 -->

> Canonical pre-event readiness page for individual APEX MicroHack participants.

---

## Who This Is For

- **Individual participants**: Every student works independently in their own clean private GitHub repository (`acme-workshop`). Complete this page before event day so you start Challenge 1 without delay.
- **Facilitators**: Confirm every student has a dedicated non-production/sandbox subscription (if running live Challenge 3) or uses Challenge 3's offline static route.
- **Self-guided learners**: Follow the exact same steps at your own pace.

:::caution

Work in your own **clean private repository** (`acme-workshop`), **and** keep a separate sibling clone of [`jonathan-vella/apex-microhack`](https://github.com/jonathan-vella/apex-microhack) (`../apex-microhack` or `C:\repos\apex-microhack`) for starter assets and scripts. Do not work directly inside `apex-microhack` or clone the retired `apex-accelerator` template.

:::

---

## Participation Gate

Run this gate before the event starts.

### Universal Requirements (Required for Every Student)

| # | Check | How to verify | Why it blocks |
|---|---|---|---|
| 1 | **Plugins installed** | `copilot plugin list` shows the two mandatory prerequisites and all four APEX packages | Required for `APEX`, hidden specialists, skills, and MCP capabilities |
| 2 | **Runtime health passes** | `/apex-health` passes for Node 26, Python 3.15 FTS5, local `apex-mcp`, the prerequisite plugins, and `openpyxl` | Broken runtimes, missing prerequisites, or MCP errors stop workflow stages |
| 3 | **`APEX` agent & model access** | `APEX` appears in the agent picker and your organization permits the selected model and subagent tools | A blocked agent or model stops delegation and `rubber-duck` reviews |
| 4 | **Two sibling repositories ready** | Clean private `acme-workshop` repo **plus** sibling `apex-microhack` clone (`starter-kit/` and `scripts/import-coe-archetype.mjs` present) | All challenges copy seeded inputs or run the CoE importer from `apex-microhack` |

### Live Challenge 3 Azure Requirements (Optional — Offline Fallback Supported)

If you want to run **live** Azure Policy discovery and `az deployment sub what-if` in Challenge 3 (instead of Challenge 3's fully supported offline static comparison + `bicep lint`/`build` route):

| # | Check | How to verify | Why it matters |
|---|---|---|---|
| 5 | **Dedicated individual sandbox subscription** | `az login && az account show` returns **your own** non-production/sandbox subscription (**shared subscriptions are out of scope**) | Prevents cross-student policy interference and protects production workloads |
| 6 | **Required RBAC & seeded `microhack-*` policies** | PowerShell 7+ (`pwsh --version`), `Owner` or `Contributor` + `Resource Policy Contributor` (to seed/remove policies), and `Get-GovernanceStatus.ps1 -MicrohackOnly` shows 8 `Assigned` policies | Required to seed `microhack-*` policies and run subscription-scope `what-if` |

---

## Prerequisites

### GitHub Copilot access and model policy

1. Sign in to GitHub in your chosen host (VS Code, GitHub Copilot CLI, or GitHub Copilot App).
2. Install `microsoft-docs@awesome-copilot`, `azure@awesome-copilot`, and all four APEX `v1.9.0` Agent Plugins 1.1.0 packages once through GitHub Copilot CLI (`>=1.0.128`). VS Code and Copilot App read `~/.copilot/installed-plugins/` automatically — do not install a duplicate copy inside VS Code.
3. Open your clean `acme-workshop` repository and confirm `APEX` appears in the agent picker. See [GitHub Copilot plan entitlements](https://docs.github.com/en/copilot/get-started/plans) if you need to check model policy.

### MCP capability providers

The core `apex@apex-plugins` package registers one local stdio MCP server. The mandatory official plugins provide Microsoft Learn and live Azure capabilities:

| Provider | Purpose |
|---|---|
| `apex-mcp` | Local offline stdio server with 8 tools: session recall, `apex_cost`, governance, IaC checks, reviews, catalog, and health |
| `microsoft-docs@awesome-copilot` | Official Microsoft Learn documentation search and retrieval |
| `azure@awesome-copilot` | Official live Azure MCP capabilities and service skills; APEX keeps them within read-only or explicitly approved workflow boundaries |

Do not add a workspace `.vscode/mcp.json` or `.mcp.json` for these capabilities. `apex-diagrams@apex-plugins` supplies 4K Python rendering; when it is unavailable, core `apex` uses its editable Mermaid fallback.

### Choose your environment track

| Track | Best for | What it installs |
|---|---|---|
| **Local host** | Machines where you can install Node 26, Python 3.15 + `openpyxl`, `pwsh` 7+, and Azure/Bicep CLIs natively (Windows, WSL2, Linux, Apple Silicon macOS) | Host runtimes, two mandatory prerequisite plugins, and all four APEX packages in `~/.copilot/installed-plugins/` |
| **Minimal Dev Container** | Locked-down corporate laptops or Intel Macs | Runtime-only container (Node 26, Python 3.15 FTS5 + `openpyxl`, `pwsh` 7+, `az`, `bicep`, `@github/copilot`, and `postCreateCommand` installing all six plugins) |

<details>
<summary>Local host runtime prerequisites</summary>

| Tool | Required version | Purpose |
|---|---|---|
| GitHub Copilot CLI | `>=1.0.128` | Agent Plugins 1.1.0 install, update, portable hooks, and CLI sessions |
| Node.js | `26 LTS` (`>=26.13.1`) | Runs `apex-mcp`, imported scripts, and `pretool-guard.mjs` |
| Python | `>=3.15.0` with SQLite FTS5 + `openpyxl` | Recall index, 4K diagrams, and `/apex-rfi-rfp` workbook auditors (`pip install openpyxl`) |
| PowerShell (`pwsh`) | `>=7.2` | Runs `scripts/*Governance*.ps1` policy lifecycle scripts (Windows PowerShell 5.1 is not supported) |
| Azure CLI (`az`) | `>=2.55.0` | Optional live Azure Policy discovery and `az deployment sub what-if` previews |
| Bicep CLI (`bicep`) | `>=0.21.0` | Bicep build and lint |
| Git | Current stable | Repository version control and pinned CoE import |

Automated host setup scripts are available in [`jonathan-vella/apex-plugins`](https://github.com/jonathan-vella/apex-plugins) (`setup-windows.ps1 -WithAzureTools`, `setup-macos.sh`, `setup-linux.sh`). Windows and WSL2 maintain separate `~/.copilot/installed-plugins/` directories and Azure CLI logins — pick one host OS and run all tools inside it.

</details>

<details>
<summary>Minimal Dev Container prerequisites</summary>

- **Container runtime**: [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Rancher Desktop / Podman Desktop / Colima on Windows/macOS; Docker Engine on Linux).
- **VS Code extensions**:

```bash
code --install-extension ms-vscode-remote.remote-containers
code --install-extension github.copilot-chat
```

</details>

### Network access

Confirm outbound HTTPS to `github.com`, `api.github.com`, `copilot.github.com`, `api.githubcopilot.com`, `*.githubusercontent.com`, `*.azure.com`, `*.microsoft.com`, `login.microsoftonline.com`, `learn.microsoft.com`, `apexops.pro`, `registry.npmjs.org`, `pypi.org`, `mcr.microsoft.com`, and `ghcr.io`.

---

## Azure Policy Setup

:::caution[One dedicated sandbox subscription per student — no shared subscriptions]
Shared subscriptions are **out of scope**. Every student running live Challenge 3 checks must use **their own dedicated non-production / sandbox Azure subscription** (Visual Studio, Pay-As-You-Go, CSP, EA, or partner sandbox — Azure Pass is not compatible, and never use a production subscription). If you do not have a dedicated sandbox subscription, skip this section and use Challenge 3's **Offline Static Comparison** route.
:::

- **Why deploy Azure Policy when zero resources are deployed?** You never create Azure workload resources ($0 compute/storage spend), *but* Challenge 3 (`Deliver — MedFresh`) simulates a client landing zone enforcing 8 `microhack-*` `Deny` policies (including a mandatory `Project` tag missing from the CoE Master). Assigning real Azure Policy definitions (free ARM control-plane metadata) lets you run **live** `APEX` governance discovery against ARM and catch real policy drift.
- **Where is it deployed?** At the **Subscription scope** (`/subscriptions/<subscription-id>`) of your dedicated sandbox subscription. All 8 assignments use the `microhack-*` prefix so they can be removed cleanly in one command.
- **Who runs it and when?**
  - **BYO sandbox subscription:** **You** run `Setup-GovernancePolicies.ps1` during Setup or Kickoff (**at least 30 minutes before Challenge 3**, as ARM policy propagation takes 5–15 minutes; requires `Owner` or `Resource Policy Contributor`), and run `Remove-GovernancePolicies.ps1` at Wrap-up.
  - **Organizer-vended individual subscriptions:** Either your facilitator pre-runs `Setup-GovernancePolicies.ps1` on each student's dedicated subscription 30+ minutes before Challenge 3 (and removes them at Wrap-up), or you run it yourself if granted `Owner` / `Resource Policy Contributor`.
- **How to run it safely (outside your APEX workspace):** Run the PowerShell 7 (`pwsh`) scripts **manually in a terminal `cd`'d into your sibling `apex-microhack/scripts` clone** (never inside `acme-workshop`, and never open APEX Step 6 just to seed policies). The APEX portable root `hooks.json` guard is advisory, not an Azure RBAC firewall: it denies unapproved mutating `az`/`azd`/`terraform` calls and repo-root `azure.yaml` or `.azure/plan.md` writes in active APEX sessions. Copilot CLI consumes the Agent Plugins 1.1.0 result; Copilot App uses its compatibility bridge to run the same guard script safely. A host that invokes both paths receives the same deny decision, while permitted commands return no hook opinion. APEX contracts keep `azd` manifests co-located at `infra/{bicep|terraform}/{project}/azure.yaml` (`infra.path: .`) and allow read-only `azd provision --preview` before Step 6:

**macOS / Linux / Dev Container (Bash + `pwsh`):**

```bash
az login
cd ../apex-microhack/scripts
pwsh -File ./Setup-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" '-Confirm:$false'
pwsh -File ./Get-GovernanceStatus.ps1 -Subscription "<your-subscription-id>" -MicrohackOnly
```

**Windows (`pwsh` 7+):**

```powershell
az login
Set-Location C:\repos\apex-microhack\scripts
pwsh -File .\Setup-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" -Confirm:$false
pwsh -File .\Get-GovernanceStatus.ps1 -Subscription "<your-subscription-id>" -MicrohackOnly
```

Confirm `Get-GovernanceStatus.ps1 -MicrohackOnly` lists all **8** `microhack-*` assignments with `EnforcementMode: Default` (`State: Assigned` is expected on an empty sandbox subscription with zero resources; wait 5–15 minutes after creation for ARM policy enforcement to propagate). See [Governance Scripts](../../reference/governance-scripts/) for full details.

---

## Setup Steps

<details>
<summary>1. Clone apex-microhack AND create your clean private workshop repository</summary>

Keep `apex-microhack` (read-only starter kits and scripts) and `acme-workshop` (your private working repo) side by side in the same parent folder:

**macOS / Linux:**

```bash
mkdir -p ~/repos && cd ~/repos
git clone https://github.com/jonathan-vella/apex-microhack.git

# Create a new Private repo named acme-workshop on GitHub (initialized with README.md), then clone it alongside apex-microhack:
git clone https://github.com/YOUR-OWNER/acme-workshop.git
cd acme-workshop
test -f ../apex-microhack/scripts/import-coe-archetype.mjs && echo "Sibling apex-microhack verified"
```

**Windows (`pwsh` 7+):**

```powershell
New-Item -ItemType Directory -Force C:\repos | Out-Null
Set-Location C:\repos
git clone https://github.com/jonathan-vella/apex-microhack.git

# Create a new Private repo named acme-workshop on GitHub (initialized with README.md), then clone it alongside apex-microhack:
git clone https://github.com/YOUR-OWNER/acme-workshop.git
Set-Location C:\repos\acme-workshop
Test-Path C:\repos\apex-microhack\scripts\import-coe-archetype.mjs
```

</details>

<details>
<summary>2. Install APEX (Local Host track)</summary>

Skip if using the [Dev Container track](#dev-container-track). Run in a terminal with Copilot CLI `>=1.0.128` and Python 3.15+.

For a fresh installation:

**macOS / Linux:**

```bash
python3 -m pip install openpyxl
copilot plugin marketplace update
copilot plugin install microsoft-docs@awesome-copilot
copilot plugin install azure@awesome-copilot
copilot plugin marketplace add jonathan-vella/apex-plugins
copilot plugin install apex@apex-plugins
copilot plugin install apex-diagrams@apex-plugins
copilot plugin install apex-rfi-rfp@apex-plugins
copilot plugin install apex-ops@apex-plugins
```

**Windows (`pwsh` 7+):**

```powershell
python -m pip install openpyxl
copilot plugin marketplace update
copilot plugin install microsoft-docs@awesome-copilot
copilot plugin install azure@awesome-copilot
copilot plugin marketplace add jonathan-vella/apex-plugins
copilot plugin install apex@apex-plugins
copilot plugin install apex-diagrams@apex-plugins
copilot plugin install apex-rfi-rfp@apex-plugins
copilot plugin install apex-ops@apex-plugins
```

Reload VS Code or Copilot App after installing so `~/.copilot/installed-plugins/` is loaded.

For an existing installation, close VS Code and Copilot App first, then update every installed Copilot CLI plugin:

```bash
copilot plugin marketplace update
copilot plugin update --all
copilot plugin list
```

`copilot plugin update --all` updates every installed plugin, including all four APEX packages and the mandatory `microsoft-docs@awesome-copilot` and `azure@awesome-copilot` prerequisites together. It is not an APEX-only command. Use `copilot plugin list` to verify that the expected packages are installed; the list must show `1.9.0` for all four APEX packages. For immutable enterprise resolution, resolve the peeled v1.9.0 tag after publication with `git ls-remote https://github.com/jonathan-vella/apex-plugins 'refs/tags/v1.9.0^{}'` and pin the returned commit in `.github/copilot/settings.json`.

</details>

### Dev Container Track

<details>
<summary>2b. Open the minimal runtime-only Dev Container (alternative to local host)</summary>

1. Copy `.devcontainer/` from your sibling `apex-microhack` clone into `acme-workshop`.
2. Open `acme-workshop` in VS Code, press `F1`, and run **Dev Containers: Reopen in Container**.
3. Wait for `postCreateCommand` (`openpyxl`, `@github/copilot`, both prerequisite plugins, and all four APEX packages) to complete, then verify:

```bash
node --version && python3 -c "import openpyxl, sqlite3; print('OK')" && pwsh --version && az version && bicep --version && copilot --version
test -f ../apex-microhack/scripts/import-coe-archetype.mjs && echo "Sibling apex-microhack ready"
```

*(Note: `.devcontainer/post-create.sh` automatically clones a read-only sibling `../apex-microhack` inside the container filesystem so every `../apex-microhack/...` command in Challenges 1–4 works out of the box.)*

</details>

---

## Kickoff Onboarding

Complete this 15-minute procedure pre-event (recommended) or during the **09:00–09:45 Kickoff** inside `acme-workshop` (**do not run `/apex-start` yet** — you start projects inside Challenges 1–4):

1. **Verify runtime health:** Open `acme-workshop`, select `APEX`, and run `/apex-health` to confirm Node 26, Python 3.15 FTS5, local `apex-mcp`, and the mandatory `awesome-copilot` prerequisite plugins are green.
2. **Onboard your repository:** Run `/apex-onboard`, select `repo-hygiene`, `git-hooks`, `copilot-hooks`, and `ci-iac-validation` (inspect—do not execute—the optional `governance-baseline` Entra OIDC bootstrap script), review `--dry-run`, confirm apply, and commit the onboarding files.
3. **Isolate private policy scratch:** Confirm `.gitignore` includes `agent-output/**/tmp/` so Challenge 3 live subscription policy discovery never leaks into Git.
4. **Record your manual-effort baseline:** Jot down 4 quick numbers in a scratch note — how many hours it normally takes you manually to deliver (a) a 5-pillar WAF review + `.xlsx` register, (b) a priced multi-region architecture + 4K diagram + ADR, (c) an adapted Bicep landing-zone preview + operations runbook, and (d) a forensic RFP workbook audit + 12-clause compliance matrix. You will compare these against your actual workshop times in **Challenge 5**.

---

## Ready-to-Start Check

- [ ] Clean private `acme-workshop` repository cloned alongside `apex-microhack` (`starter-kit/` and `scripts/import-coe-archetype.mjs` verified).
- [ ] Local host runtimes (`node`, `python`/`python3` + `openpyxl`, `pwsh` 7+, `az`, `bicep`) or `.devcontainer/` working.
- [ ] `microsoft-docs@awesome-copilot`, `azure@awesome-copilot`, and all four APEX packages installed once via Copilot CLI; `/apex-health` passes; `APEX` agent visible in picker.
- [ ] Completed [Kickoff Onboarding](#kickoff-onboarding) (`/apex-onboard` applied; `agent-output/**/tmp/` in `.gitignore`).
- [ ] Dedicated individual sandbox subscription signed in with 8 `microhack-*` policies `Assigned` (**or** confirmed using Challenge 3's offline static route).

---

## Cleanup

Because this workshop is **preview-only (zero live Azure deployments)**, no Azure resource groups or billable runtime resources are created. At wrap-up:

1. Remove the 8 `microhack-*` policy assignments from your dedicated sandbox subscription (run by you on BYO subscriptions, or by your facilitator on organizer-vended individual subscriptions) from your sibling `apex-microhack/scripts` folder:

   ```powershell
   pwsh -File .\Remove-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" -Confirm:$false
   ```

2. Confirm zero `rg-medfresh*` resource groups exist:

   ```bash
   az group list --query "[?starts_with(name, 'rg-medfresh')]" -o table
   ```

3. Verify `agent-output/**/tmp/` remains untracked and unpushed in `acme-workshop`.

---

## Need Help?

- Use the [Copilot Guide](../../guides/copilot-guide/) for `APEX` usage, slash commands, and prompting tips.
- Use [Governance Scripts](../../reference/governance-scripts/) for Azure Policy setup, verification, and removal details.
- Use [Troubleshooting](../../reference/troubleshooting/) if `/apex-health`, Azure auth, or container startup fails.
- Read [Workshop Prep](../workshop-prep/) next for the Acme Cloud Practice EMEA scenario.
