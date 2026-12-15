---
name: challenge-guide-styler
description: "Apply the canonical challenge template and visual style standards when creating, refactoring, or reviewing workshop challenge guides."
---

# Challenge Guide Styler Skill

## Purpose

Apply the canonical challenge template and visual style standards to workshop challenge guides.

## When to Use

- Creating a new challenge guide from scratch
- Refactoring an existing challenge for consistency
- Reviewing challenge files for style compliance

## Challenge Template Structure

Every challenge file should follow this section order:

1. **Frontmatter** — title, description, sidebar (order, badge), prev/next navigation
2. **Challenge Info aside** — `:::note[Challenge Info]` with duration, agents, and outputs (no points)
3. **Objective** — concise goal statement
4. **The Business Challenge** — scenario context connecting to Acme Cloud Practice's EMEA client portfolio
5. **Your Tasks** — what participants must do
6. **Evidence Checklist** — verification table with focus, quality bar, and concrete evidence (no scoring or points)
7. **Watch Out** — common pitfalls

## Constraints

- Keep challenge durations aligned with `site/src/content/docs/about/agenda.mdx` and `scripts/check-content-invariants.mjs` (no scoring or points)
- Sidebar badge text should match challenge duration
- Use `prev`/`next` frontmatter for sequential challenge navigation
- If the user explicitly requests prose cleanup, invoke `microhack-unslop` only after the challenge's APEX facts, artifacts, approvals, and structure are verified
