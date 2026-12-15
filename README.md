# APEX MicroHack

> **1-day hackathon**: Build IaC-driven Azure infrastructure with platform engineering practices and GitHub Copilot.

## Overview

> This repository contains the workshop docs site, facilitator guides, minimal runtime-only dev container, and governance scripts. Participants do not work directly in this repo during the event.

| Repository / Package | Purpose | Who uses it |
|---|---|---|
| **This repo** (`apex-microhack`) | Workshop docs, `starter-kit/` assets (FjordDirect WAF Bicep, FreshConnect consumer starter, SkandiaMart RFI/RFP fixtures), facilitator guides, scoring rubric, governance & CoE import scripts, and minimal `.devcontainer/` | Facilitators, content maintainers, participants copying starter assets & `.devcontainer/` |
| **[APEX Plugin](https://github.com/jonathan-vella/apex-plugins)** (`apex@apex-plugins`) | Agent Plugins 1.0.0 package with the `APEX` orchestrator, 12 hidden specialists, 41 skills (`/apex-onboard`, `/apex-waf-assess`, `/apex-start`, `/apex-rfi-rfp`), hooks, and bundled MCP servers | Participants (install once via Copilot CLI into any clean workshop repository) |
| **[APEX Factory CoE](https://github.com/jonathan-vella/apex-factory-coe)** (pinned commit `c603ba22`) | Public CoE Master Repository containing the pre-validated `university` archetype (`agent-output/university/` + `infra/bicep/university/`) | Participants importing immutable CoE provenance in Challenge 4 |

APEX stands for **Agentic Platform Engineering eXperience for Azure**. Built for **Microsoft Partner** delivery, advisory, and pre-sales teams (role-playing **Acme Cloud Practice** across EMEA client engagements), this 1-day **preview-only** MicroHack demonstrates how GitHub Copilot and APEX accelerate time to market, delivery speed, quality, and repeatability while dramatically cutting manual time spent on documentation, diagrams, pricing, and RFP/RFI audits.

Participants create a clean workshop repository, install `apex@apex-plugins` (locally or via the minimal runtime-only dev container), and run `/apex-onboard`. Participant guidance is published at [microhack.apexops.pro](https://microhack.apexops.pro/). APEX vNext documentation lives at [apexops.pro](https://apexops.pro/).

## Participant Path

1. Create a clean private repository for your team.
2. Install the APEX plugin with GitHub Copilot CLI (or use the minimal runtime-only `.devcontainer/`):

   ```bash
   copilot plugin marketplace add jonathan-vella/apex-plugins
   copilot plugin install apex@apex-plugins
   ```

3. Run `/apex-health` to verify Node 26, Python 3.15 with FTS5, `apex-mcp`, and `apex-azure-mcp`, then run `/apex-onboard` if your team wants optional governance baselines, git hooks, or CI validation.
4. Read [Getting Started](https://microhack.apexops.pro/getting-started/) and complete the [Setup Guide](https://microhack.apexops.pro/getting-started/setup/) before the event.
5. Read [Workshop Prep](https://microhack.apexops.pro/getting-started/workshop-prep/) for the scenario and team roles.

## Maintainer Commands

- Use Node 24 (`.node-version` or `.nvmrc`) for docs site maintenance and CI parity.
- `npm install`
- `cd site && npm install && npm run lint:md && npm run build`

## Repository Structure

```text
site/                   # Astro Starlight documentation site
starter-kit/            # Seeded FjordDirect WAF Bicep, FreshConnect consumer starter, SkandiaMart RFP packet
facilitator/            # Facilitator guide, scoring rubric, solution reference
scripts/                # Governance scripts, pinned CoE importers, and validation checks
test/                   # Automated invariant, link, CoE importer, and starter-kit tests
.devcontainer/          # Minimal runtime-only dev container for APEX vNext (+ openpyxl)
```

## Quick Links

| Resource | Description |
| --- | --- |
| [APEX Plugins](https://github.com/jonathan-vella/apex-plugins) | Plugin marketplace (`apex@apex-plugins`) |
| [APEX Documentation](https://apexops.pro/) | Live APEX vNext reference docs |
| [Workshop Docs](https://microhack.apexops.pro/) | Published participant guidance |
| [Getting Started](https://microhack.apexops.pro/getting-started/) | Orientation page for participants |
| [Setup Guide](https://microhack.apexops.pro/getting-started/setup/) | Pre-event setup, local and dev container tracks, quota, and cleanup |
| [Workshop Prep](https://microhack.apexops.pro/getting-started/workshop-prep/) | Scenario, mission, and team roles |
| [Copilot Guide](https://microhack.apexops.pro/guides/copilot-guide/) | `APEX` orchestrator, hidden specialists, slash commands, and MCP servers |
| [Quick Reference Card](https://microhack.apexops.pro/guides/quick-reference-card/) | Printable one-page cheat sheet |
| [Scoring Rubric](facilitator/scoring-rubric.md) | WAF-aligned evaluation criteria |
| [Troubleshooting](https://microhack.apexops.pro/reference/troubleshooting/) | Common issues and fixes |

## License

This project is released under the [MIT License](LICENSE).
