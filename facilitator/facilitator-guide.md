# Facilitator Guide

> **For MicroHack coaches and facilitators only.**

## Event Overview

| Aspect | Details |
| --- | --- |
| Duration | 1 day (09:00–17:00) · **355 min** across 7 challenges |
| Team Size | Up to 5 members per partner pod (**Acme Cloud Practice**) |
| Format | Microsoft Partner-centric (EMEA multi-client day), preview-only (**zero live Azure deployments**), Bicep-only, `apex@apex-plugins` |
| CoE Master Repo | `jonathan-vella/apex-factory-coe` pinned at commit `c603ba22ad674485b7279a1d369386d1f056ea38` |
| Scoring | 105 base + 20 bonus = 125 max (see [scoring-rubric.md](scoring-rubric.md)) |
| North-Star Outcome | Attendees leave convinced GitHub Copilot + APEX dramatically improves time to market, delivery speed, quality, and repeatability while cutting manual time on docs, diagrams, pricing, and RFP/RFI audits |

---

## Pre-Event Readiness Checklist (T-1 to T-2 Days)

- [ ] **Plugin & runtime verified**: `apex@apex-plugins`, Node 26 LTS, Python 3.15 + SQLite FTS5 + `openpyxl`, Azure CLI (`az`), and Bicep CLI (`bicep`) pass `/apex-health`.
- [ ] **Dev Container smoke-tested**: `.devcontainer/` builds cleanly and `python3 -c "import openpyxl, sqlite3"` succeeds.
- [ ] **Starter assets verified**: `npm test` passes (invariants, internal links, CoE importer, starter Bicep build, two-step Excel AST & SKU/bundle fixture audits).
- [ ] **Policies deployed**: Run `.\scripts\Setup-GovernancePolicies.ps1 -Subscription "<sub-id>"` at least 30 minutes before C4 and verify active state with `Get-GovernanceStatus.ps1 -MicrohackOnly`.
- [ ] **Preview RBAC verified**: Confirm participant accounts have `Microsoft.Resources/deployments/*` + deployment-equivalent resource permissions (typically **Contributor**) for `az deployment sub what-if` plus Policy Reader, OR prepare to coach C4's offline compile-only fallback.

---

## Optional Format Variant: Dual-Track Parallel Pod Split

For 4–5 person teams or slower model tiers, split each team into two pods between **10:20 and 15:00** using separate Git worktrees or branches:

- **Pod A (CoE Delivery & Preview — 2–3 people):** C3 (CoE Authoring Steps 1–3) → C4 (CoE Consumer Adapt & `what-if`) → C6 (Planned-State `as-built` Drafts).
- **Pod B (Advisory & Pursuit — 2 people):** C2 (`/apex-waf-assess` on FjordDirect) → C5 (`/apex-rfi-rfp` on SkandiaMart).
- Both pods sync briefly at Lunch (12:00) and reunite at 15:00 to review each other's artifacts and rehearse C7 Showcase.
- **Wall-clock AI cooking time drops to ~45–55 min per pod.**

---

## Challenge-by-Challenge Coaching Notes

### C1: Repo Onboarding & CoE Blueprint (09:45–10:20 · 35 min)

- Ensure teams review `/apex-onboard --dry-run` before confirming apply and do **not** run the Entra OIDC bootstrap script.
- Verify `.gitignore` contains `agent-output/**/tmp/`.

### C2: Standalone WAF Assessment (10:20–11:10 · 50 min)

- Remind teams to explicitly pass **`action_register: true`** and **`visual_charts: true`** (otherwise IaC-only mode skips the `.xlsx` register).
- Check that cost numbers are labeled as **retail estimates / evidence gaps**, never observed spend.

### C3: CoE Authoring — Steps 1–3 (11:10–12:00 · 50 min)

- Keep teams moving: Step 1 (~15 min), Step 2 (~20 min), Step 3 (~15 min).
- Enforce the hard stop after Step 3—teams should not start Step 4 IaC planning or Step 5 CodeGen here.

### C4: CoE Consumer Adapt & Preview (12:45–13:45 · 60 min)

- Verify teams import `apex-factory-coe` using `scripts/Import-CoeArchetype.ps1` / `.sh` and leave `agent-output/university/` and `infra/bicep/university/` **completely untouched**.
- Key teaching moment: live policy discovery into `agent-output/university/tmp/` catches `microhack-require-project-tag` (missing from `university/main.bicep`). Explain why `/apex-adapt-archetype` and `policy-precheck-subagent` intentionally stop on drift and missing `rg-spoke`.
- Teams adapt in a **separately named consumer copy** (`infra/bicep/freshconnect-consumer/`), run `bicep lint`/`build` + `az deployment sub what-if` (capturing exit status + diagnostics), and label it **new, unreviewed consumer evidence**. Never allow `azd provision` or `az deployment sub create`.

### C5: RFI/RFP Audit & Compliance Response (14:00–15:00 · 60 min)

- Remind teams that `audit_pursuit_skus_and_rates.py` audits `skandiamart-draft-skus.json` and `skandiamart-draft-pricing-bundle.json` (not raw `.xlsx`).
- Coach the **two-step** `xlsx_ast_cache.py --verify` flow: Step A on original `.xlsx` catches the `>255`-char footer (SHA-256 unchanged); Step B on a footer-fixed working copy catches missing `<v>` formula caches.

### C6: Planned-State As-Built Drafts & Prep (15:00–15:30 · 30 min)

- Frame strictly as a **planned-state draft/gap exercise** (not Step 7 completion). Verify both `07-*.md` files disclaim live deployment and list post-deploy verification gaps.

### C7: Executive Showcase (15:30–16:40 · 70 min)

- 15 min per team (7 min pitch, 5 min Q&A, 3 min transition). Score live using [scoring-rubric.md](scoring-rubric.md).

---

## Wrap-Up & Cleanup (16:40–17:00)

- Run `.\scripts\Remove-GovernancePolicies.ps1 -Subscription "<sub-id>"` on every workshop subscription.
- Confirm `az group list --query "[?starts_with(name, 'rg-freshconnect')]"` returns empty (zero live deployments).
- Collect participant feedback and close.
