---
title: "C1: Repo Onboarding & CoE Blueprint"
description: Verify APEX host readiness, onboard your team consumer repository with /apex-onboard, and inspect the pinned CoE Master Archetype.
sidebar:
  order: 1
  badge:
    text: 35 min
    variant: note
prev:
  link: ../
  label: Challenges Overview
next:
  link: ../challenge-2-waf-assessment/
  label: "C2: WAF Assessment"
---

:::note[Challenge Info]
⏱️ **35 min** · 🏆 **10 pts** · 🤖 `/apex-health`, `/apex-onboard` · 📄 `.apex/defaults.json`, `lefthook.yml`, `.github/hooks/`, `agent-output/coe-onboarding-notes.md`
:::

## Objective

- **Do now:** Verify your APEX environment, onboard a clean Acme client delivery repository, and inspect Acme's pinned Center of Excellence (CoE) Master Repository.
- **Input:** Clean private team repository, installed `apex@apex-plugins`, and [Workshop Prep](../../getting-started/workshop-prep/).
- **Output:** Onboarded repository config (`.apex/defaults.json`, `lefthook.yml`, `.github/hooks/apex-repo-hooks.json`, PR CI workflow, `.gitignore` with `agent-output/**/tmp/`) and `agent-output/coe-onboarding-notes.md`.
- **Required to move on:** Green `/apex-health`, applied `/apex-onboard` modules, private scratch ignore rule, and documented CoE vs. consumer ownership boundaries.
- **Decisions now:** Which onboarding modules to apply and which CoE artifacts stay immutable in consumer repositories.
- **Next:** C2 runs a standalone Well-Architected Framework assessment on an acquired legacy workload.

## The Business Challenge

**Acme Cloud Practice** delivers Azure platforms for clients across EMEA. To improve delivery speed and repeatability across engagements, every client repository starts with consistent repo guardrails, secret protection, and a clear boundary between immutable **Acme CoE Master IP** and client-specific consumer adaptations.

## Your Tasks

1. **Verify host readiness (~5 min).** In your clean team repository, run `/apex-health` and confirm Node 26 LTS, Python 3.15 with SQLite FTS5, `openpyxl`, `apex-mcp`, and `apex-azure-mcp` are healthy.
2. **Preview and apply `/apex-onboard` (~12 min).** Run `/apex-onboard` and select `repo-hygiene`, `git-hooks`, `copilot-hooks`, and `ci-iac-validation` (inspect the optional `governance-baseline` OIDC bootstrap script without running it—tenant admin changes are out of scope). Review the `--dry-run` file list before confirming apply.
3. **Ensure private scratch isolation (~3 min).** Confirm `.gitignore` contains `agent-output/**/tmp/` so live subscription policy discovery in C4 never leaks subscription metadata into Git.
4. **Inspect the CoE Master Repository (~15 min).** Review [jonathan-vella/apex-factory-coe](https://github.com/jonathan-vella/apex-factory-coe) (pinned commit `c603ba22ad674485b7279a1d369386d1f056ea38`), specifically `agent-output/university/` and `infra/bicep/university/`. Create `agent-output/coe-onboarding-notes.md` classifying:
   - **Immutable CoE provenance** (`challenge-findings-*.json`, `04-governance-constraints.json`, `04-policy-property-map.json`, `05-iac-handoff.json`, `02-cost-estimate.json`).
   - **Consumer-owned artifacts** (adapted consumer Bicep folder, `main.bicepparam`, gitignored `tmp/` governance delta, preview diagnostics, and planned-state `07-*.md` drafts).

## Key Decisions

- Why does `/apex-onboard` pin GitHub Actions by 40-character commit SHA and use a custom 7-action `APEX Policy Baseline Reader` role instead of broad `Reader`?
- Why must consumer repositories preserve CoE review hashes instead of editing packaged `challenge-findings-*.json` files?
- Which advisory hooks (`lefthook.yml`, `.github/hooks/apex-repo-hooks.json`) catch mistakes locally before code reaches a pull request?

## Deliverables

- Green `/apex-health` check.
- `.apex/defaults.json`, `lefthook.yml`, `.github/hooks/apex-repo-hooks.json`, and read-only PR IaC validation workflow.
- `.gitignore` containing `agent-output/**/tmp/`.
- `agent-output/coe-onboarding-notes.md` mapping immutable CoE provenance vs. consumer-owned files.

## Success Criteria

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Runtime health | Plugin, MCP servers, Python FTS5, and `openpyxl` are verified | Clean `/apex-health` result |
| Repo guardrails | Onboarding applied after reviewing `--dry-run` | `.apex/defaults.json`, `lefthook.yml`, `.github/hooks/` present |
| Scratch hygiene | Live policy discovery cannot leak into Git | `agent-output/**/tmp/` in `.gitignore` |
| CoE literacy | Team clearly separates CoE master provenance from consumer edits | `agent-output/coe-onboarding-notes.md` |

## Watch Out

- Do not run the generated Entra OIDC bootstrap script during the workshop; it requires tenant admin privileges.
- Do not copy `apex-factory-coe` into your repository yet—that happens in Challenge 4 using the pinned importer.

## Artifact Handoff

| Item | Value |
| --- | --- |
| **Input from** | Clean private repository + [Workshop Prep](../../getting-started/workshop-prep/) |
| **Your output** | Onboarded consumer repo + `agent-output/coe-onboarding-notes.md` |
| **Next challenge uses** | The onboarded workspace for C2's standalone WAF assessment |
