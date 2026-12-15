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
| Challenge tasks | **Challenge 1**, **Challenge 2**, etc. | Task, Exercise, Lab |
| The surprise DR requirement | **Curveball** (Challenge 4) | twist, surprise, pivot |
| The partner practice | **Acme Cloud Practice** | EMEA Microsoft Partner (advisory, delivery, CoE, bid desk) |
| The EMEA client portfolio | **FjordDirect**, **MedFresh Logistics (`FreshConnect`)**, **SkandiaMart** | Stockholm (C2), Madrid & Lisbon (C4/C6), Copenhagen/Frankfurt/Dubai (C5) |
| The platform being built | **FreshConnect** | the app, the project (when referring to the scenario) |
| Azure deployment language | **Bicep** or **Terraform** | ARM templates (unless comparing) |
| AI assistant | **GitHub Copilot** | Copilot (alone is acceptable), AI, the agent (when referring to the product) |
| Specific AI persona | **Agent** or **Specialist** (e.g., `APEX`, `requirements`, `architect`) | bot, assistant, legacy numbered names (`01-Orchestrator`, `02-Requirements`) |
| Scoring document | **Scoring rubric** | rubric, scorecard |
| APEX plugin | **APEX plugin** (`apex@apex-plugins`) | retired `apex-accelerator` template repo |
| Working repository | **Workshop repository** (clean private repo) | starter repo, template clone |
| This documentation repo | **Docs repo** (`apex-microhack`) | main repo, source repo |
| Team subscription model | **One subscription per team** | shared subscription (prohibited) |
| MCP server access | **Bundled plugin MCP servers** (`apex-mcp`, `apex-azure-mcp`) | workspace `.mcp.json` or `.vscode/mcp.json` for APEX |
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

