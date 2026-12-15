# Facilitator Materials

> **For MicroHack coaches and facilitators only.**

| File | Purpose |
| --- | --- |
| [facilitator-guide.md](facilitator-guide.md) | 1-day run of show (Assess → Design → Deliver → Win → Showcase), Dual-Track Pod Split, preview-only RBAC, C1–C5 coaching |
| [solution-reference.md](solution-reference.md) | Reference outputs for C1–C4, planted WAF/RFP defects, and C3 MedFresh policy delta |

## Quick Reference

### Facilitation Workflow (No Scoring)

This MicroHack uses **evidence checklists**, not points or rubrics:

1. Verify every pod passes [Kickoff & Onboarding](../site/src/content/docs/getting-started/setup.md#kickoff-onboarding) (`/apex-health` + `/apex-onboard`).
2. Coach pods through **C1 Assess → C2 Design → C3 Deliver → C4 Win → C5 Showcase** using each challenge's evidence checklist.
3. Confirm zero live Azure deployments occurred (`az group list` shows no workshop RGs) and run `Remove-GovernancePolicies.ps1` at wrap-up.

### Emergency Contacts & Fallbacks

| Issue | Action |
| --- | --- |
| Account lacks Policy Reader or `what-if` RBAC in C3 | Use the explicitly labeled offline static comparison + compile-only fallback (`bicep lint` + `bicep build`) |
| Slower model / AI latency | Activate the **Dual-Track Pod Split** (Pod A: C2 + C3; Pod B: C1 + C4) |
| `openpyxl` missing on local host | Run `python3 -m pip install openpyxl` or switch to `.devcontainer/` |
