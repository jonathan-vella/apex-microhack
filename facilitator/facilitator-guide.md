# Facilitator Guide

> **For MicroHack coaches and facilitators only.**

## Event Overview

| Aspect | Details |
| --- | --- |
| Duration | 1 day (09:00–17:00) · **330 min** across 5 blocks (Assess → Design → Deliver → Win → Showcase) |
| Pod Size | Up to 5 members per partner pod (**Acme Cloud Practice**) |
| Format | Microsoft Partner-centric (EMEA multi-client day), preview-only (**zero live Azure deployments**), Bicep-only, **no scoring**, `apex@apex-plugins` |
| CoE Master Repo | `jonathan-vella/apex-factory-coe` pinned at commit `c603ba22ad674485b7279a1d369386d1f056ea38` |
| North-Star Outcome | Attendees leave convinced GitHub Copilot + APEX dramatically improves time to market, delivery speed, quality, and repeatability while cutting manual time on docs, diagrams, pricing, and RFP/RFI audits |

---

## Pre-Event Readiness Checklist (T-1 to T-2 Days)

- [ ] **Plugin & runtime verified**: `apex@apex-plugins`, Node 26 LTS, Python 3.15 + SQLite FTS5 + `openpyxl`, Azure CLI (`az`), and Bicep CLI (`bicep`) pass `/apex-health`.
- [ ] **Dev Container smoke-tested**: `.devcontainer/` builds cleanly and `python3 -c "import openpyxl, sqlite3"` succeeds.
- [ ] **Starter assets verified**: `npm test` passes (invariants, internal links, CoE importer, starter Bicep build/lint/params, two-step Excel AST & SKU/bundle fixture audits).
- [ ] **Policies deployed**: Run `.\scripts\Setup-GovernancePolicies.ps1 -Subscription "<sub-id>"` at least 30 minutes before C3 and verify active state with `Get-GovernanceStatus.ps1 -MicrohackOnly`.
- [ ] **RBAC verified**: Confirm participant accounts have Policy Reader (for live C3 policy discovery) and `Microsoft.Resources/deployments/*` + Contributor (for `az deployment sub what-if`), OR prepare to coach C3's offline static + compile-only fallback.

---

## Optional Format Variant: Dual-Track Parallel Pod Split

For 4–5 person pods or slower model tiers, split each pod between **09:45 and 15:15** using separate Git worktrees or branches:

- **Pod A (Delivery — 2–3 people):** C2 (Design Acme EMEA CoE IP) → C3 (Deliver MedFresh Adapt, Preview & Handover).
- **Pod B (Advisory & Bid Desk — 2 people):** C1 (Assess FjordDirect WAF) → C4 (Win SkandiaMart RFI/RFP).
- Both pods sync at Lunch (11:45) and reunite at 15:15 to stage C5 Showcase.

---

## Block-by-Block Coaching Notes

### Kickoff & Onboarding (09:00–09:45 · 45 min)

- Demo the CoE Master → Consumer pattern and highlight the north-star value outcomes.
- Confirm every pod completes `#kickoff-onboarding` (`/apex-health`, `/apex-onboard --dry-run` + apply, `agent-output/**/tmp/` in `.gitignore`) without running the Entra OIDC bootstrap script.

### C1: Assess — FjordDirect WAF Discovery (09:45–10:45 · 60 min)

- Remind pods to explicitly pass **`action_register: true`** and **`visual_charts: true`** for IaC-only mode.
- Confirm cost outputs are labeled as **retail estimates / evidence gaps**, never observed spend.

### C2: Design — Acme EMEA CoE Offering (10:45–11:45 · 60 min)

- Keep pace: Step 1 (~15 min), Step 2 (~25 min), Step 3 (~20 min).
- Enforce the hard stop after Step 3—pods do not run Step 4 IaC planning or Step 5 CodeGen here.

### C3: Deliver — MedFresh Consumer Adapt, Preview & Handover (12:30–14:00 · 90 min)

- Verify pods import `apex-factory-coe` via `scripts/import-coe-archetype.mjs` and leave `agent-output/university/` and `infra/bicep/university/` **completely untouched**.
- Key teaching moment: policy delta catches `microhack-require-project-tag` (missing from `university/main.bicep`), explaining why `/apex-adapt-archetype` and `policy-precheck-subagent` stop on drift and missing `rg-spoke`.
- Pods adapt in `infra/bicep/medfresh-consumer/`, run `bicep lint`/`build` + `az deployment sub what-if` (or offline fallback), label `06-preview-summary.md` as **new, unreviewed consumer evidence**, and finish with two planned-state `as-built` `07-*.md` drafts (explicitly disclaiming live deployment). Never allow `azd provision` or `az deployment sub create`.

### C4: Win — SkandiaMart RFI/RFP Audit & Response (14:15–15:15 · 60 min)

- Remind pods `audit_pursuit_skus_and_rates.py` audits `skandiamart-draft-skus.json` and `skandiamart-draft-pricing-bundle.json` (not raw `.xlsx`).
- Coach the **two-step** `xlsx_ast_cache.py --verify` flow: Step A on original `.xlsx` catches the `>255`-char footer (SHA-256 unchanged); Step B on a footer-fixed working copy catches missing `<v>` formula caches.

### C5: Showcase — Executive & Practice Review (15:30–16:30 · 60 min)

- Default (up to 4 pods): 12 min pitch/Q&A + 3 min transition per pod.
- Larger cohorts (>4 pods): use 10-min slots or two parallel rooms so everyone finishes on time.

---

## Wrap-Up & Cleanup (16:30–17:00)

- Run `.\scripts\Remove-GovernancePolicies.ps1 -Subscription "<sub-id>"` on every workshop subscription.
- Confirm `az group list --query "[?starts_with(name, 'rg-medfresh')]"` returns empty (zero live deployments).
- Run a brief retrospective on where Copilot + APEX saved the most manual effort and close.
