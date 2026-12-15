#!/usr/bin/env node
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import {
  cp,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const DEFAULT_REPO_URL = "https://github.com/jonathan-vella/apex-factory-coe.git";
const DEFAULT_COMMIT_SHA = "c603ba22ad674485b7279a1d369386d1f056ea38";
const IGNORE_RULE = "agent-output/**/tmp/";

function parseArgs(argv) {
  const opts = {
    target: process.cwd(),
    repoUrl: DEFAULT_REPO_URL,
    commit: DEFAULT_COMMIT_SHA,
    force: false,
  };
  const nextValue = (flag, idx) => {
    const val = argv[idx + 1];
    if (!val || val.startsWith("-")) {
      throw new Error(`Missing value for ${flag}`);
    }
    return val;
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--target") {
      opts.target = nextValue(arg, i);
      i++;
    } else if (arg === "--repo-url") {
      opts.repoUrl = nextValue(arg, i);
      i++;
    } else if (arg === "--commit") {
      opts.commit = nextValue(arg, i);
      i++;
    } else if (arg === "--force") {
      opts.force = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  if (opts.repoUrl.startsWith("-")) {
    throw new Error(`Invalid --repo-url: '${opts.repoUrl}'`);
  }
  if (!/^[0-9a-f]{7,40}$/i.test(opts.commit)) {
    throw new Error(`Invalid --commit SHA: '${opts.commit}'`);
  }
  return opts;
}

function sha256(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

async function listFiles(dir, base = dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listFiles(full, base)));
    else if (entry.isFile()) files.push(full.slice(base.length + 1));
  }
  return files;
}

function git(cwd, args) {
  execFileSync("git", args, { cwd, stdio: "pipe" });
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const targetRepo = resolve(opts.target);
  const destAgent = join(targetRepo, "agent-output", "university");
  const destInfra = join(targetRepo, "infra", "bicep", "university");

  if (!opts.force) {
    for (const existing of [destAgent, destInfra]) {
      if (existsSync(existing)) {
        throw new Error(
          `Refusing to overwrite existing path '${existing}'. Re-run with --force to replace it.`,
        );
      }
    }
  }

  const tempRoot = await mkdtemp(join(tmpdir(), "apex-coe-import-"));
  try {
    git(tempRoot, ["init", "--quiet"]);
    git(tempRoot, ["remote", "add", "--", "origin", opts.repoUrl]);
    try {
      git(tempRoot, ["fetch", "--quiet", "--depth", "1", "origin", opts.commit]);
    } catch {
      git(tempRoot, ["fetch", "--quiet", "origin"]);
    }
    git(tempRoot, ["-c", "core.autocrlf=false", "checkout", "--quiet", "--detach", opts.commit]);

    const srcAgent = join(tempRoot, "agent-output", "university");
    const srcInfra = join(tempRoot, "infra", "bicep", "university");
    if (!existsSync(srcAgent) || !existsSync(srcInfra)) {
      throw new Error(
        `Expected agent-output/university and infra/bicep/university in '${opts.repoUrl}' at '${opts.commit}'.`,
      );
    }

    // Stage and verify SHA-256 on every file before replacing destination trees
    const pairs = [
      [srcAgent, destAgent],
      [srcInfra, destInfra],
    ];
    for (const [src, dst] of pairs) {
      const stage = `${dst}.staging-${process.pid}`;
      await rm(stage, { recursive: true, force: true });
      await mkdir(dirname(dst), { recursive: true });
      try {
        await cp(src, stage, { recursive: true });
        for (const rel of await listFiles(src)) {
          const hSrc = sha256(await readFile(join(src, rel)));
          const hDst = sha256(await readFile(join(stage, rel)));
          if (hSrc !== hDst) {
            throw new Error(`SHA-256 mismatch for '${rel}': expected ${hSrc}, got ${hDst}`);
          }
        }
        await rm(dst, { recursive: true, force: true });
        await cp(stage, dst, { recursive: true });
      } finally {
        await rm(stage, { recursive: true, force: true });
      }
    }

    // Ensure consumer .gitignore keeps live governance delta scratch private (BOM-free UTF-8)
    const gitignorePath = join(targetRepo, ".gitignore");
    if (existsSync(gitignorePath)) {
      const text = await readFile(gitignorePath, "utf8");
      const lines = text.split(/\r?\n/);
      if (!lines.includes(IGNORE_RULE)) {
        const sep = text.length > 0 && !text.endsWith("\n") ? "\n" : "";
        await writeFile(gitignorePath, `${text}${sep}${IGNORE_RULE}\n`, "utf8");
      }
    } else {
      await writeFile(gitignorePath, `${IGNORE_RULE}\n`, "utf8");
    }

    console.log(`Imported pinned CoE archetype (${opts.commit}) into ${targetRepo}`);
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
