---
title: "C5: Showcase — Executive & Practice Review"
description: Present your Acme Cloud Practice pod's Assess, Design, Deliver, and Win evidence to the Practice Lead and Client Stakeholders.
sidebar:
  order: 5
  badge:
    text: 60 min
    variant: tip
prev:
  link: ../challenge-4-win/
  label: "C4: Win"
---

:::note[Challenge Info]
⏱️ **60 min** · 🤖 none required · 📄 Live presentation using C1–C4 artifacts
:::

## Objective

- **Do now:** Deliver a concise, evidence-backed executive walkthrough covering all four Acme partner motions (**Assess → Design → Deliver → Win**).
- **Input:** Artifacts from C1–C4 (`fjorddirect-assess`, `acme-emea-v2`, `university` + `medfresh-consumer`, `skandiamart-rfp`).
- **Output:** Live pod pitch + stakeholder Q&A + peer discussion on where GitHub Copilot and APEX saved the most time.
- **Next:** Retrospective, key takeaways, and facilitator policy cleanup (`Remove-GovernancePolicies.ps1`).

## The Business Challenge

You are presenting as an **Acme Cloud Practice** pod to Acme's Practice Lead and Client Stakeholders across all three EMEA engagements:

1. **Assess — FjordDirect (Stockholm, C1):** How risky is their legacy estate, and what are the top 3 Week-1 quick wins?
2. **Design — Acme EMEA CoE IP (C2):** What does Acme's reusable v2 offering look like, what does it cost in EUR, and what alternatives were rejected in the ADR?
3. **Deliver — MedFresh (Madrid & Lisbon, C3):** How fast and safely did Acme adapt the pinned CoE archetype into a client repo, what policies were caught, what did `what-if` show, and how ready are the planned-state handover runbooks?
4. **Win — SkandiaMart (Copenhagen, Frankfurt & Dubai, C4):** What defects did Acme's Bid Desk catch in the draft BoQ, and why is our compliance matrix procurement-ready?
5. **Practice Impact:** Where did GitHub Copilot + APEX deliver the biggest gains in time to market, quality, repeatability, and reduced manual effort on docs, diagrams, pricing, and bid audits?

## Time Allocation (Flexible Cohort Sizing)

- **Default (up to 4 pods — 15 min per pod):** 7 min pitch + 5 min stakeholder Q&A + 3 min transition.
- **Larger cohorts (>4 pods):** Use 10-minute slots (6 min pitch + 4 min Q&A) or split into two parallel breakout rooms so every pod presents within the 60-minute block.

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Clarity across all 4 motions | Stakeholders follow Assess → Design → Deliver → Win without reading raw logs | 4 staged visuals (WAF posture chart, 4K AAC diagram, preview/runbook summary, RFP bridge) |
| Epistemic honesty | Planned/previewed state and offline fallbacks are clearly separated from live deployment | Real outputs (`waf-scores.json`, `apex_cost`, `what-if`, `verify_pursuit_package.py`) |
| Practice takeaway | Pod quantifies concrete manual effort eliminated on docs, diagrams, pricing, and audits | Direct stakeholder Q&A responses |

## Watch Out

- Do not narrate every file you generated—focus on the 4 highest-signal decisions.
- Do not claim resources were deployed live to Azure or present `what-if` previews as runtime proof.
- Do not hide unresolved gaps or offline fallbacks; explain them transparently.
