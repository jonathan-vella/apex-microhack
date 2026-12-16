import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmod, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const setupScript = join(repoRoot, "scripts", "Setup-GovernancePolicies.ps1");
const statusScript = join(repoRoot, "scripts", "Get-GovernanceStatus.ps1");
const removeScript = join(repoRoot, "scripts", "Remove-GovernancePolicies.ps1");

test("all governance PowerShell scripts declare #Requires -Version 7.0", async () => {
  for (const scriptPath of [setupScript, statusScript, removeScript]) {
    const text = await readFile(scriptPath, "utf8");
    assert.match(text, /^#Requires -Version 7\.0\b/m);
  }
});

test("governance lifecycle scripts create 8 assignments, report status without invalid --scope, and remove all 8 under pwsh", async (t) => {
  if (spawnSync("pwsh", ["--version"], { stdio: "pipe" }).status !== 0) {
    t.skip("pwsh 7+ not installed in this environment");
    return;
  }

  const work = await mkdtemp(join(tmpdir(), "apex-gov-scripts-test-"));
  const binDir = join(work, "bin");
  const stateFile = join(work, "az-state.json");
  const mockAzMjs = join(work, "mock-az.mjs");

  try {
    await mkdir(binDir, { recursive: true });
    await writeFile(
      stateFile,
      JSON.stringify({ assignments: [], compliance: [], calls: [] }, null, 2),
      "utf8",
    );

    const mockAzSource = `
import { readFileSync, writeFileSync } from "node:fs";

const stateFile = process.env.MOCK_AZ_STATE;
const state = JSON.parse(readFileSync(stateFile, "utf8"));
const args = process.argv.slice(2);
state.calls.push(args);

const getOpt = (name) => {
  const idx = args.indexOf(name);
  return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : null;
};

if (args[0] === "account" && args[1] === "set") {
  writeFileSync(stateFile, JSON.stringify(state, null, 2));
  process.exit(0);
}
if (args[0] === "account" && args[1] === "show") {
  writeFileSync(stateFile, JSON.stringify(state, null, 2));
  console.log("00000000-0000-0000-0000-000000000099");
  process.exit(0);
}
if (args[0] === "policy" && args[1] === "assignment" && args[2] === "show") {
  const name = getOpt("--name");
  const found = state.assignments.find((a) => a.name === name);
  writeFileSync(stateFile, JSON.stringify(state, null, 2));
  if (!found) {
    console.error("AssignmentNotFound");
    process.exit(3);
  }
  console.log(JSON.stringify(found));
  process.exit(0);
}
if (args[0] === "policy" && args[1] === "assignment" && args[2] === "create") {
  const name = getOpt("--name");
  const displayName = getOpt("--display-name");
  const scope = getOpt("--scope");
  const enforcementMode = getOpt("--enforcement-mode") || "Default";
  const rawParams = getOpt("--params");
  try {
    JSON.parse(rawParams);
  } catch (err) {
    writeFileSync(stateFile, JSON.stringify(state, null, 2));
    console.error("Invalid JSON in --params:", rawParams, err.message);
    process.exit(2);
  }
  const entry = {
    id: \`\${scope}/providers/Microsoft.Authorization/policyAssignments/\${name}\`,
    name,
    displayName,
    enforcementMode,
  };
  state.assignments.push(entry);
  writeFileSync(stateFile, JSON.stringify(state, null, 2));
  console.log(JSON.stringify(entry));
  process.exit(0);
}
if (args[0] === "policy" && args[1] === "assignment" && args[2] === "list") {
  const query = getOpt("--query") || "";
  const list = query.includes("microhack-")
    ? state.assignments.filter((a) => a.name.startsWith("microhack-"))
    : state.assignments;
  writeFileSync(stateFile, JSON.stringify(state, null, 2));
  console.log(JSON.stringify(list));
  process.exit(0);
}
if (args[0] === "policy" && args[1] === "assignment" && args[2] === "delete") {
  const name = getOpt("--name");
  state.assignments = state.assignments.filter((a) => a.name !== name);
  writeFileSync(stateFile, JSON.stringify(state, null, 2));
  process.exit(0);
}
if (args[0] === "policy" && args[1] === "state" && args[2] === "summarize") {
  if (args.includes("--scope")) {
    writeFileSync(stateFile, JSON.stringify(state, null, 2));
    console.error("unrecognized arguments: --scope");
    process.exit(2);
  }
  writeFileSync(stateFile, JSON.stringify(state, null, 2));
  console.log(JSON.stringify({ policyAssignments: state.compliance }));
  process.exit(0);
}

writeFileSync(stateFile, JSON.stringify(state, null, 2));
console.error("Unhandled mock az command:", args.join(" "));
process.exit(1);
`;
    await writeFile(mockAzMjs, mockAzSource, "utf8");

    if (process.platform === "win32") {
      await writeFile(
        join(binDir, "az.cmd"),
        `@echo off\r\n"${process.execPath}" "${mockAzMjs}" %*\r\n`,
        "utf8",
      );
    } else {
      const shPath = join(binDir, "az");
      await writeFile(shPath, `#!/usr/bin/env bash\nexec "${process.execPath}" "${mockAzMjs}" "$@"\n`, "utf8");
      await chmod(shPath, 0o755);
    }

    const env = {
      ...process.env,
      MOCK_AZ_STATE: stateFile,
      PATH: `${binDir}${delimiter}${process.env.PATH}`,
    };

    const runPwshJson = (psCommand) => {
      const res = spawnSync(
        "pwsh",
        [
          "-NoProfile",
          "-Command",
          `$ErrorActionPreference = 'Stop'; $WarningPreference = 'SilentlyContinue'; @(${psCommand}) | ConvertTo-Json -Compress -AsArray`,
        ],
        {
          env,
          stdio: "pipe",
        },
      );
      const stderr = res.stderr.toString("utf8").trim();
      assert.equal(res.status, 0, `pwsh command failed (${psCommand}): ${stderr}`);
      assert.equal(stderr, "", `Unexpected pwsh stderr (${psCommand}): ${stderr}`);
      const out = res.stdout.toString("utf8").trim();
      return out ? JSON.parse(out) : [];
    };

    // 1. Setup creates all 8 microhack-* assignments; re-run skips all 8
    const setup1 = runPwshJson(
      `& ${JSON.stringify(setupScript)} -Subscription 'sub-test' -Confirm:$false`,
    )[0];
    assert.equal(setup1.Created, 8);
    assert.equal(setup1.Failed, 0);

    const setup2 = runPwshJson(
      `& ${JSON.stringify(setupScript)} -Subscription 'sub-test' -Confirm:$false`,
    )[0];
    assert.equal(setup2.Created, 0);
    assert.equal(setup2.Skipped, 8);

    // 2. Empty sandbox compliance summary -> all 8 report State = 'Assigned' (and no --scope flag used)
    const statusEmpty = runPwshJson(
      `& ${JSON.stringify(statusScript)} -Subscription 'sub-test' -MicrohackOnly`,
    );
    assert.equal(statusEmpty.length, 8);
    assert.ok(
      statusEmpty.every((row) => row.State === "Assigned" && row.EnforcementMode === "Default"),
    );

    // 3. Populated compliance summary -> NonCompliant & Compliant states resolve accurately
    const state = JSON.parse(await readFile(stateFile, "utf8"));
    state.compliance = [
      {
        policyAssignmentId: state.assignments[0].id,
        results: { resourceDetails: [{ complianceState: "compliant", count: 3 }] },
      },
      {
        policyAssignmentId: state.assignments[1].id,
        results: { resourceDetails: [{ complianceState: "noncompliant", count: 2 }] },
      },
    ];
    await writeFile(stateFile, JSON.stringify(state, null, 2), "utf8");

    const statusEval = runPwshJson(
      `& ${JSON.stringify(statusScript)} -Subscription 'sub-test' -MicrohackOnly`,
    );
    assert.equal(statusEval[0].State, "Compliant");
    assert.equal(statusEval[1].State, "NonCompliant");

    // 4. Remove deletes all 8 assignments cleanly (and idempotent re-run handles 0 assignments under StrictMode)
    const removed = runPwshJson(
      `& ${JSON.stringify(removeScript)} -Subscription 'sub-test' -Confirm:$false`,
    )[0];
    assert.equal(removed.Removed, 8);
    assert.equal(removed.Failed, 0);

    const removedAgain = runPwshJson(
      `& ${JSON.stringify(removeScript)} -Subscription 'sub-test' -Confirm:$false`,
    )[0];
    assert.equal(removedAgain.Removed, 0);

    const statusAfter = runPwshJson(
      `& ${JSON.stringify(statusScript)} -Subscription 'sub-test' -MicrohackOnly`,
    );
    assert.equal(statusAfter.length, 0);
  } finally {
    await rm(work, { recursive: true, force: true });
  }
});
