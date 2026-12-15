---
title: Getting Started
description: Start here for setup, workshop prep, and the participant journey
sidebar:
  order: 1
---

APEX MicroHack is a one-day team exercise where you use GitHub Copilot and `apex@apex-plugins` (v1.6.0+) across the full platform engineering lifecycle: repository onboarding, standalone Well-Architected Framework assessment, CoE authoring (Steps 1–3), CoE consumer adaptation with preview-only `what-if` validation, commercial RFI/RFP pursuit auditing, planned-state `as-built` drafts, and an executive showcase.

Start here if you are preparing for the event or running the workshop on your own. Your hands-on work happens in a clean workshop repository with the [APEX plugin](https://github.com/jonathan-vella/apex-plugins) (`apex@apex-plugins`) installed. This docs repo is the guide for setup, starter assets (`starter-kit/`), scenario context, and challenge navigation.

## What You Will Do

- Install `apex@apex-plugins` locally or open the minimal runtime-only dev container before the event starts.
- Read the Nordic Fresh Foods Group scenario (FjordDirect acquisition, Platform CoE, and SkandiaMart RFI/RFP) and assign team roles.
- Work through the 7 challenges using `APEX` and its slash commands (`/apex-health`, `/apex-onboard`, `/apex-waf-assess`, `/apex-start`, `/apex-rfi-rfp`) — with **zero live Azure deployments**.

## What You Need

- GitHub Copilot CLI (`>=1.0.115`) and a Copilot host (VS Code, Copilot CLI, or Copilot App) with an organization-permitted model.
- The `apex@apex-plugins` plugin (`>=1.6.0`) installed from `jonathan-vella/apex-plugins`, which bundles `apex-mcp` and read-only `apex-azure-mcp` automatically.
- Local runtime prerequisites (Node 26, Python 3.15 with SQLite FTS5 and `openpyxl`, Azure CLI, and Bicep) **or** the minimal runtime-only `.devcontainer/` track.
- Access to a policy-seeded Azure subscription for C4 live governance discovery and `az deployment sub what-if` (or use C4's explicitly labeled offline compile-only fallback).
- A clean private workshop repository for your team.

## Start Here

1. [Setup Guide](setup/) for the pre-event checklist, local and dev container tracks, plugin install, `openpyxl`, and preview RBAC.
2. [Workshop Prep](workshop-prep/) for the scenario brief, mission, and team roles.
3. *(Windows beginners, optional)* [Beginner Setup (Windows)](beginner-setup/) for a walkthrough of installing prerequisites, setting up your clean repository, and installing `apex@apex-plugins`.

:::note

Self-guided learners follow the same flow. Complete setup first, verify `/apex-health`, then read Workshop Prep before starting [Challenge 1](../challenges/challenge-1-onboarding-coe/).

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
| Start the first challenge | [Challenge 1: Onboarding & CoE](../challenges/challenge-1-onboarding-coe/) |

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
| Facilitator policy cleanup | [Cleanup](setup/#cleanup) |
| Share feedback | [Feedback](../about/feedback/) |
