---
title: Workshop Prep & Scenario
description: Acme Cloud Practice EMEA partner scenario, three client engagements, outcomes, and consulting roles
sidebar:
  order: 4
---

> **Read before the microhack** | Partner scenario brief and pod roles

---

## Why You Are Here

Cloud delivery practices lose weeks every quarter to repetitive manual work: rebuilding similar templates from scratch, redrawing architecture diagrams by hand, double-checking Azure Retail Prices in spreadsheets, writing handover runbooks late at night, and auditing inherited RFI/RFP workbooks under tight bid deadlines.

By the end of this one-day MicroHack, your pod will have direct, hands-on proof that **GitHub Copilot + APEX** dramatically improves:

- **Time to market & delivery speed** — Reuse Acme's pre-validated CoE Master IP across client repositories instead of restarting Steps 1–5 for every engagement.
- **Quality & repeatability** — Enforce Azure Policy deltas, deterministic retail pricing (`apex_cost`), AVM standards, and adversarial `rubber-duck` reviews at every gate.
- **Less manual toil** — Generate 4K Azure Architecture Center diagrams (`dlib.py`), five-pillar WAF Excel action registers, planned-state `as-built` handover drafts, and forensically audited RFI/RFP responses in minutes rather than days.

---

## The Partner Scenario: Acme Cloud Practice (EMEA)

Your team is a cross-functional **Acme** delivery, advisory, and pre-sales pod — an Azure Systems Integrator serving clients across Europe and the Middle East.

In one day you run the four core motions of an Azure Partner across **three EMEA clients** using **APEX** (`apex@apex-plugins`, Bicep-only, **preview-only — zero live Azure deployments, no scoring**):

| Motion | Block | Client & Geography | Your Acme Mission |
| --- | --- | --- | --- |
| **Setup** | **Kickoff** (45 min) | **Acme Platform CoE** (EMEA IP) | Complete [Kickoff & Onboarding](../setup/#kickoff-onboarding) (`/apex-health`, `/apex-onboard`, `agent-output/**/tmp/` gitignore) and review Acme's pinned CoE Master Archetype (`jonathan-vella/apex-factory-coe` @ `c603ba22`) |
| **Assess** | **C1** (60 min) | **FjordDirect** (Stockholm, Sweden) | Run `/apex-waf-assess` (`source=iac`, `action_register: true`, `visual_charts: true`) on FjordDirect's legacy Bicep to deliver 5-pillar scores, quick wins, AAC 4K diagram, retail cost charts, and `.xlsx` Action Register |
| **Design** | **C2** (60 min) | **Acme EMEA CoE** (London, Frankfurt, Madrid, Warsaw & Dubai clients) | Author a reusable Acme v2 offering via `/apex-start` Steps 1–3 (`requirements`, `architect` + `apex_cost`, `design` 4K diagram + ADR): **EMEA Multi-Region Active-Passive DR Add-on** (or stretch: **AI Order-Triage Gateway**) |
| **Deliver** | **C3** (90 min) | **MedFresh** (Madrid & Lisbon, Southern Europe) | Import Acme's pinned CoE Master IP untouched, catch MedFresh's policy delta (`Project` tag), adapt `infra/bicep/medfresh-consumer/`, validate with `bicep lint`/`build` + `az deployment sub what-if` (or offline fallback), and generate planned-state `as-built` handover drafts |
| **Win** | **C4** (60 min) | **SkandiaMart** (Copenhagen, Frankfurt & Dubai) | Run `/apex-rfi-rfp` (`partner_prime_bidder`) to catch retiring SKUs, `DevTestConsumption`, oversized Excel footer, uncached `<v/>` formulas, scope bloat, and `$0.00` masking, and answer `SM-01`–`SM-12` with verified Learn citations |
| **Showcase** | **C5** (60 min) | **Acme Practice Lead & Client Stakeholders** | Defend **Assess → Design → Deliver → Win** and concrete time saved in a live executive walkthrough |

### Shared Technical Guardrails

- **Primary EU Region**: `swedencentral` (with `germanywestcentral` for C2 multi-region DR track)
- **Compliance**: GDPR EU data residency for European workloads, Entra ID auth (no SQL passwords), TLS 1.2+, HTTPS-only, Key Vault RBAC + purge protection
- **Budget Guardrails**: `~€500/month` MVP baseline; `~€700/month` for C2 v2 capability offering
- **Commercial Boundary**: Keep Azure public retail estimates cleanly separated from `"PARTNER QUOTE REQUIRED"` sentinels for unquoted partner services
- **Preview-Only Rule**: Zero live Azure deployments occur during the workshop

**Optional Dual-Track Pod Split (4–5 person pods):** Run **Pod A** (Delivery: C2 + C3) and **Pod B** (Advisory & Bid Desk: C1 + C4) in parallel Git worktrees or branches, then reunite for C5 Showcase.

---

## Suggested Pod Roles

Assign lightweight consulting roles within your pod (up to 5 members):

| Role | Focus |
| --- | --- |
| 🛠️ **Platform Engineer** | Runs `/apex-*` commands, Bicep lint/build, CoE importer, and `what-if` previews; keeps `agent-output/**/tmp/` untracked and `university/` untouched |
| 📋 **Engagement Manager** | Tracks time across blocks, enforces client constraints (GDPR, `€700/month`, preview-only boundary), and ensures C2 stops cleanly after Step 3 |
| 🏗️ **Cloud Solution Architect** | Challenges `APEX` recommendations and `rubber-duck` findings, validates `apex_cost` USD-to-EUR math, ADRs, policy deltas, and `what-if` diagnostics |
| 📄 **Pre-Sales & Operations Lead** | Leads C4 SkandiaMart RFI/RFP compliance matrix, C3 planned-state `as-built` handover drafts, and C5 showcase visuals |
| 🛡️ **Security & FinOps Specialist** *(optional 5th member)* | Double-checks security baselines (`TLS 1.2+`, Key Vault RBAC, Entra-only auth) and retail cost/rate audits |
