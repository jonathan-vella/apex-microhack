import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { copyFile, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const pythonCmd = process.platform === "win32" ? "python" : "python3";

function hasCommand(cmd, args = ["--version"]) {
  const res = spawnSync(cmd, args, { stdio: "pipe" });
  return res.status === 0;
}

function sha256File(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

function resolveApexPluginScripts() {
  if (process.env.APEX_PLUGIN_ROOT) {
    const envPath = join(process.env.APEX_PLUGIN_ROOT, "skills", "apex-rfi-rfp", "scripts");
    assert.ok(
      existsSync(join(envPath, "xlsx_ast_cache.py")),
      `APEX_PLUGIN_ROOT set (${process.env.APEX_PLUGIN_ROOT}) but xlsx_ast_cache.py is missing at ${envPath}`,
    );
    return envPath;
  }
  const candidates = [
    join(
      homedir(),
      ".copilot",
      "installed-plugins",
      "apex-plugins",
      "apex-rfi-rfp",
      "skills",
      "apex-rfi-rfp",
      "scripts",
    ),
  ];
  const found = candidates.find((p) => existsSync(join(p, "xlsx_ast_cache.py"))) ?? null;
  if (process.env.CI === "true") {
    assert.ok(found, "Expected APEX plugin scripts in CI (set APEX_PLUGIN_ROOT)");
  }
  return found;
}

test("starter-kit Bicep templates compile and lint cleanly when bicep CLI is installed", (t) => {
  if (!hasCommand("bicep", ["--version"])) {
    t.skip("bicep CLI not installed in this environment");
    return;
  }

  for (const rel of [
    "starter-kit/fjorddirect-legacy/main.bicep",
    "starter-kit/medfresh-consumer-template/main.bicep",
  ]) {
    const full = join(repoRoot, rel);
    const res = spawnSync("bicep", ["build", full, "--stdout"], { stdio: "pipe" });
    assert.equal(res.status, 0, `bicep build failed for ${rel}: ${res.stderr.toString("utf8")}`);
  }

  // Consumer template must also pass bicep lint and bicep build-params
  const consumerMain = join(repoRoot, "starter-kit/medfresh-consumer-template/main.bicep");
  const consumerParam = join(
    repoRoot,
    "starter-kit/medfresh-consumer-template/main.bicepparam",
  );
  const lintRes = spawnSync("bicep", ["lint", consumerMain], { stdio: "pipe" });
  assert.equal(lintRes.status, 0, `bicep lint failed: ${lintRes.stderr.toString("utf8")}`);
  const paramRes = spawnSync("bicep", ["build-params", consumerParam, "--stdout"], {
    stdio: "pipe",
  });
  assert.equal(
    paramRes.status,
    0,
    `bicep build-params failed: ${paramRes.stderr.toString("utf8")}`,
  );
});

test("SkandiaMart RFP fixtures contain required planted defects and preserve original SHA-256", async (t) => {
  const hasOpenpyxl =
    spawnSync(pythonCmd, ["-c", "import openpyxl"], { stdio: "pipe" }).status === 0;
  if (!hasOpenpyxl) {
    t.skip("Python + openpyxl not installed in this environment");
    return;
  }

  const xlsxPath = join(
    repoRoot,
    "starter-kit/skandiamart-rfp/source/skandiamart-draft-boq.xlsx",
  );
  const skusPath = join(
    repoRoot,
    "starter-kit/skandiamart-rfp/fixtures/skandiamart-draft-skus.json",
  );
  const bundlePath = join(
    repoRoot,
    "starter-kit/skandiamart-rfp/fixtures/skandiamart-draft-pricing-bundle.json",
  );

  const origHash = sha256File(await readFile(xlsxPath));

  // Plugin-independent assertions (always run in CI):
  // 1. Workbook structure, >255-char footer, and missing <v> formula caches in OOXML
  const inspectOut = execFileSync(
    pythonCmd,
    [
      "-c",
      `import openpyxl, zipfile, xml.etree.ElementTree as ET, json
p = ${JSON.stringify(xlsxPath)}
wb = openpyxl.load_workbook(p)
ws = wb['BoQ_Draft']
with zipfile.ZipFile(p) as z:
    root = ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
ns = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
formulas = root.findall('.//m:c[m:f]', ns)
uncached = [c.attrib.get('r') for c in formulas if (v := c.find('m:v', ns)) is None or not (v.text or '').strip()]
print(json.dumps({'footer_len': len(ws.oddFooter.center.text or ''), 'rows': ws.max_row, 'formula_count': len(formulas), 'uncached_count': len(uncached)}))`,
    ],
    { stdio: "pipe" },
  ).toString("utf8");
  const meta = JSON.parse(inspectOut);
  assert.ok(meta.footer_len > 255, `Expected footer > 255 chars, got ${meta.footer_len}`);
  assert.equal(meta.rows, 9);
  assert.equal(meta.formula_count, 8);
  assert.equal(meta.uncached_count, 8, "Expected all 8 formula cells to lack <v> cache");

  // 2. Companion SKU JSON & pricing bundle fixtures contain exact planted defect rows
  const skusDoc = JSON.parse(await readFile(skusPath, "utf8"));
  assert.equal(skusDoc.candidates.length, 5);
  assert.ok(skusDoc.candidates.some((c) => c.service === "Azure Cache for Redis" && c.tier === "Standard"));
  assert.ok(skusDoc.candidates.some((c) => c.service === "Application Insights" && c.sku === "Classic"));
  assert.ok(skusDoc.candidates.some((c) => c.service === "Public IP Addresses" && c.sku === "Basic"));
  assert.ok(skusDoc.candidates.some((c) => c.sku === "Standard_B2s"));

  const bundleDoc = JSON.parse(await readFile(bundlePath, "utf8"));
  assert.ok(bundleDoc.items.some((i) => i.type === "DevTestConsumption"));

  // Integration assertions run against the installed apex-rfi-rfp package when available.
  const pluginScripts = resolveApexPluginScripts();
  if (!pluginScripts) {
    assert.fail("Expected apex-rfi-rfp plugin scripts for integration tests");
  }

  const xlsxAudit = join(pluginScripts, "xlsx_ast_cache.py");
  const skuAudit = join(pluginScripts, "audit_pursuit_skus_and_rates.py");

  // Step 1: Original workbook triggers HeaderFooterLimitError without mutating SHA-256
  const step1 = spawnSync(pythonCmd, [xlsxAudit, "--workbook", xlsxPath, "--verify", "--json"], {
    stdio: "pipe",
  });
  assert.equal(step1.status, 1);
  const step1Json = JSON.parse(step1.stdout.toString("utf8"));
  assert.equal(step1Json.error_type, "HeaderFooterLimitError");
  assert.equal(sha256File(await readFile(xlsxPath)), origHash);

  // Step 2: Footer-fixed temp copy triggers missing <v> formula cache error; rebuilt copy passes
  const work = await mkdtemp(join(tmpdir(), "apex-rfp-xlsx-test-"));
  try {
    const fixedFooter = join(work, "fixed-footer.xlsx");
    await copyFile(xlsxPath, fixedFooter);
    execFileSync(
      pythonCmd,
      [
        "-c",
        `import openpyxl; wb=openpyxl.load_workbook(${JSON.stringify(fixedFooter)}); wb['BoQ_Draft'].oddFooter.center.text='SkandiaMart Draft'; wb.save(${JSON.stringify(fixedFooter)})`,
      ],
      { stdio: "pipe" },
    );

    const step2 = spawnSync(
      pythonCmd,
      [xlsxAudit, "--workbook", fixedFooter, "--verify", "--json"],
      { stdio: "pipe" },
    );
    assert.equal(step2.status, 1, "Expected missing <v> formula caches to fail --verify");

    // Step 3: Inject caches into rebuilt copy and assert clean --verify PASS
    const rebuilt = join(work, "rebuilt.xlsx");
    execFileSync(pythonCmd, [xlsxAudit, "--workbook", fixedFooter, "-o", rebuilt], {
      stdio: "pipe",
    });
    const step3 = spawnSync(pythonCmd, [xlsxAudit, "--workbook", rebuilt, "--verify", "--json"], {
      stdio: "pipe",
    });
    assert.equal(
      step3.status,
      0,
      `Expected rebuilt workbook to pass --verify: ${step3.stdout.toString("utf8")} ${step3.stderr.toString("utf8")}`,
    );
  } finally {
    await rm(work, { recursive: true, force: true });
  }

  // SKU audit assertions
  const skuRes = spawnSync(
    pythonCmd,
    [skuAudit, "--audit-skus", skusPath, "--report-only"],
    { stdio: "pipe" },
  );
  assert.equal(skuRes.status, 0);
  const skuJson = JSON.parse(skuRes.stdout.toString("utf8"));
  assert.equal(skuJson.retired_count, 3);
  assert.equal(skuJson.advisory_count, 1);

  // Pricing bundle audit assertions
  const bundleRes = spawnSync(
    pythonCmd,
    [skuAudit, "--validate-bundle", bundlePath, "--report-only"],
    { stdio: "pipe" },
  );
  assert.equal(bundleRes.status, 1);
  const bundleJson = JSON.parse(bundleRes.stdout.toString("utf8"));
  assert.equal(bundleJson.ok, false);
  assert.ok(
    bundleJson.errors.some((e) => /DevTestConsumption/i.test(e)),
    "Expected DevTestConsumption error in bundle validation",
  );

  // C4 end-to-end structural smoke test: agent-output/skandiamart-rfp/source/ + --root + verify_pursuit_package.py
  const extractScript = join(pluginScripts, "extract_pursuit_sources.py");
  const verifyScript = join(pluginScripts, "verify_pursuit_package.py");
  const c4Work = await mkdtemp(join(tmpdir(), "apex-c4-package-test-"));
  try {
    const pkgDir = join(c4Work, "agent-output", "skandiamart-rfp");
    const srcDir = join(pkgDir, "source");
    const metaDir = join(pkgDir, "_meta");
    await mkdir(metaDir, { recursive: true });
    await cp(join(repoRoot, "starter-kit/skandiamart-rfp/source"), srcDir, { recursive: true });

    const extRes = spawnSync(
      pythonCmd,
      [
        extractScript,
        "--source-dir",
        srcDir,
        "--root",
        pkgDir,
        "--manifest-out",
        join(metaDir, "source-manifest.json"),
        "--markdown-out",
        join(metaDir, "extracted-sources.md"),
      ],
      { stdio: "pipe" },
    );
    assert.equal(
      extRes.status,
      0,
      `extract_pursuit_sources.py failed: ${extRes.stderr.toString("utf8")}`,
    );
    const manifest = JSON.parse(await readFile(join(metaDir, "source-manifest.json"), "utf8"));
    assert.equal(manifest.files.length, 2);

    const validReadme = [
      "# SkandiaMart RFI/RFP Pursuit Package",
      "",
      "## 📋 Project Summary",
      "",
      "Forensic audit and RFI response package; no numbered delivery step completion is asserted.",
      "",
      "## ✅ Workflow Progress",
      "",
      "Completed read-only intake and forensic audits.",
      "",
      "## 🏛️ Architecture",
      "",
      "Single-region multi-AZ `swedencentral` baseline.",
      "",
      "## 📄 Generated Artifacts",
      "",
      "- [Source Manifest](_meta/source-manifest.json)",
      "",
      "## 🔗 Related Resources",
      "",
      "- [RFI Clauses](source/skandiamart-rfi-clauses.md)",
      "",
    ].join("\n");
    await writeFile(join(pkgDir, "README.md"), validReadme, "utf8");

    const verPass = spawnSync(pythonCmd, [verifyScript, "--project-dir", pkgDir], {
      stdio: "pipe",
    });
    assert.equal(
      verPass.status,
      0,
      `Expected C4 package layout to pass verify_pursuit_package.py: ${verPass.stdout.toString("utf8")} ${verPass.stderr.toString("utf8")}`,
    );

    // Negative check 1: wrong README H2 heading must fail verification
    await writeFile(
      join(pkgDir, "README.md"),
      validReadme.replace("## 📋 Project Summary", "## Wrong Heading"),
      "utf8",
    );
    const verBadH2 = spawnSync(pythonCmd, [verifyScript, "--project-dir", pkgDir], {
      stdio: "pipe",
    });
    assert.notEqual(verBadH2.status, 0, "Expected invalid README H2s to fail verifier");

    // Restore valid README, then mutate a hashed source file -> must fail SHA-256 check
    await writeFile(join(pkgDir, "README.md"), validReadme, "utf8");
    await writeFile(join(srcDir, "skandiamart-rfi-clauses.md"), "mutated\n", "utf8");
    const verTampered = spawnSync(pythonCmd, [verifyScript, "--project-dir", pkgDir], {
      stdio: "pipe",
    });
    assert.notEqual(verTampered.status, 0, "Expected mutated source file to fail verifier");
  } finally {
    await rm(c4Work, { recursive: true, force: true });
  }
});
