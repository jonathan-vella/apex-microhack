---
title: Glossary
description: Definitions of key terms used throughout the workshop
sidebar:
  order: 1
---

Key terms and definitions for APEX.

:::note

**Canonical vocabulary**: The terms below are the agreed names used throughout all participant-facing docs, facilitator guides, and scripts. Use these exact terms when writing or updating workshop content.

:::

## Naming Conventions

| Concept | Canonical term | Do not use |
|---|---|---|
| APEX expansion | **Agentic Platform Engineering eXperience for Azure** | alternative expansions, reworded acronym definitions |
| The event | **MicroHack** or **microhack** | hackathon, workshop (except in general descriptions) |
| Event organizer | **Facilitator** | coach, instructor, proctor |
| Event participant | **Participant** | attendee, student, user (in workshop context) |
| Challenge blocks | **C1: Assess**, **C2: Design**, **C3: Deliver**, **C4: Win**, **C5: Showcase** | Task, Exercise, Lab |
| The partner practice | **Acme Cloud Practice** | EMEA Microsoft Partner (advisory, delivery, CoE, bid desk) |
| The EMEA client portfolio | **FjordDirect**, **MedFresh**, **SkandiaMart** | Stockholm (C1), Madrid & Lisbon (C3), Copenhagen/Frankfurt/Dubai (C4) |
| Azure IaC language | **Bicep** | ARM templates (unless comparing) |
| AI assistant | **GitHub Copilot** | Copilot (alone is acceptable), AI, the agent (when referring to the product) |
| Specific AI persona | **Agent** or **Specialist** (e.g., `APEX`, `requirements`, `architect`) | bot, assistant, legacy numbered names (`01-Orchestrator`, `02-Requirements`) |
| APEX packages | **APEX package set** (`apex`, `apex-diagrams`, `apex-rfi-rfp`, and `apex-ops` from `apex-plugins`) | one monolithic `apex` package |
| Working repository | **Workshop repository** (clean private repo) | starter repo, template clone |
| This documentation repo | **Docs repo** (`apex-microhack`) | main repo, source repo |
| Subscription model | **One dedicated sandbox subscription per participant** | shared subscription (prohibited) |
| MCP capability access | **Plugin-provided MCP capabilities** (`apex-mcp`, `microsoft-docs`, and `azure`) | retired Azure launchers or workspace `.mcp.json` / `.vscode/mcp.json` entries |
| Post-event resource deletion | **Cleanup** | teardown, decommission |

## Azure Product Names

Use the full product name on first reference, then the short form:

| Full name | Acceptable short form |
|---|---|
| Azure App Service | App Service |
| Azure SQL Database | SQL Database |
| Azure Blob Storage | Blob Storage, Storage Account |
| Azure Key Vault | Key Vault |
| Azure Policy | Policy |
| Azure Monitor / Application Insights | App Insights |
| Azure Resource Manager | ARM |
| GitHub Copilot Enterprise | Copilot Enterprise |
| Azure Well-Architected Framework | WAF |

:::note[Supported Copilot plans]
This workshop requires working GitHub Copilot Chat access in VS Code. Your account or organization must permit the selected model, custom agents, and required tools. Check current plan entitlements and organization policy rather than relying on a fixed plan list or agent model pins.
:::

---

