---
title: "C5: Showcase — Practice Readout & Debrief"
description: Compile your 1-page Acme Cloud Practice readout comparing manual effort vs. APEX velocity, and join the cohort lightning readouts and debrief.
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
⏱️ **60 min** · 🤖 optional: Copilot Chat · 📄 `agent-output/acme-practice-readout.md` + volunteer lightning readouts & cohort debrief
:::

## Objective

- **Do now:** Synthesize a concise, 1-page executive readout across all four Acme partner motions (**Assess → Design → Deliver → Win**) and quantify the manual effort eliminated against your Kickoff baseline.
- **Input:** Your artifacts from C1–C4 (`fjorddirect-assess`, `acme-emea-v2`, `university` + `medfresh-consumer`, `skandiamart-rfp`) and your Kickoff manual-effort baseline note.
- **Output:** `agent-output/acme-practice-readout.md` + participation in volunteer lightning readouts and cohort debrief (or self-guided verification).
- **Next:** Retrospective and dedicated sandbox subscription policy cleanup (`Remove-GovernancePolicies.ps1`).

## The Business Challenge

Acme's Practice Lead wants a crisp, honest readout answering five questions across your EMEA client day:

1. **Assess — FjordDirect (Stockholm, C1):** How risky is their legacy estate, and what are the top 3 Week-1 quick wins?
2. **Design — Acme EMEA CoE IP (C2):** What does Acme's reusable v2 offering look like, what does it cost in EUR against the `~€700/month` ceiling, and what alternatives were rejected in the ADR?
3. **Deliver — MedFresh (Madrid & Lisbon, C3):** How fast and safely did you adapt the pinned CoE archetype into a consumer repo, what policies were caught, what did `what-if` (or offline compilation) prove, and what handover gaps remain?
4. **Win — SkandiaMart (Copenhagen, Frankfurt & Dubai, C4):** What defects did you catch in the draft BoQ, and why is your compliance package **ready for internal bid review, with submission blockers disclosed**?
5. **Practice Velocity & Quality Impact:** Comparing your **estimated manual baseline hours** (recorded at Kickoff) against your **measured workshop time**, where did GitHub Copilot + APEX eliminate the most toil across documentation, 4K diagrams, deterministic pricing, and RFP audits?

## Your Tasks

1. **Write your 1-page Practice Readout (~15–20 min, starting during 15:15 Prep).** Save `agent-output/acme-practice-readout.md` linking your 4 standout artifacts and including a simple effort table (Estimated Manual Hours vs. Measured Workshop Minutes + Human Review Effort) across C1–C4.
2. **Stage your 4 key visuals (~5 min).** Open in tabs: (a) FjordDirect WAF posture chart + Action Register, (b) Acme EMEA 4K AAC diagram + ADR, (c) MedFresh `06-preview-summary.md` + `07-operations-runbook.md`, and (d) SkandiaMart `pursuit-changelog-bridge.md` + `pursuit-compliance-matrix.md`.
3. **Lightning Readouts & Cohort Debrief (~35–40 min):**
   - **Instructor-led cohort:** Facilitators invite **4–6 volunteers** (5 minutes each) to screen-share one standout artifact, policy/RFP catch, or effort comparison, followed by an open cohort discussion on bringing APEX CoE, WAF, and RFP workflows into real partner engagements.
   - **Self-guided learner:** Walk through your `agent-output/acme-practice-readout.md` against the Evidence Checklist below so you leave with a ready-to-share practice brief for your leadership.

## Evidence Checklist

| Focus | What good looks like | Evidence |
| --- | --- | --- |
| Clarity across all 4 motions | Connects Assess → Design → Deliver → Win without raw log dumps | `agent-output/acme-practice-readout.md` + 4 staged artifacts |
| Epistemic honesty | Planned/previewed state, offline fallbacks, and internal-bid-review blockers are disclosed transparently | Accurate labels (`what-if analyzed` vs. `compile-validated only`, `"PARTNER QUOTE REQUIRED"`) |
| Grounded impact | Separates measured workshop time from estimated manual baseline savings | Effort comparison table in `acme-practice-readout.md` |

## Watch Out

- Do not claim resources were deployed live to Azure or present `what-if` previews as runtime proof.
- Do not call the C4 package ready for external customer release without sensitivity-owner clearance and partner quote sign-off.
- Remember to remove the 8 `microhack-*` policy assignments from your dedicated sandbox subscription during Wrap-up (`Remove-GovernancePolicies.ps1`).
