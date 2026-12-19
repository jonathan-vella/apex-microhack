---
title: Governance Scripts
description: Why, where, who, and how to deploy, verify, and remove microhack Azure Policies on a dedicated sandbox subscription
sidebar:
  order: 2
---

Three PowerShell 7+ (`pwsh`) scripts in [`scripts/`](https://github.com/jonathan-vella/apex-microhack/tree/main/scripts) manage the `microhack-*` Azure Policy lifecycle for **Challenge 3 (`Deliver — MedFresh`)**.

:::caution[One dedicated sandbox subscription per student — shared subscriptions out of scope]
Never run these scripts on a production subscription or a shared subscription. Every student running live Challenge 3 checks uses **one dedicated non-production / sandbox Azure subscription** (Visual Studio, Pay-As-You-Go, CSP, EA, or partner sandbox). If you do not have a dedicated sandbox subscription or lack policy write permissions, skip these scripts and use Challenge 3's **Offline Static Comparison** route.
:::

---

## Why, Where, Who, and How

- **Why deploy Azure Policy when zero resources are deployed?** You never create Azure workload resources ($0 compute/storage spend), *but* Challenge 3 simulates MedFresh's landing zone enforcing 8 `microhack-*` `Deny` policies (including a mandatory `Project` tag absent from the CoE Master `university` template). Assigning real Azure Policy definitions (free ARM control-plane metadata) lets you run **live** `APEX` governance discovery against ARM and catch real policy drift.
- **Where are policies assigned?** At the **Subscription scope** (`/subscriptions/<subscription-id>`) of your dedicated sandbox subscription. All 8 assignments use the `microhack-*` prefix so `Remove-GovernancePolicies.ps1` deletes only workshop assignments.
- **Who runs them and when?**
  - **BYO individual sandbox subscription:** **You** run `Setup-GovernancePolicies.ps1` at least **30 minutes before Challenge 3** (ARM policy propagation takes 5–15 minutes) and run `Remove-GovernancePolicies.ps1` at Wrap-up.
  - **Organizer-vended individual subscriptions:** Your **facilitator** (or you, if granted `Owner` / `Resource Policy Contributor`) runs `Setup-GovernancePolicies.ps1` on each student's dedicated subscription 30+ minutes before Challenge 3 and removes them at Wrap-up.
- **How to run them safely:** Always execute the scripts **manually in a terminal `cd`'d into your sibling `apex-microhack/scripts` clone** (outside `acme-workshop`). Do not ask `APEX` inside `acme-workshop` to run `az policy` mutations and never open APEX Step 6 just to seed policies. The Agent Plugins 1.1.0 root hook applies `pretool-guard.mjs` in Copilot CLI and Copilot App, denying direct mutating `az`/`azd`/`terraform` command strings in active APEX sessions when Step 6 is inactive.

---

## Prerequisites

Requires **PowerShell 7+** (`pwsh >= 7.0` — Windows PowerShell 5.1 is blocked via `#Requires -Version 7.0`), **Azure CLI** (`az`), and **Owner** or **Resource Policy Contributor** on the dedicated sandbox subscription:

```bash
pwsh --version
az --version
az login
az account set --subscription "<your-subscription-id>"
az account show --query "{Name:name, Id:id}" -o table
```

---

## 1. Setup-GovernancePolicies.ps1

[View source on GitHub](https://github.com/jonathan-vella/apex-microhack/blob/main/scripts/Setup-GovernancePolicies.ps1)

Deploys 8 idempotent `Deny`-effect policy assignments at subscription scope (existing `microhack-*` assignments are skipped automatically).

**macOS / Linux / Dev Container:**

```bash
cd ../apex-microhack/scripts
pwsh -File ./Setup-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" -WhatIf
pwsh -File ./Setup-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" '-Confirm:$false'
```

**Windows (`pwsh` 7+):**

```powershell
Set-Location C:\repos\apex-microhack\scripts
pwsh -File .\Setup-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" -WhatIf
pwsh -File .\Setup-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" -Confirm:$false
```

### Policies Deployed

| Assignment Name | Policy | Effect | Constraint |
| --- | --- | --- | --- |
| `microhack-allowed-locations` | Allowed locations | Deny | `swedencentral`, `germanywestcentral`, `global` only |
| `microhack-require-environment-tag` | Require tag: Environment | Deny | All resources must have an `Environment` tag |
| `microhack-require-project-tag` | Require tag: Project | Deny | All resources must have a `Project` tag (missing from CoE Master!) |
| `microhack-sql-aad-only-auth` | SQL Microsoft Entra ID-only auth | Deny | No SQL password authentication |
| `microhack-storage-https-only` | Storage HTTPS only | Deny | `supportsHttpsTrafficOnly: true` |
| `microhack-storage-min-tls` | Storage min TLS 1.2 | Deny | `minimumTlsVersion: 'TLS1_2'` |
| `microhack-storage-no-public-blob` | Storage no public blob | Deny | `allowBlobPublicAccess: false` |
| `microhack-appservice-https` | App Service HTTPS only | Deny | `httpsOnly: true` |

---

## 2. Get-GovernanceStatus.ps1

[View source on GitHub](https://github.com/jonathan-vella/apex-microhack/blob/main/scripts/Get-GovernanceStatus.ps1)

Verifies that all 8 `microhack-*` assignments exist on the subscription with `EnforcementMode: Default` and summarizes compliance state where evaluated:

**macOS / Linux / Dev Container:**

```bash
cd ../apex-microhack/scripts
pwsh -File ./Get-GovernanceStatus.ps1 -Subscription "<your-subscription-id>" -MicrohackOnly
```

**Windows (`pwsh` 7+):**

```powershell
Set-Location C:\repos\apex-microhack\scripts
pwsh -File .\Get-GovernanceStatus.ps1 -Subscription "<your-subscription-id>" -MicrohackOnly
```

:::note
On an empty sandbox subscription with zero deployed resources, `State` shows **`Assigned`** (`Compliant: -`, `NonCompliant: -`) because Azure Policy has no resources to evaluate yet. Confirm all **8** `microhack-*` rows appear with `EnforcementMode: Default` and allow **5–15 minutes** after creation for ARM policy enforcement to propagate before running Challenge 3.
:::

---

## 3. Remove-GovernancePolicies.ps1

[View source on GitHub](https://github.com/jonathan-vella/apex-microhack/blob/main/scripts/Remove-GovernancePolicies.ps1)

Removes all `microhack-*` policy assignments at Wrap-up to restore your sandbox subscription:

**macOS / Linux / Dev Container:**

```bash
cd ../apex-microhack/scripts
pwsh -File ./Remove-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" -WhatIf
pwsh -File ./Remove-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" '-Confirm:$false'
```

**Windows (`pwsh` 7+):**

```powershell
Set-Location C:\repos\apex-microhack\scripts
pwsh -File .\Remove-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" -WhatIf
pwsh -File .\Remove-GovernancePolicies.ps1 -Subscription "<your-subscription-id>" -Confirm:$false
```

---

## Troubleshooting

| Symptom | Cause | Solution |
| --- | --- | --- |
| `The script ... cannot be run because it contains a "#requires" statement for version 7.0` | Invoked via Windows PowerShell 5.1 (`powershell.exe`) | Run with `pwsh` (`winget install Microsoft.PowerShell` if needed) |
| `AuthorizationFailed` | Missing policy write role | Use an account with `Owner` or `Resource Policy Contributor`, or use Challenge 3's Offline Static Comparison route |
| Live discovery or `what-if` misses newly created policies | ARM propagation window | Wait 5–15 minutes after running `Setup-GovernancePolicies.ps1` |
