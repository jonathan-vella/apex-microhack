import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { runChecks } from "../scripts/check-content-invariants.mjs";

test("retired artifact in an Astro component is blocked", async () => {
  const root = await mkdtemp(join(tmpdir(), "apex-microhack-invariants-"));
  try {
    await mkdir(join(root, "site/src/components"), { recursive: true });
    await writeFile(
      join(root, "site/src/components/retired.astro"),
      "07-ab-operations-guide.md",
    );
    const result = await runChecks(root);
    assert.match(result.failures.join("\n"), /retired operations artifact name/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("obsolete manual-only workflow claims are blocked but valid delegation is allowed", async () => {
  const root = await mkdtemp(join(tmpdir(), "apex-microhack-invariants-"));
  const path = join(root, "site/src/content/docs/workflow.md");
  try {
    await mkdir(join(root, "site/src/content/docs"), { recursive: true });
    await writeFile(
      path,
      "Orchestrator does not autonomously execute the main-agent sequence.\n" +
        "You must manually select `10-Challenger` for each review.\n" +
        "It is a human-selected main reviewer, not an automatic helper.\n",
    );
    const obsolete = await runChecks(root);
    assert.match(obsolete.failures.join("\n"), /obsolete Orchestrator execution claim/);
    assert.match(obsolete.failures.join("\n"), /mandatory manual Challenger selection/);
    assert.match(obsolete.failures.join("\n"), /obsolete independent-review claim/);

    await writeFile(
      path,
      "Independent tasks can use parallel execution with disjoint writes.\n" +
        "The Accelerator may configure chat.customAgentInSubagent.enabled.\n" +
        "Keep 00-handoff.md for recovery and 05-iac-handoff.json for deployment.\n" +
        "The docs repository uses .vscode/mcp.json for Astro Docs.\n" +
        "10-Challenger is optional; deployment requires separate human approval.\n",
    );
    const current = await runChecks(root);
    assert.deepEqual(
      current.failures.filter((failure) => failure.includes("workflow.md")),
      [],
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("C2 WAF assessment requires explicit action_register: true and estimate labeling", async () => {
  const text = await readFile(
    new URL("../site/src/content/docs/challenges/challenge-2-waf-assessment.md", import.meta.url),
    "utf8",
  );
  assert.match(text, /action_register:\s*true/);
  assert.match(text, /visual_charts:\s*true/);
  assert.match(text, /retail estimate/i);
});

test("C4 enforces preview-only boundary, pinned CoE SHA, and separate consumer copy", async () => {
  const text = await readFile(
    new URL(
      "../site/src/content/docs/challenges/challenge-4-coe-consumer-preview.md",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(text, /c603ba22ad674485b7279a1d369386d1f056ea38/);
  assert.match(text, /az deployment sub what-if/);
  assert.match(text, /infra\/bicep\/freshconnect-consumer\//);
  assert.match(text, /new, unreviewed consumer evidence/i);
  assert.match(text, /offline compile-only fallback/i);
});

test("C6 frames as-built as planned-state draft/gap mode, not Step 7 completion", async () => {
  const text = await readFile(
    new URL("../site/src/content/docs/challenges/challenge-6-as-built-docs.md", import.meta.url),
    "utf8",
  );
  assert.match(text, /07-operations-runbook\.md/);
  assert.match(text, /planned-state draft\/gap/i);
  assert.match(text, /never claiming Step 6|Do not claim Step 6/i);
});

test("quick reference bonus targets stay aligned with the scoring rubric (+20 max)", async () => {
  const [reference, rubric] = await Promise.all([
    readFile(
      new URL("../site/src/content/docs/guides/quick-reference-card.md", import.meta.url),
      "utf8",
    ),
    readFile(new URL("../facilitator/scoring-rubric.md", import.meta.url), "utf8"),
  ]);
  assert.match(reference, /Bonus Targets \(\+20 max\)/);
  assert.match(rubric, /Bonus Points \(\+20 max\)/);
  assert.match(reference, /WAF \/ WARP CSV Export \| \+5/);
  assert.match(rubric, /WAF \/ WARP CSV Export \| \+5/);
});
