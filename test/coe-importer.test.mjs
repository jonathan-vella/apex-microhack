import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const psScript = join(repoRoot, "scripts", "Import-CoeArchetype.ps1");
const shScript = join(repoRoot, "scripts", "import-coe-archetype.sh");

function sha256(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

async function createMockCoeRepo(dir) {
  await mkdir(join(dir, "agent-output/university"), { recursive: true });
  await mkdir(join(dir, "infra/bicep/university"), { recursive: true });
  await writeFile(
    join(dir, "agent-output/university/05-iac-handoff.json"),
    JSON.stringify({ tree_hash: "abc123", version: 1 }) + "\n",
  );
  await writeFile(
    join(dir, "infra/bicep/university/main.bicep"),
    "targetScope = 'subscription'\nparam suffix string = 'test'\n",
  );

  const git = (args) =>
    execFileSync("git", args, {
      cwd: dir,
      stdio: "pipe",
      env: {
        ...process.env,
        GIT_AUTHOR_NAME: "Test",
        GIT_AUTHOR_EMAIL: "test@example.com",
        GIT_COMMITTER_NAME: "Test",
        GIT_COMMITTER_EMAIL: "test@example.com",
      },
    })
      .toString("utf8")
      .trim();

  git(["init", "-b", "main"]);
  git(["add", "."]);
  git(["commit", "-m", "seed mock CoE archetype"]);
  return git(["rev-parse", "HEAD"]);
}

function runImporter({ target, repoUrl, commitSha, force = false }) {
  if (process.platform === "win32") {
    const args = [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-File",
      psScript,
      "-TargetRepo",
      target,
      "-RepoUrl",
      repoUrl,
      "-CommitSha",
      commitSha,
    ];
    if (force) args.push("-Force");
    return execFileSync("powershell", args, { stdio: "pipe" }).toString("utf8");
  }

  const args = [shScript, "--target", target, "--repo-url", repoUrl, "--commit", commitSha];
  if (force) args.push("--force");
  return execFileSync("bash", args, { stdio: "pipe" }).toString("utf8");
}

test("CoE importer copies pinned commit with SHA-256 parity, enforces overwrite guard, and updates .gitignore", async () => {
  const work = await mkdtemp(join(tmpdir(), "apex-coe-importer-test-"));
  const mockCoe = join(work, "mock-coe");
  const consumer = join(work, "consumer");
  try {
    await mkdir(mockCoe, { recursive: true });
    await mkdir(consumer, { recursive: true });
    const commitSha = await createMockCoeRepo(mockCoe);

    const out = runImporter({ target: consumer, repoUrl: mockCoe, commitSha });
    assert.match(out, new RegExp(commitSha));

    const srcHandoff = await readFile(join(mockCoe, "agent-output/university/05-iac-handoff.json"));
    const dstHandoff = await readFile(
      join(consumer, "agent-output/university/05-iac-handoff.json"),
    );
    assert.equal(sha256(dstHandoff), sha256(srcHandoff));

    const gitignore = await readFile(join(consumer, ".gitignore"), "utf8");
    assert.match(gitignore, /^agent-output\/\*\*\/tmp\/$/m);

    // Refuses accidental overwrite without force
    assert.throws(
      () => runImporter({ target: consumer, repoUrl: mockCoe, commitSha, force: false }),
      /Refusing to overwrite/i,
    );

    // Succeeds with force
    runImporter({ target: consumer, repoUrl: mockCoe, commitSha, force: true });

    // Fails cleanly on nonexistent commit SHA
    assert.throws(() =>
      runImporter({
        target: consumer,
        repoUrl: mockCoe,
        commitSha: "0000000000000000000000000000000000000000",
        force: true,
      }),
    );
  } finally {
    await rm(work, { recursive: true, force: true });
  }
});
