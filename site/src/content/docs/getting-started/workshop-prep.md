---
title: Workshop Prep & Scenario
description: Acme Cloud Practice EMEA partner scenario, multi-client portfolio, outcomes, and partner pod role cards
sidebar:
  order: 4
---

> **Read before the microhack** | Partner scenario brief and pod role cards

---

## Why You Are Here

Cloud delivery practices lose weeks every quarter to repetitive manual work: rebuilding similar landing zones and workload templates from scratch, redrawing architecture diagrams by hand, double-checking Azure Retail Prices in spreadsheets, writing handover runbooks late at night, and auditing inherited RFI/RFP workbooks under tight bid deadlines.

By the end of this one-day MicroHack, your team will have direct, hands-on proof that **GitHub Copilot + APEX** dramatically improves:

- **Time to market & delivery speed** — Reuse Acme's pre-validated CoE Master IP across client repositories instead of restarting Steps 1–5 for every engagement.
- **Quality & repeatability** — Enforce live Azure Policy deltas, deterministic retail pricing (`apex_cost`), AVM standards, and adversarial `rubber-duck` reviews at every gate.
- **Less manual toil** — Generate 4K Azure Architecture Center diagrams (`dlib.py`), five-pillar WAF Excel action registers, planned-state `as-built` handover drafts, and forensically audited RFI/RFP responses in minutes rather than days.

---

## The Partner Scenario: Acme Cloud Practice (EMEA)

Your team is a cross-functional **Acme** delivery, advisory, and pre-sales pod — an Azure Systems Integrator serving clients across Europe and the Middle East.

Instead of a single contrived app build, you run a realistic **multi-client practice day** using **APEX** (`apex@apex-plugins`, Bicep-only, **preview-only — zero live Azure deployments**):

| Engagement | Client & Geography | Challenge | Your Acme Mission |
| --- | --- | --- | --- |
| **Practice Setup** | **Acme Platform CoE** (EMEA Practice IP) | C1 | Onboard a clean Acme client delivery repository (`/apex-onboard`) and inspect Acme's pinned CoE Master Archetype (`jonathan-vella/apex-factory-coe` @ `c603ba22`) |
| **Client A — Advisory** | **FjordDirect** (Stockholm, Sweden — Northern Europe) | C2 | Pre-engagement discovery: run `/apex-waf-assess` on FjordDirect's legacy Bicep to deliver a 5-pillar WAF report, quick wins, AAC 4K diagram, retail cost drivers, and `.xlsx` Action Register |
| **Practice IP (v2)** | **Acme EMEA CoE** (London, Frankfurt, Madrid, Warsaw & Dubai clients) | C3 | Author a reusable Acme v2 offering through APEX Steps 1–3 (`requirements`, `architect` + `apex_cost`, `design` 4K `dlib.py` diagram + ADR): **Multi-Region Active-Passive DR Add-on** or **AI Order-Triage Gateway** |
| **Client B — Delivery** | **MedFresh Logistics / FreshConnect** (Madrid & Lisbon — Southern Europe) | C4 + C6 | Reuse Acme's pinned CoE Master IP in a client consumer repo, catch Client B's live Azure Policy delta (`microhack-*`, incl. `Project` tag) in gitignored `tmp/`, adapt `infra/bicep/freshconnect-consumer/`, validate via `az deployment sub what-if` (preview-only), and generate planned-state `as-built` handover drafts |
| **Client C — Bid Desk** | **SkandiaMart** (Copenhagen, Frankfurt & Dubai — Pan-EMEA Retail) | C5 | Competitive pursuit (`partner_prime_bidder`): run `/apex-rfi-rfp` to audit a flawed inherited partner BoQ (retiring SKUs, `DevTestConsumption`, oversized Excel footer, uncached `<v/>` formulas, scope bloat, `$0.00` masking) and answer 12 cloud & GDPR RFI clauses (`SM-01`–`SM-12`) with verified Learn citations |
| **Executive Review** | **Acme Practice Lead & Client Stakeholders** | C7 | Defend technical architecture, governance, compliance, and delivery velocity across all engagements in a 15-minute showcase |

### Shared Technical Guardrails

- **Primary EU Region**: `swedencentral` (with `germanywestcentral` for C3 multi-region DR track)
- **Compliance**: GDPR EU data residency for European workloads, Entra ID auth (no SQL passwords), TLS 1.2+, HTTPS-only, Key Vault RBAC + purge protection
- **Budget Guardrails**: `~€500/month` MVP baseline; `~€700/month` for C3 v2 capability extension
- **Commercial Boundary**: Keep Azure public retail estimates cleanly separated from `"PARTNER QUOTE REQUIRED"` sentinels for unquoted partner services
- **Preview-Only Rule**: Zero live Azure deployments occur during the workshop

---

## The MicroHack Journey

7 challenges across a 1-day preview-only partner hackathon:

