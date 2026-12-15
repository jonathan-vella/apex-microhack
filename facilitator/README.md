# Facilitator Materials

> **For MicroHack coaches and facilitators only.**

| File | Purpose |
| --- | --- |
| [facilitator-guide.md](facilitator-guide.md) | 1-day run of show, Dual-Track Pod Split variant, preview-only RBAC, C4/C5 coaching |
| [scoring-rubric.md](scoring-rubric.md) | Single source of truth for scoring (105 base + 20 bonus = 125 max) |
| [solution-reference.md](solution-reference.md) | Reference outputs for C1–C6, planted WAF/RFP defects, and C4 governance delta |

## Quick Reference

### Scoring Workflow

Use [scoring-rubric.md](scoring-rubric.md) as the source of truth for every point value and grading decision.

1. Review each team's artifacts in `agent-output/` and `infra/bicep/freshconnect-consumer/`.
2. Confirm zero live Azure deployments occurred (`az group list` shows no workshop RGs).
3. Record base and bonus scores using the rubric criteria.
4. Add the Challenge 7 Executive Showcase score live during presentations.

### Emergency Contacts & Fallbacks

| Issue | Action |
| --- | --- |
| Account lacks `what-if` RBAC in C4 | Use the explicitly labeled offline compile-only fallback (`bicep lint` + `bicep build`) |
| Slower model / AI latency | Activate the **Dual-Track Pod Split** (Pod A: C3+C4+C6; Pod B: C2+C5) |
| `openpyxl` missing on local host | Run `python3 -m pip install openpyxl` or switch to `.devcontainer/` |
