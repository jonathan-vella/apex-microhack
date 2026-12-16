# Facilitator Materials

> **For MicroHack coaches and facilitators only.**

| File | Purpose |
| --- | --- |
| [facilitator-guide.md](facilitator-guide.md) | 1-day individual-student run of show (Assess → Design → Deliver → Win → Showcase), dedicated-subscription Azure Policy guidance, C1–C5 coaching |
| [solution-reference.md](solution-reference.md) | Reference outputs for C1–C4, planted WAF/RFP defects, and C3 MedFresh policy delta |

## Quick Reference

### Facilitation Workflow (Individual Students, No Scoring)

This MicroHack uses **evidence checklists** for individual participants — no group setup, points, or rubrics:

1. Verify every student completes [Kickoff Onboarding](../site/src/content/docs/getting-started/setup.md#kickoff-onboarding) (`/apex-health` + `/apex-onboard`) in their own clean private repository (`acme-workshop`) alongside a sibling `apex-microhack` clone.
2. Guide students through **C1 Assess → C2 Design → C3 Deliver → C4 Win → C5 Showcase** using each challenge's evidence checklist.
3. Confirm zero live Azure deployments occurred (`az group list` shows no workshop RGs) and ensure `Remove-GovernancePolicies.ps1` is run on every dedicated sandbox subscription at wrap-up.

### Emergency Contacts & Fallbacks

| Issue | Action |
| --- | --- |
| Student lacks a dedicated sandbox subscription or `what-if` RBAC in C3 | Use C3's explicitly labeled offline static comparison + compile-only fallback (`bicep lint` + `bicep build`) |
| Shared subscription proposed | Out of scope — require one dedicated sandbox subscription per student or use C3's offline route |
| `openpyxl` missing on local host | Run `python -m pip install openpyxl` (Windows) / `python3 -m pip install openpyxl` (macOS/Linux) or switch to `.devcontainer/` |
