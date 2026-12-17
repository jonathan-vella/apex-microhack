# Contributing

Thanks for improving the APEX MicroHack documentation and facilitator materials.

## Scope

This repository contains the **workshop docs site**, **facilitator guides**, **minimal runtime-only dev container**, and **governance scripts**.
Participant workflows run through the mandatory official prerequisites and four focused [APEX packages](https://github.com/jonathan-vella/apex-plugins) installed into any clean repository. Changes to APEX agents, skills, hooks, or local `apex-mcp` belong in the APEX plugin repository, not here.

## Local development

Use Node 26 (see `.nvmrc` / `.node-version`).

```bash
npm install
cd site
npm install
npm run dev         # local preview at http://localhost:4321/
npm run build       # production build
npm run lint:md     # markdownlint
npm run lint:prose  # Vale (requires `vale` on PATH; run `vale sync` once)
```

## Content review workflow

1. Verify product claims against the reviewed APEX and APEX Docs sources.
2. Preserve the workshop scenario, challenge timings, evidence checklists, and participant/facilitator boundaries (no scoring or points).
3. If the user explicitly requests prose review or cleanup, manually invoke `.github/skills/microhack-unslop/SKILL.md` after technical review.
4. Run the relevant documentation, link, and build checks after content changes and any authorized editorial pass.

## Pull request checklist

- `npm run lint:md` passes
- `npm run build` passes in `site/`
- `npm run lint:prose` reports zero **error**-level issues
- Internal links resolve against the built site (no 404s)
- Challenge guides that you add or edit follow [.github/skills/challenge-guide-styler/SKILL.md](.github/skills/challenge-guide-styler/SKILL.md)
- Facilitator materials (`facilitator/`) stay consistent with the challenge timings and evidence checklists published on the docs site

## Commit messages

Use Conventional Commits when practical: `docs:`, `fix:`, `chore:`, `refactor:`.

## Reporting issues

Use the GitHub issue templates under **Issues → New issue** in this repository.