1. **Repo Onboarding & CoE Blueprint (C1 · 35 min)** — Run `/apex-onboard`, enforce `agent-output/**/tmp/` gitignore hygiene, and inspect Acme's pinned CoE Master Repo (`jonathan-vella/apex-factory-coe`).
2. **Standalone WAF Assessment (C2 · 50 min)** — Run `/apex-waf-assess` (`source: iac`, `action_register: true`, `visual_charts: true`) for **FjordDirect** (Stockholm) to produce 5-pillar scores, quick wins, AAC 4K diagram, retail cost charts, and an `.xlsx` Action Register.
3. **CoE Authoring — Steps 1–3 (C3 · 50 min)** — Use `/apex-start` to design, deterministically price (`apex_cost`), and diagram (`dlib.py` 4K + ADR) Acme's reusable EMEA v2 offering, stopping cleanly after Step 3.
4. **CoE Consumer Adapt & Preview (C4 · 60 min)** — Import Acme's pinned CoE Master Archetype untouched for **MedFresh Logistics / FreshConnect** (Madrid & Lisbon), run live governance discovery into gitignored `tmp/` (catching the `Project` tag delta), adapt `infra/bicep/freshconnect-consumer/`, and validate with `bicep lint`/`build` and `az deployment sub what-if` (or offline compile fallback).
5. **RFI/RFP Audit & Compliance Response (C5 · 60 min)** — Run `/apex-rfi-rfp` for **SkandiaMart** (Copenhagen, Frankfurt & Dubai) to catch retiring SKUs, `DevTestConsumption`, oversized Excel footers, missing `<v>` formula caches, scope bloat, and `$0.00`-masked lines while answering `SM-01`–`SM-12` with verified Learn citations.
6. **Planned-State As-Built Handover Drafts & Prep (C6 · 30 min)** — Generate explicitly labeled planned-state `07-operations-runbook.md` + 1 stakeholder `07-*.md` draft from FreshConnect's adapted C4 Bicep and preview diagnostics, then stage 4 showcase artifacts.
7. **Executive Stakeholder Showcase (C7 · 70 min)** — Present Acme's multi-client evidence to the Practice Lead and Client Stakeholders in a 15-minute panel slot.

**Optional Dual-Track Pod Split (4–5 person pods):** Run **Pod A** (Delivery: C3 + C4 + C6) and **Pod B** (Advisory & Bid Desk: C2 + C5) in parallel Git worktrees or branches between 10:20 and 15:00 to cut wall-clock AI execution time to ~45–55 minutes per pod.

---

## Partner Pod Role Cards

> **Print and distribute** to each pod member (up to 5 per pod).

### Pod Structure

| Aspect | Details |
| --- | --- |
| Pod Size | Up to 5 members per pod |
| Number of Pods | Flexible based on cohort (schedule shows 4 pods) |

---

### 🛠️ Platform Engineer

**Primary Responsibility**: Hands-on IaC, APEX execution, and repo hygiene

- Runs `/apex-*` commands, Bicep lint/build, CoE importer, and `what-if` previews once the pod agrees.
- Keeps repository hygiene intact (never commits `agent-output/**/tmp/` or mutates imported `university/` hashes).
- Verbalizes every gate before approving so the whole pod stays aligned.

---

### 📋 Engagement Manager

**Primary Responsibility**: Delivery strategy, client constraints, and pacing

- Reads challenge requirements aloud and tracks time across all 7 blocks.
- Verifies every client constraint (GDPR EU residency, `€700/month` ceiling, preview-only boundary, `action_register: true` in C2).
- Keeps C3 stopped cleanly after Step 3 and drives the C4 governance-delta adaptation.

---

### 🏗️ Cloud Solution Architect

**Primary Responsibility**: Technical quality, WAF rigor, and governance

- Challenges `APEX` recommendations and `rubber-duck` findings before pod approval.
- Validates SKUs, `apex_cost` USD-to-EUR math, ADRs, and security baselines (`TLS 1.2+`, Key Vault RBAC, Entra-only auth).
- Reviews C4 `what-if` diagnostics (including unanalyzed nested resources) and C5 SKU retirement catches.

---

### 📄 Pre-Sales & Operations Lead

**Primary Responsibility**: Bid compliance, handover clarity, and executive defense

- Leads C5 SkandiaMart RFI/RFP compliance matrix and Keep-vs-Discard reconciliation bridge.
- Leads C6 planned-state `as-built` handover drafts (verifying honest planned-vs-unobserved disclaimers).
- Stages the 4 showcase visuals and coordinates the 7-minute C7 pitch.

---

### Role Rotation (Optional)

For **7 challenges**, rotate every 2 challenges (or split into Dual-Track Pods for C2–C6):

| Challenges | Platform Engineer | Engagement Manager | Cloud Solution Architect | Pre-Sales & Ops Lead |
| --- | --- | --- | --- | --- |
| 1-2 | A | B | C | D |
| 3-4 | B | C | D | A |
| 5-6 | C | D | A | B |
| 7 | D | A | B | C |

---

## Pod Agreement

Before starting, agree on:

- [ ] Who plays which role initially
- [ ] Linear track vs. Dual-Track Pod Split (Pod A: C3+C4+C6; Pod B: C2+C5)
- [ ] How we resolve architectural disagreements (discuss / Cloud Solution Architect decides)
- [ ] Break strategy (Lunch 12:00-12:45, Break 13:45-14:00)

**Acme Pod Name**: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

| Role | Name |
| --- | --- |
| 🛠️ Platform Engineer | |
| 📋 Engagement Manager | |
| 🏗️ Cloud Solution Architect | |
| 📄 Pre-Sales & Operations Lead | |
| 🛡️ Security & FinOps Specialist (optional) | |