[A](#a) · [B](#b) · [C](#c) · [D](#d) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [M](#m) · [N](#n) · [P](#p) · [R](#r) · [S](#s) · [V](#v) · [W](#w)

---

## A

**ADR** — Architecture Decision Record. A structured document capturing a
design decision, its context, and consequences. Generated with the `apex-azure-adr` skill.

**Agent** — A specialized role packaged inside `apex@apex-plugins`. The core package has 13 agents total: the visible `APEX` orchestrator and 12 hidden specialists (`requirements`, `architect`, `design`, `governance`, `iac-planner`, `codegen`, `deploy`, `as-built`, `cost-estimate-subagent`, `iac-validate-subagent`, `iac-preview-subagent`, `policy-precheck-subagent`).

**Approval Gate** — A human decision after reviewing current artifacts, findings, and proposed next scope. You can approve and continue or approve and pause; deployment needs separate approval of its current preview and exact scope.

**AVM** — Azure Verified Modules. Microsoft's official library of pre-tested
Bicep modules published to `mcr.microsoft.com/bicep`.

## B

**Bicep** — Azure's domain-specific language for deploying Azure resources
declaratively. Files use the `.bicep` extension.

## C

**Challenge** — A time-boxed block in the microhack aligned to a Microsoft
Partner motion. There are 5 blocks: Assess (FjordDirect WAF), Design (Acme EMEA
CoE IP), Deliver (MedFresh consumer adaptation, preview, and planned-state
handover), Win (SkandiaMart RFI/RFP audit), and Showcase.

**Conventional Commits** — A commit message format (`type: description`) used
for automated versioning. Enforced by commitlint and lefthook.

## D

**Dev Container** — A minimal runtime-only Docker development environment defined in `.devcontainer/devcontainer.json` (Node 26, Python 3.15 with FTS5 + `openpyxl`, `az`, `bicep`, `@github/copilot`, and `postCreateCommand` installing both prerequisite plugins and all four APEX packages). Optional alternative to local host installation for locked-down corporate laptops.

**Diagram** — A Mermaid workflow diagram explains delegation, decisions, and return paths. Rendered 4K Azure Architecture Center diagrams use `apex-python-diagrams` (`dlib.py`) with Python source, editable SVG, and PNG outputs.

## F

**Facilitator** — The event organizer who runs the microhack: manages the schedule,
coaches participants, and verifies dedicated sandbox Azure Policy setup and cleanup.

## G

**Governance Constraints** — Effective Azure Policy restrictions reconciled during Governance Step 3.5 and saved in `04-governance-constraints.md` and `04-governance-constraints.json`. Preliminary feasibility can be collected earlier within an authorized read scope; incomplete discovery does not mean there are no constraints.

## H

**Handoff** — Transfer of evidence or responsibility between workflow steps. The retired UI handoff controls are distinct from `00-handoff.md`, a recovery summary, and `05-iac-handoff.json`, the CodeGen-to-Deploy contract. Neither artifact is an approval token.

**Harness** — The session runtime coordinating models, context, tools, and tasks. APEX uses the **Copilot** session target in VS Code; choosing a model is a separate decision and does not change the harness.

## I

**Instruction File** — A `.instructions.md` file in `.github/instructions/` that
provides file-type-specific coding standards to Copilot.

## M

**MCP** — Model Context Protocol. Core `apex@apex-plugins` runs local stdio `apex-mcp` with 8 tools. Mandatory `microsoft-docs@awesome-copilot` and `azure@awesome-copilot` provide official Microsoft Learn and Azure capabilities. This docs repo's Astro-only `.vscode/mcp.json` serves website maintenance and is separate.

**MedFresh** — The Southern Europe (Madrid & Lisbon) client engagement used in Challenge 3 (Deliver) for CoE consumer adaptation, `what-if` preview, and planned-state handover drafts.

**Model** — The AI model selected for a session, subject to account and organization policy. A model choice does not select the Copilot harness, prove tool availability, or grant permission.

## N

**Native Task** — A bounded delegation to a named owner or helper, with explicit inputs, scope, and permitted outputs. The Orchestrator can dispatch owners; owners can invoke declared helpers when supported. A task result is not a human approval.

## P

**Persona** — A historical display name or icon associated with a legacy numbered agent. In APEX, use `APEX` and the unnumbered specialist names (`requirements`, `architect`, `governance`, `iac-planner`, `codegen`, `deploy`, `as-built`).

**Platform Engineering** — The discipline of designing and building
standardized, self-service toolchains and workflows that enable infrastructure
delivery at scale. In this MicroHack, participants apply platform engineering
practices — CoE archetypes, governance policies, Well-Architected assessments,
and RFI/RFP audits — accelerated by GitHub Copilot.

**Practical Workflow (`practical-v1`)** — The default contract for new projects, which batches routine work within authorized scope while retaining independent reviews and human gates. Existing projects remain legacy until explicitly adopted with owner approval; adoption preserves their history and does not grant permission.

## R

**Recovery** — Restoring current decisions, evidence, and blockers from `agent-output/{project}/_meta/00-session-state.json`. Resume an active project with `/apex-resume <project>`; do not reinitialize existing work or hand-edit state JSON to force progress.

**Retail Cost Estimate** — Deterministic 2-call `apex_cost` (`fetch_catalog` + `build_and_publish`) pricing evidence generated by `cost-estimate-subagent` against the public Azure Retail Prices API with 24-hour local caching, meter hashes, and 6-decimal rounding. A current registered `COMPLETE` estimate includes source, currency, and usage; it is not an actual-spend bill.

**Review** — Adversarial assessment by built-in read-only `rubber-duck`, with findings and gate decisions recorded by `APEX` through `apex_review` and `apex_session`. Architecture and cost use separate lenses; missing or stale review evidence blocks progression.

## S

**Skill** — Reusable instructions packaged across the four APEX packages (`skills/*/SKILL.md`). APEX `v1.9.0` uses Agent Plugins 1.1.0 and contains 18 original skills total: 14 in core `apex`, plus diagram, pursuit, and operations skills in the companion packages.

**Subagent** — A bounded hidden specialist or focused worker dispatched by `APEX` (`cost-estimate-subagent`, `iac-validate-subagent`, `iac-preview-subagent`, `policy-precheck-subagent`) or the built-in `rubber-duck` reviewer.

## V

**Validation** — Checking template correctness via `bicep lint`, `bicep build`, and `az deployment sub what-if`. A successful validation or preview does not authorize deployment.

## W

**WAF** — Well-Architected Framework. Microsoft's design framework with five
pillars: Security, Reliability, Performance Efficiency, Cost Optimization,
and Operational Excellence.

**What-if** — An Azure deployment preview that shows what resources would be
created, modified, or deleted without making changes.
Participants receive this evidence from the selected Deploy agent; facilitators
may run `az deployment group what-if` as a diagnostic. A preview is not permission to apply changes.