[A](#a) · [B](#b) · [C](#c) · [D](#d) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [L](#l) · [M](#m) · [N](#n) · [P](#p) · [R](#r) · [S](#s) · [V](#v) · [W](#w)

---

## A

**ADR** — Architecture Decision Record. A structured document capturing a
design decision, its context, and consequences. Generated with the `apex-azure-adr` skill.

**Admin** — A Leaderboard App role (`admin` in SWA). Admins can review and
validate team submissions, manually override published scores, assign awards,
manage teams, and upload JSON score files. Compare with **Member**.

**Agent** — A specialized role packaged inside `apex@apex-plugins`. `APEX` is the single visible orchestrator; it dispatches 12 hidden specialist agents (`requirements`, `architect`, `design`, `governance`, `iac-planner`, `codegen`, `deploy`, `as-built`, `cost-estimate-subagent`, `iac-validate-subagent`, `iac-preview-subagent`, `policy-precheck-subagent`).

**Approval Gate** — A human decision after reviewing current artifacts, findings, and proposed next scope. The team can approve and continue or approve and pause; deployment needs separate approval of its current preview and exact scope.

**AVM** — Azure Verified Modules. Microsoft's official library of pre-tested
Bicep modules published to `mcr.microsoft.com/bicep`.

## B

**Bicep** — Azure's domain-specific language for deploying Azure resources
declaratively. Files use the `.bicep` extension.

## C

**Challenge** — A time-boxed task in the microhack aligned to one or more
workflow steps. There are 7 challenges covering repo onboarding, standalone WAF
assessment, CoE authoring (Steps 1–3), CoE consumer adaptation and preview,
RFI/RFP auditing, planned-state `as-built` drafts, and the executive showcase.
deployment, documentation, diagnostics, and a final showcase.

**Conventional Commits** — A commit message format (`type: description`) used
for automated versioning. Enforced by commitlint and lefthook.

**Curveball** — A surprise requirement change announced mid-microhack
(Challenge 4). Simulates real-world scope changes by introducing multi-region
disaster recovery requirements.

## D

**Dev Container** — A minimal runtime-only Docker development environment defined in `.devcontainer/devcontainer.json` (Node 26, Python 3.15 with FTS5, `az`, `bicep`, `terraform`, `@github/copilot`, and `postCreateCommand` installing `apex@apex-plugins`). Optional alternative to local host installation for locked-down corporate laptops.

**Diagram** — A Mermaid workflow diagram explains delegation, decisions, and return paths. An optional rendered Azure architecture diagram uses `apex-python-diagrams` and has Python source, editable SVG, and PNG outputs.

## F

**Facilitator** — The event organizer who runs the microhack: manages the schedule,
announces the curveball, coaches teams, and scores submissions using the rubric.

**FreshConnect** — The project codename for the Nordic Fresh Foods delivery
platform used as the microhack scenario. All agent output goes to
`agent-output/freshconnect/`.

## G

**Governance Constraints** — Effective Azure Policy restrictions reconciled during Governance Step 3.5 and saved in `04-governance-constraints.md` and `04-governance-constraints.json`. Preliminary feasibility can be collected earlier within an authorized read scope; incomplete discovery does not mean there are no constraints.

## H

**Handoff** — Transfer of evidence or responsibility between workflow steps. The retired UI handoff controls are distinct from `00-handoff.md`, a recovery summary, and `05-iac-handoff.json`, the CodeGen-to-Deploy contract. Neither artifact is an approval token.

**Harness** — The session runtime coordinating models, context, tools, and tasks. APEX uses the **Copilot** session target in VS Code; choosing a model is a separate decision and does not change the harness.

## I

**Instruction File** — A `.instructions.md` file in `.github/instructions/` that
provides file-type-specific coding standards to Copilot.

## L

**Leaderboard App** — An optional browser-based HackerBoard web application
built on Azure Static Web Apps. Some workshop packages use it for score
submission and review, but it is not included in this repository.

## M

**MCP** — Model Context Protocol. `apex@apex-plugins` bundles two stdio MCP servers (`apex-mcp` with 8 local tools and read-only `apex-azure-mcp` using `@azure/mcp@3.0.0` across 44 namespaces). This docs repo's Astro-only `.vscode/mcp.json` serves website maintenance and is separate.

**Member** — A Leaderboard App role (`member` in SWA). Members can view the
leaderboard, see their own team's score breakdown, register their attendee
profile, and submit scores for their own team. Compare with **Admin**.

**Model** — The AI model selected for a session, subject to account and organization policy. A model choice does not select the Copilot harness, prove tool availability, or grant permission.

## N

**Native Task** — A bounded delegation to a named owner or helper, with explicit inputs, scope, and permitted outputs. The Orchestrator can dispatch owners; owners can invoke declared helpers when supported. A task result is not a human approval.

## P

**Persona** — A historical display name or icon associated with a legacy numbered agent. In APEX vNext, use `APEX` and the unnumbered specialist names (`requirements`, `architect`, `governance`, `iac-planner`, `codegen`, `deploy`, `as-built`).

**Platform Engineering** — The discipline of designing and building
standardized, self-service toolchains and workflows that enable infrastructure
delivery at scale. In this MicroHack, teams apply platform engineering practices
— IaC templates, governance policies, and Well-Architected patterns — accelerated
by GitHub Copilot.

**Practical Workflow (`practical-v1`)** — The default contract for new projects, which batches routine work within authorized scope while retaining independent reviews and human gates. Existing projects remain legacy until explicitly adopted with owner approval; adoption preserves their history and does not grant permission.

## R

**Recovery** — Restoring current decisions, evidence, and blockers from `agent-output/{project}/_meta/00-session-state.json`. Resume FreshConnect with `/apex-resume freshconnect`; do not reinitialize existing work or hand-edit state JSON to force progress.

**Retail Cost Estimate** — Deterministic 2-call `apex_cost` (`fetch_catalog` + `build_and_publish`) pricing evidence generated by `cost-estimate-subagent` against the public Azure Retail Prices API with 24-hour local caching, meter hashes, and 6-decimal rounding. A current registered `COMPLETE` estimate includes source, currency, and usage; it is not an actual-spend bill.

**Review** — Adversarial assessment by built-in read-only `rubber-duck`, with findings and gate decisions recorded by `APEX` through `apex_review` and `apex_session`. Architecture and cost use separate lenses; missing or stale review evidence blocks progression.

## S

**Scoring** — WAF-aligned evaluation of microhack submissions. Base score is
105 points across eight scored categories plus up to 25 bonus points for advanced features
like zone redundancy and private endpoints.

**Skill** — Reusable instructions packaged inside `apex@apex-plugins` (`skills/*/SKILL.md`), including slash commands such as `/apex-health`, `/apex-onboard`, `/apex-start`, and `/apex-resume`.

**Submission** — A score payload submitted by a team member through the
Leaderboard App. Submissions enter a `Pending` state and must be approved
by an admin before they affect the published leaderboard.

**Subagent** — A bounded hidden specialist or focused worker dispatched by `APEX` (`cost-estimate-subagent`, `iac-validate-subagent`, `iac-preview-subagent`, `policy-precheck-subagent`) or the built-in `rubber-duck` reviewer.

## V

**Validation** — In the Leaderboard App context, the admin review step where
a pending submission is approved or rejected before scores are published.
In the infrastructure context, the `az deployment group validate` or
`bicep build` step that checks template correctness. A successful preflight or validation does not authorize deployment.

## W

**WAF** — Well-Architected Framework. Microsoft's design framework with five
pillars: Security, Reliability, Performance Efficiency, Cost Optimization,
and Operational Excellence.

**What-if** — An Azure deployment preview that shows what resources would be
created, modified, or deleted without making changes.
Participants receive this evidence from the selected Deploy agent; facilitators
may run `az deployment group what-if` as a diagnostic. A preview is not permission to apply changes.
