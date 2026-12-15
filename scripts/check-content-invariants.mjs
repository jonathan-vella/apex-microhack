import { access, readFile, readdir } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const defaultRoot = fileURLToPath(new URL("..", import.meta.url));
const textExtensions = new Set([".astro", ".md", ".mdx", ".yml", ".yaml"]);
const challengeContract = [
  ["challenge-1-onboarding-coe.md", 35, 10],
  ["challenge-2-waf-assessment.md", 50, 20],
  ["challenge-3-coe-authoring.md", 50, 20],
  ["challenge-4-coe-consumer-preview.md", 60, 25],
  ["challenge-5-rfi-rfp-pursuit.md", 60, 15],
  ["challenge-6-as-built-docs.md", 30, 5],
  ["challenge-7-executive-showcase.md", 70, 10],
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
    ".github/ISSUE_TEMPLATE",
    "facilitator",
    "site/src/content/docs",
    "site/src/components",
  ];
  const includedFiles = ["README.md", "CONTRIBUTING.md", "AGENTS.md"];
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
      pattern: /\bChallenge 8\b|\bDR Curveball\b|105 base \+ 25 bonus|\/130\b/gi,
      message: "retired 8-challenge or legacy scoring reference",
    },
    {
      pattern: /\bImport-CoeArchetype\.ps1\b|\bimport-coe-archetype\.sh\b|\bLoad Testing\b|\bk6\b/gi,
      message: "retired importer or load-testing reference",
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
  }

  let totalMinutes = 0;
  let totalPoints = 0;
  for (const [index, [fileName, minutes, points]] of challengeContract.entries()) {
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

    const infoPattern = new RegExp(
      `\\*\\*${minutes}\\s+min\\*\\*[\\s\\S]*?\\*\\*${points}\\s+pts\\*\\*`,
    );
    if (!infoPattern.test(text)) {
      failures.push(
        `site/src/content/docs/challenges/${fileName}: expected ${minutes} min and ${points} pts`,
      );
    }

    totalMinutes += minutes;
    totalPoints += points;
  }

  if (challengeContract.length !== 7) {
    failures.push(`challenge contract: expected 7 challenges, found ${challengeContract.length}`);
  }
  if (totalMinutes !== 355) {
    failures.push(`challenge contract: expected 355 total minutes, found ${totalMinutes}`);
  }
  if (totalPoints !== 105) {
    failures.push(`challenge contract: expected 105 base points, found ${totalPoints}`);
  }

  return { failures, totalMinutes, totalPoints };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { failures, totalMinutes, totalPoints } = await runChecks();
  if (failures.length > 0) {
    console.error("Content invariant checks failed:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exitCode = 1;
  } else {
    console.log(
      `Content invariants passed: 7 challenges, ${totalMinutes} minutes, ${totalPoints} base points.`,
    );
  }
}
