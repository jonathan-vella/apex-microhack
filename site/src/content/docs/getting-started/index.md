---
title: Getting Started
description: Start here for setup, workshop prep, and the participant journey
sidebar:
  order: 1
---

APEX MicroHack is a one-day **individual** exercise for **Microsoft Partner** consultants and architects. Working in your own clean private repository as an **Acme Cloud Practice** consultant, you use GitHub Copilot and the APEX package set to improve time to market, delivery speed, quality, and repeatability — while cutting manual effort on documentation, architecture diagrams, pricing, and RFP/RFI audits.

Start here if you are preparing for the event or running the workshop on your own. Your hands-on work happens in a clean private repository (`acme-workshop`) alongside a sibling clone of `jonathan-vella/apex-microhack` for starter assets and scripts.

## What You Will Do

- Clone `jonathan-vella/apex-microhack`, create your clean private `acme-workshop` repository alongside it, install the two mandatory prerequisites and all four APEX packages (locally or via `.devcontainer/`), and complete [Kickoff Onboarding](setup/#kickoff-onboarding) (`/apex-health` + `/apex-onboard`).
- Read the **Acme Cloud Practice** EMEA multi-client scenario (**FjordDirect** in Stockholm, **MedFresh** in Madrid & Lisbon, and **SkandiaMart** across Copenhagen, Frankfurt & Dubai).
- Work individually through the 5 blocks (**Assess → Design → Deliver → Win → Showcase**) using `APEX` — with **zero live Azure deployments** and **no scoring**.

## What You Need

- GitHub Copilot CLI (`>=1.0.115`) and a Copilot host (VS Code, Copilot CLI, or Copilot App) with an organization-permitted model.
- `microsoft-docs@awesome-copilot` and `azure@awesome-copilot`, plus `apex`, `apex-diagrams`, `apex-rfi-rfp`, and `apex-ops` from `jonathan-vella/apex-plugins`. Core `apex` bundles local `apex-mcp`; the official prerequisite plugins provide Microsoft Learn and live Azure capabilities.
- Local runtime prerequisites (Node 26, Python 3.15 with SQLite FTS5 and `openpyxl`, PowerShell 7+ `pwsh`, Azure CLI, and Bicep) **or** the minimal runtime-only `.devcontainer/` track.
- One **dedicated non-production / sandbox Azure subscription per student** (shared subscriptions are out of scope) for Challenge 3 live governance discovery and `az deployment sub what-if` — **or** use Challenge 3's fully supported offline static + compile-only fallback.
- A clean private workshop repository (`acme-workshop`) plus a sibling clone of `jonathan-vella/apex-microhack`.

## Start Here

1. [Setup Guide](setup/) for the pre-event checklist, sibling repo clone, plugin install, `openpyxl`, and [Azure Policy setup](setup/#azure-policy-setup).
2. [Workshop Prep](workshop-prep/) for the Acme EMEA multi-client scenario and guardrails.
3. *(Windows beginners, optional)* [Beginner Setup (Windows)](beginner-setup/) for a walkthrough of installing prerequisites on Windows 11.

:::note

Self-guided learners follow the same flow. Complete [Kickoff & Onboarding](setup/#kickoff-onboarding), read Workshop Prep, then start [C1: Assess](../challenges/challenge-1-assess/).

:::

## Quick Navigation

### Before the Event

| Task | Where |
|---|---|
| Beginner Windows setup | [Beginner Setup (Windows)](beginner-setup/) |
| Check true blockers | [Participation Gate](setup/#participation-gate) |
| Install tools and confirm access | [Prerequisites](setup/#prerequisites) |
| Create your clean repo and install APEX | [Setup Steps](setup/#setup-steps) |
| Read the scenario and roles | [Workshop Prep](workshop-prep/) |

### First 10 Minutes on Event Day

| Task | Where |
|---|---|
| Verify plugin and runtime health | [Verify Runtime Health](setup/#ready-to-start-check) |
| Confirm local host or dev container track | [Dev Container Track](setup/#dev-container-track) |
| Check Azure sign-in and `APEX` agent | [Participation Gate](setup/#participation-gate) |
| Start the first challenge | [C1: Assess](../challenges/challenge-1-assess/) |

### During the Workshop

| Need | Where |
|---|---|
| Challenge instructions | [Challenges](../challenges/) |
| Agent and prompting help | [Copilot Guide](../guides/copilot-guide/) |
| Quick commands | [Quick Reference Card](../guides/quick-reference-card/) |
| Troubleshooting help | [Troubleshooting](../reference/troubleshooting/) |

### After the Event

| Task | Where |
|---|---|
| Remove `microhack-*` Azure Policies | [Cleanup](setup/#cleanup) |
| Share feedback | [Feedback](../about/feedback/) |
