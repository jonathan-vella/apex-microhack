---
title: "C7: Executive Stakeholder Showcase"
description: Present your team's WAF assessment, CoE design, consumer governance adaptation and preview, planned-state runbooks, and RFI/RFP audit to the stakeholder panel.
sidebar:
  order: 7
  badge:
    text: 70 min
    variant: tip
prev:
  link: ../challenge-6-as-built-docs/
  label: "C6: As-Built Drafts"
---

:::note[Challenge Info]
⏱️ **70 min** (4 teams × 15 min + transitions) · 🏆 **10 pts** · 🤖 none required · 📄 Live presentation using C1–C6 artifacts
:::

## Objective

- **Do now:** Deliver a concise, evidence-backed executive presentation covering all four APEX platform engineering workstreams.
- **Input:** Artifacts from C1–C6 (`fjorddirect-assess`, `freshconnect-v2`, `university` + `freshconnect-consumer`, `skandiamart-rfp`).
- **Output:** 7-minute team pitch + 5-minute stakeholder Q&A + active peer questioning when acting as stakeholders.
- **Required to finish:** Defend architectural and commercial trade-offs with real artifacts, distinguish planned/previewed state from observed live state, and answer stakeholder questions directly.
- **Decisions now:** Which 4 visuals tell the clearest story and who owns each segment.
- **Next:** Scoring, leaderboard, policy cleanup (`Remove-GovernancePolicies.ps1`), and retrospective.

## The Business Challenge

The Nordic Fresh Foods executive committee (CEO, CTO, CFO, and Operations Lead) wants to know:

1. **Acquired estate (C2):** How risky is FjordDirect, and what are our top 3 Week-1 quick wins?
2. **CoE roadmap (C3):** What does our v2 capability extension look like, what does it cost in EUR, and what alternatives did we reject?
3. **CoE scale & governance (C4 + C6):** How safely did we adapt the pinned CoE archetype into a consumer repo, what subscription policies did we catch, what did `what-if` show, and how ready is Operations?
4. **Commercial growth (C5):** What defects did we catch in the SkandiaMart bid workbook, and why is our compliance matrix procurement-ready?

## Time Allocation (15 Minutes per Team)

| Segment | Duration | Focus |
| --- | --- | --- |
| **Team Pitch** | 7 min | 4 artifacts (~90 sec each): C2 WAF, C3 CoE Design, C4/C6 Consumer Preview & Drafts, C5 RFP Audit |
| **Stakeholder Q&A** | 5 min | Peer teams + facilitators ask 2–3 focused business/technical questions |
| **Feedback & Transition** | 3 min | Facilitator notes + next team setup |

## Deliverables

- Live 7-minute walkthrough anchored in real C1–C6 artifacts (no invented metrics).
- Clear honesty about preview-only boundaries, unanalyzed `what-if` items, and planned-state C6 drafts.
- Balanced team participation across speaking and Q&A.

## Success Criteria

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Technical & commercial clarity | Non-specialists can follow the end-to-end CoE + WAF + RFP story | Visuals (WAF posture chart, 4K AAC diagram, preview summary, RFP bridge) |
| Evidence discipline | Claims match real deterministic outputs (`apex_cost`, `waf-scores.json`, `what-if`, `verify_pursuit_package.py`) | Artifacts shown live; planned vs. observed clearly stated |
| Stakeholder handling | Hard questions on cost, GDPR, governance drift, and RFP risk get direct answers | Concise Q&A responses |
| Team collaboration | Every teammate contributes and asks sharp questions during peer slots | Shared speaking + active listening |

## Watch Out

- Do not narrate every file you generated—focus on the 4 highest-signal decisions.
- Do not claim resources were deployed live to Azure or present `what-if` previews as runtime proof.
- Do not hide unresolved gaps or offline fallbacks; explain them transparently.
