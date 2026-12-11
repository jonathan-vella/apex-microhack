---
title: Getting Started
description: Start here for setup, workshop prep, and the participant journey
sidebar:
  order: 1
---

APEX MicroHack is a one-day team exercise where you use GitHub Copilot and the APEX plugin to move from business requirements to reviewed Azure architecture, governed IaC delivery, deployment evidence, and a final showcase.

Start here if you are preparing for the event or running the workshop on your own. Your hands-on work happens in a clean workshop repository with the [APEX plugin](https://github.com/jonathan-vella/apex-plugins) (`apex@apex-plugins`) installed. This docs repo is the guide for setup, scenario context, and challenge navigation.

## What You Will Do

- Install `apex@apex-plugins` locally or open the minimal runtime-only dev container before the event starts.
- Read the Nordic Fresh Foods scenario and assign team roles.
- Work through the challenges in order using `APEX` and its slash commands (`/apex-start`, `/apex-resume`, `/apex-health`, `/apex-onboard`).

## What You Need

- GitHub Copilot CLI (`>=1.0.115`) and a Copilot host (VS Code, Copilot CLI, or Copilot App) with an organization-permitted model.
- The `apex@apex-plugins` plugin installed from `jonathan-vella/apex-plugins`, which bundles `apex-mcp` and read-only `apex-azure-mcp` automatically.
- Local runtime prerequisites (Node 26, Python 3.15 with FTS5, Azure CLI, Bicep, and Terraform) **or** the minimal runtime-only `.devcontainer/` track for locked-down corporate laptops.
- One Azure subscription per team with the required access and quota in `swedencentral`.
- A clean private workshop repository for your team.

## Start Here

1. [Setup Guide](setup/) for the pre-event checklist, local and dev container tracks, plugin install, quota, costs, and cleanup.
2. [Workshop Prep](workshop-prep/) for the scenario brief, mission, and team roles.
3. *(Windows beginners, optional)* [Beginner Setup (Windows)](beginner-setup/) for a walkthrough of installing prerequisites, setting up your clean repository, and installing `apex@apex-plugins`.

:::note

Self-guided learners follow the same flow. Complete setup first, verify `/apex-health`, then read Workshop Prep before starting [Challenge 1](../challenges/challenge-1-requirements/).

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
| Start the first challenge | [Challenge 1: Requirements](../challenges/challenge-1-requirements/) |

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
| Clean up Azure resources | [Cleanup](setup/#cleanup) |
| Share feedback | [Feedback](../about/feedback/) |
