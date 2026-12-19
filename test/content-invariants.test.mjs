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

test("zero-scoring, retired brand, individual-student, and mixed-shell fence guards catch violations", async () => {
  const root = await mkdtemp(join(tmpdir(), "apex-microhack-scoring-"));
  try {
    await mkdir(join(root, "site/src/content/docs"), { recursive: true });
    await writeFile(
      join(root, "site/src/content/docs/sample.md"),
      [
        "See scoring-rubric.md for 20 pts on the leaderboard for FreshConnect.",
        "Assign roles in your pod and confirm one subscription per team.",
        "Client operations teams remain supported.",
        "   ```bash",
        "   mkdir -p imported",
        "   Copy-Item -Recurse foo bar",
        "   ```",
        "",
      ].join("\n"),
    );
    const result = await runChecks(root);
    const joined = result.failures.join("\n");
    assert.match(joined, /retired scoring, points, or leaderboard reference/);
    assert.match(joined, /retired FreshConnect \/ Nordic Fresh Foods brand reference/);
    assert.match(joined, /retired team\/pod setup reference/);
    assert.match(joined, /mixed Bash and PowerShell commands in a single code fence/);
    // Ensure "operations teams" on line 3 did NOT trigger the attendee-team guard
    assert.doesNotMatch(joined, /sample\.md:3:/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("C1 Assess requires explicit action_register: true and estimate labeling", async () => {
  const text = await readFile(
    new URL("../site/src/content/docs/challenges/challenge-1-assess.md", import.meta.url),
    "utf8",
  );
  assert.match(text, /action_register:\s*true/);
  assert.match(text, /visual_charts:\s*true/);
  assert.match(text, /retail estimate/i);
});

test("C3 Deliver enforces pinned CoE SHA, preview-only, offline fallback, and planned-state as-built boundary", async () => {
  const text = await readFile(
    new URL("../site/src/content/docs/challenges/challenge-3-deliver.md", import.meta.url),
    "utf8",
  );
  assert.match(text, /c603ba22ad674485b7279a1d369386d1f056ea38/);
  assert.match(text, /az deployment sub what-if/);
  assert.match(text, /infra\/bicep\/medfresh-consumer\//);
  assert.match(text, /new, unreviewed consumer evidence/i);
  assert.match(text, /offline static fallback/i);
  assert.match(text, /offline compile-only fallback/i);
  assert.match(text, /07-operations-runbook\.md/);
  assert.match(text, /planned-state draft\/gap/i);
  assert.match(text, /Do not claim Step 6/i);
});

test("C4 Win covers source/ containment layout, PLUGIN_ROOT init, 5 README H2s, and two-step xlsx_ast_cache verification", async () => {
  const text = await readFile(
    new URL("../site/src/content/docs/challenges/challenge-4-win.md", import.meta.url),
    "utf8",
  );
  assert.match(text, /PLUGIN_ROOT/);
  assert.match(
    text,
    /installed-plugins[\\/]+apex-plugins[\\/]+apex-rfi-rfp/,
  );
  assert.match(text, /agent-output\/skandiamart-rfp\/source/);
  assert.match(text, /--root agent-output\/skandiamart-rfp/);
  assert.match(text, /skandiamart-draft-skus\.json/);
  assert.match(text, /skandiamart-draft-pricing-bundle\.json/);
  assert.match(text, /HeaderFooterLimitError/);
  assert.match(text, /## 📋 Project Summary/);
  assert.match(text, /## ✅ Workflow Progress/);
  assert.match(text, /## 🏛️ Architecture/);
  assert.match(text, /## 📄 Generated Artifacts/);
  assert.match(text, /## 🔗 Related Resources/);
  assert.match(text, /verify_pursuit_package\.py/);
});

test("docs CI pins the merged Agent Plugins 1.1.0 source and tests use the pursuit plugin root", async () => {
  const workflow = await readFile(
    new URL("../.github/workflows/validate-docs.yml", import.meta.url),
    "utf8",
  );
  const starterTest = await readFile(
    new URL("./starter-kit.test.mjs", import.meta.url),
    "utf8",
  );

  assert.match(workflow, /49294cbde51cff1191704cbc368573ba4d1ba092/);
  assert.match(workflow, /plugins\/apex-rfi-rfp/);
  assert.match(starterTest, /installed-plugins[\s\S]*apex-rfi-rfp/);
  assert.doesNotMatch(starterTest, /if \(!pluginScripts\) \{\s*return;/);
});

test("participant docs use the APEX v1.9.0 install and hook contract", async () => {
  const paths = [
    "../site/src/content/docs/getting-started/setup.md",
    "../site/src/content/docs/getting-started/beginner-setup.md",
    "../site/src/content/docs/guides/copilot-guide.md",
    "../site/src/content/docs/guides/quick-reference-card.md",
    "../site/src/content/docs/reference/troubleshooting.mdx",
  ];
  const texts = await Promise.all(
    paths.map((path) => readFile(new URL(path, import.meta.url), "utf8")),
  );
  const combined = texts.join("\n");

  assert.match(combined, /Agent Plugins 1\.1\.0/);
  assert.match(combined, /Copilot CLI `>=1\.0\.128`/);
  assert.match(combined, /microsoft-docs@awesome-copilot/);
  assert.match(combined, /azure@awesome-copilot/);
  assert.match(combined, /copilot plugin update --all/);
  assert.match(combined, /copilot plugin list/);
  assert.match(combined, /not an APEX-only command/i);
  assert.doesNotMatch(
    combined,
    /copilot plugin update (?:microsoft-docs|azure|apex)[^\s`]*@/,
  );
  assert.match(combined, /root `hooks\.json`/);
  assert.match(combined, /Copilot CLI and Copilot App|Copilot CLI.*Copilot App/);
  assert.doesNotMatch(combined, /Agent Plugins 1\.0(?:\.0)?/i);
  assert.doesNotMatch(combined, /1\.0\.115/);
  assert.doesNotMatch(combined, /extension[- ]hook/i);
});

test("C5 Showcase uses individual Practice Readout and internal bid review framing", async () => {
  const text = await readFile(
    new URL("../site/src/content/docs/challenges/challenge-5-showcase.md", import.meta.url),
    "utf8",
  );
  assert.match(text, /agent-output\/acme-practice-readout\.md/);
  assert.match(text, /ready for internal bid review, with submission blockers disclosed/);
});
