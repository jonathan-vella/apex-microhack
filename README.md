# APEX MicroHack

> **1-day hackathon**: Build IaC-driven Azure infrastructure with platform engineering practices and GitHub Copilot.

## Overview

> This repository contains the workshop docs site, facilitator guides, minimal runtime-only dev container, and governance scripts. Participants do not work directly in this repo during the event.

| Repository / Package | Purpose | Who uses it |
|---|---|---|
| **This repo** (`apex-microhack`) | Workshop docs, `starter-kit/` assets (FjordDirect WAF Bicep, MedFresh consumer starter, SkandiaMart RFI/RFP fixtures), facilitator guides, governance & CoE import scripts, and minimal `.devcontainer/` | Facilitators, content maintainers, participants copying starter assets & `.devcontainer/` |
| **[APEX Plugins](https://github.com/jonathan-vella/apex-plugins)** | Four `v1.9.0` Agent Plugins 1.1.0 packages: `apex@apex-plugins` (13 agents total, 14 skills, local `apex-mcp`, portable root hook), `apex-diagrams@apex-plugins`, `apex-rfi-rfp@apex-plugins`, and `apex-ops@apex-plugins` (18 original skills total) | Participants (install once via Copilot CLI into any clean workshop repository) |
| **Mandatory APEX prerequisites** | `microsoft-docs@awesome-copilot` and `azure@awesome-copilot` provide the official Microsoft Learn and live Azure MCP capabilities | Participants (install with the APEX packages) |
| **[APEX Factory CoE](https://github.com/jonathan-vella/apex-factory-coe)** (pinned commit `c603ba22`) | Public CoE Master Repository containing the pre-validated `university` archetype (`agent-output/university/` + `infra/bicep/university/`) | Participants importing immutable CoE provenance in Challenge 3 |

APEX stands for **Agentic Platform Engineering eXperience for Azure**. Built for **individual Microsoft Partner** consultants and architects (role-playing **Acme Cloud Practice** across EMEA client engagements), this 1-day **preview-only** MicroHack demonstrates how GitHub Copilot and APEX accelerate time to market, delivery speed, quality, and repeatability while dramatically cutting manual time spent on documentation, diagrams, pricing, and RFP/RFI audits.

Participants create a clean workshop repository, install the mandatory prerequisites and all four APEX `v1.9.0` packages (locally or via the minimal runtime-only dev container), and run `/apex-onboard`. Participant guidance is published at [microhack.apexops.pro](https://microhack.apexops.pro/). APEX documentation lives at [apexops.pro](https://apexops.pro/).

## Participant Path

1. Clone `jonathan-vella/apex-microhack`, then create and clone your own clean private repository (`acme-workshop`) alongside it.
2. Install the mandatory plugins and the APEX package set with GitHub Copilot CLI (or use the minimal runtime-only `.devcontainer/`):

   ```bash
   copilot plugin marketplace update
   copilot plugin install microsoft-docs@awesome-copilot
   copilot plugin install azure@awesome-copilot
   copilot plugin marketplace add jonathan-vella/apex-plugins
   copilot plugin install apex@apex-plugins
   copilot plugin install apex-diagrams@apex-plugins
   copilot plugin install apex-rfi-rfp@apex-plugins
   copilot plugin install apex-ops@apex-plugins
   ```

   To upgrade an existing v1.8.0 installation, close VS Code and Copilot App, then run:

   ```bash
   copilot plugin marketplace update
   copilot plugin update microsoft-docs@awesome-copilot
   copilot plugin update azure@awesome-copilot
   copilot plugin update apex@apex-plugins
   copilot plugin update apex-diagrams@apex-plugins
   copilot plugin update apex-rfi-rfp@apex-plugins
   copilot plugin update apex-ops@apex-plugins
   copilot plugin list
   ```

3. Run `/apex-health` to verify Node 26, Python 3.15 with FTS5 + `openpyxl`, local `apex-mcp`, and the mandatory prerequisite plugins, then run `/apex-onboard` during Kickoff Onboarding.
4. Read [Getting Started](https://microhack.apexops.pro/getting-started/) and complete the [Setup Guide](https://microhack.apexops.pro/getting-started/setup/) before the event.
5. Read [Workshop Prep](https://microhack.apexops.pro/getting-started/workshop-prep/) for the Acme EMEA multi-client scenario.

## Maintainer Commands

- Use Node 26 (`.node-version` or `.nvmrc`) for docs site maintenance and CI parity.
- `npm install`
- `cd site && npm install && npm run lint:md && npm run build`

## Repository Structure

```text
site/                   # Astro Starlight documentation site
starter-kit/            # Seeded FjordDirect WAF Bicep, MedFresh consumer starter, SkandiaMart RFP packet
facilitator/            # Facilitator guide and solution reference
scripts/                # Governance scripts, pinned CoE importers, and validation checks
test/                   # Automated invariant, link, CoE importer, and starter-kit tests
.devcontainer/          # Minimal runtime-only APEX dev container (+ openpyxl)
```

## Quick Links

| Resource | Description |
| --- | --- |
| [APEX Plugins](https://github.com/jonathan-vella/apex-plugins) | Four-package APEX marketplace plus mandatory official prerequisites |
| [APEX Documentation](https://apexops.pro/) | Live APEX reference docs |
| [Workshop Docs](https://microhack.apexops.pro/) | Published participant guidance |
| [Getting Started](https://microhack.apexops.pro/getting-started/) | Orientation page for participants |
| [Setup Guide](https://microhack.apexops.pro/getting-started/setup/) | Pre-event setup, local and dev container tracks, quota, and cleanup |
| [Workshop Prep](https://microhack.apexops.pro/getting-started/workshop-prep/) | Acme EMEA scenario and guardrails |
| [Copilot Guide](https://microhack.apexops.pro/guides/copilot-guide/) | `APEX` orchestrator, hidden specialists, slash commands, and MCP servers |
| [Quick Reference Card](https://microhack.apexops.pro/guides/quick-reference-card/) | Printable one-page cheat sheet |
| [Troubleshooting](https://microhack.apexops.pro/reference/troubleshooting/) | Common issues and fixes |

## License

This project is released under the [MIT License](LICENSE).
