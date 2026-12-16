import { access, readFile, readdir } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const defaultRoot = fileURLToPath(new URL("..", import.meta.url));
const textExtensions = new Set([".astro", ".bicep", ".md", ".mdx", ".ps1", ".yml", ".yaml"]);
const challengeContract = [
  ["challenge-1-assess.md", 60],
  ["challenge-2-design.md", 60],
  ["challenge-3-deliver.md", 90],
  ["challenge-4-win.md", 60],
  ["challenge-5-showcase.md", 60],
];

async function collectFiles(path) {
  let entries;
  try {
    entries = await readdir(path, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const files = [];

  for (const entry of entries) {
    if (entry.name === "tmp") continue;
    const fullPath = join(path, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (textExtensions.has(extname(entry.name))) {
      files.push(fullPath);
    }
  }

  return files;
}

export async function runChecks(root = defaultRoot) {
  const includedRoots = [
    ".devcontainer",
    ".github/ISSUE_TEMPLATE",
    ".github/agents",
    ".github/skills",
    "facilitator",
    "scripts",
    "starter-kit",
    "site/src/content/docs",
    "site/src/components",
  ];
  const includedFiles = [
    "README.md",
    "CONTRIBUTING.md",
    "AGENTS.md",
    "scripts/README.md",
    ".github/PULL_REQUEST_TEMPLATE.md",
  ];
  const files = [
    ...(await Promise.all(
      includedRoots.map((path) => collectFiles(join(root, path))),
    )).flat(),
    ...(await Promise.all(
      includedFiles.map(async (path) => {
        const fullPath = join(root, path);
        try {
          await access(fullPath);
          return fullPath;
        } catch (error) {
          if (error.code === "ENOENT") return null;
          throw error;
        }
      }),
    )).filter(Boolean),
  ];
  const retiredPatterns = [
    {
      pattern: /azure-agentic-infraops-accelerator/gi,
      message: "retired Accelerator repository name",
    },
    {
      pattern: /jonathan-vella\.github\.io\/azure-agentic-infraops/gi,
      message: "retired documentation URL",
    },
    {
      pattern: /07-ab-operations-guide\.md/gi,
      message: "retired operations artifact name",
    },
    {
      pattern: /other SKUs do not include the required functionality/gi,
      message: "unsupported Copilot entitlement claim",
    },
    {
      pattern: /Node\.js?\s*\+?\s*npm\s*[|:]?\s*22\.x|Node\s+22\.x/gi,
      message: "retired Node 22 environment claim",
    },
    {
      pattern: /\bdoes not autonomously execute the main-agent sequence\b/gi,
      message: "obsolete Orchestrator execution claim",
    },
    {
      pattern:
        /\b(?:must|have to|are required to)\s+(?:manually\s+)?select\s+`?10-Challenger\b`?/gi,
      message: "mandatory manual Challenger selection",
    },
    {
      pattern: /\bhuman-selected main reviewer,\s+not an automatic helper\b/gi,
      message: "obsolete independent-review claim",
    },
    {
      pattern:
        /\bChallenge [678]\b|\b[78] challenges\b|\beight workshop challenges\b|\bDR Curveball\b|105 base \+ 25 bonus|\/130\b/gi,
      message: "retired 7/8-challenge or legacy scoring reference",
    },
    {
      pattern: /\bImport-CoeArchetype\.ps1\b|\bimport-coe-archetype\.sh\b|\bLoad Testing\b|\bk6\b/gi,
      message: "retired importer or load-testing reference",
    },
    {
      pattern:
        /\bscoring-rubric\.md\b|\bHackerBoard\b|\bleaderboard\b|\bBonus Targets\b|\bBonus Points\b|\b\d+\s+pts\b/gi,
      message: "retired scoring, points, or leaderboard reference",
    },
    {
      pattern: /\bfreshconnect\b|\bNordic Fresh Foods\b/gi,
      message: "retired FreshConnect / Nordic Fresh Foods brand reference (use Acme / MedFresh)",
    },
    {
      pattern:
        /\bpods?\b|\bpod's\b|\byour team\b|\beach team\b|\bper team\b|\bteam lead\b|\bteam approvals?\b|\bteam repository\b|\bTeam Size\b|\bTeam Structure\b|\bTeam Name\b|\bTeam Roles\b|\bDual-Track\b|\bone subscription per team\b/gi,
      message: "retired team/pod setup reference (workshop is individual-student only)",
    },
  ];
  const failures = [];

  for (const file of files) {
    const text = await readFile(file, "utf8");
    const displayPath = relative(root, file);
    for (const { pattern, message } of retiredPatterns) {
      for (const match of text.matchAll(pattern)) {
        const line = text.slice(0, match.index).split(/\r?\n/).length;
        failures.push(`${displayPath}:${line}: ${message}`);
      }
    }

    if (displayPath.endsWith(".md") || displayPath.endsWith(".mdx")) {
      const fenceRegex = /^([ \t]*)```[^\r\n]*\r?\n([\s\S]*?)^\1```/gm;
      for (const match of text.matchAll(fenceRegex)) {
        const body = match[2];
        const hasPs = /\b(New-Item|Copy-Item|Set-Location|Test-Path|Out-Null)\b/.test(body);
        const hasBash = /\b(mkdir\s+-p|cp\s+-r)\b|\/dev\/null/.test(body);
        if (hasPs && hasBash) {
          const line = text.slice(0, match.index).split(/\r?\n/).length;
          failures.push(
            `${displayPath}:${line}: mixed Bash and PowerShell commands in a single code fence`,
          );
        }
      }
    }
  }

  let totalMinutes = 0;
  for (const [fileName, minutes] of challengeContract) {
    const path = join(root, "site/src/content/docs/challenges", fileName);
    let text;
    try {
      text = await readFile(path, "utf8");
    } catch {
      failures.push(
        `site/src/content/docs/challenges/${fileName}: required challenge file is missing`,
      );
      continue;
    }

    const infoPattern = new RegExp(`\\*\\*${minutes}\\s+min\\*\\*`);
    if (!infoPattern.test(text)) {
      failures.push(
        `site/src/content/docs/challenges/${fileName}: expected ${minutes} min`,
      );
    }

    totalMinutes += minutes;
  }

  if (challengeContract.length !== 5) {
    failures.push(`challenge contract: expected 5 challenges, found ${challengeContract.length}`);
  }
  if (totalMinutes !== 330) {
    failures.push(`challenge contract: expected 330 total minutes, found ${totalMinutes}`);
  }

  return { failures, totalMinutes };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { failures, totalMinutes } = await runChecks();
  if (failures.length > 0) {
    console.error("Content invariant checks failed:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exitCode = 1;
  } else {
    console.log(
      `Content invariants passed: 5 challenges, ${totalMinutes} minutes, zero scoring.`,
    );
  }
}
