import assert from "node:assert/strict";
import { execFile, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NEXT_BIN = path.join(APP_DIR, "node_modules", "next", "dist", "bin", "next");
const LH_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "evidence", "lighthouse");
const LH_CLI = process.env.LIGHTHOUSE_CLI || "";
const CHROME_PATH = process.env.CHROME_PATH || undefined;

fs.mkdirSync(LH_DIR, { recursive: true });

const PORT = 3104;
const ORIGIN = `http://127.0.0.1:${PORT}`;

const PRIMARY_ROUTES = [
  { slug: "en-home", route: "/en/" },
  { slug: "hi-home", route: "/hi/" },
  { slug: "en-feature", route: "/en/features/workflow-automation/" },
  { slug: "en-templates-ssr", route: "/en/templates/" },
  { slug: "hi-article", route: "/hi/resources/project-management/" },
  { slug: "en-contact", route: "/en/contact/" },
];

const ALL_INDEXABLE_ROUTES = [
  "/",
  "/en/",
  "/hi/",
  "/en/features/",
  "/hi/features/",
  "/en/features/workflow-automation/",
  "/hi/features/workflow-automation/",
  "/en/features/approval-gates/",
  "/hi/features/approval-gates/",
  "/en/features/sla-tracking/",
  "/hi/features/sla-tracking/",
  "/en/features/audit-trails/",
  "/hi/features/audit-trails/",
  "/en/pricing/",
  "/hi/pricing/",
  "/en/templates/",
  "/hi/templates/",
  "/en/resources/",
  "/hi/resources/",
  "/en/resources/project-management/",
  "/hi/resources/project-management/",
  "/en/resources/task-vs-workflow/",
  "/hi/resources/task-vs-workflow/",
  "/en/resources/recurring-work/",
  "/hi/resources/recurring-work/",
  "/en/resources/audit-changelog/",
  "/en/about/",
  "/hi/about/",
  "/en/contact/",
  "/hi/contact/",
  "/en/privacy/",
  "/hi/privacy/",
  "/en/terms/",
  "/hi/terms/",
];

function cleanEnv(extra = {}) {
  const env = { ...process.env, ...extra };
  delete env.http_proxy;
  delete env.https_proxy;
  delete env.HTTP_PROXY;
  delete env.HTTPS_PROXY;
  return env;
}

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

async function startServer() {
  const child = spawn(process.execPath, [NEXT_BIN, "start", "-H", "127.0.0.1", "-p", String(PORT)], {
    cwd: APP_DIR,
    env: cleanEnv({ DEMO_MODE: "indexability-audit", NEXT_PUBLIC_SITE_URL: ORIGIN }),
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`${ORIGIN}/api/health`);
      if (r.ok) return child;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  child.kill();
  throw new Error("Server failed to boot for Lighthouse suite.");
}

async function stopServer(child) {
  if (!child) return;
  child.kill("SIGTERM");
  await new Promise((r) => setTimeout(r, 800));
  if (!child.killed) {
    try { process.kill(child.pid, "SIGKILL"); } catch {}
  }
}

const REUSE_AFTER_BUILD = process.argv.includes("--reuse-after-build");
const BUILD_ID_MTIME = fs.existsSync(path.join(APP_DIR, ".next", "BUILD_ID"))
  ? fs.statSync(path.join(APP_DIR, ".next", "BUILD_ID")).mtimeMs
  : 0;

function parseLhrFile(outPath) {
  const lhr = JSON.parse(fs.readFileSync(outPath, "utf8"));
  const pct = (id) => (typeof lhr.categories?.[id]?.score === "number" ? Math.round(lhr.categories[id].score * 100) : null);
  return {
    perf: pct("performance"),
    a11y: pct("accessibility"),
    bp: pct("best-practices"),
    seo: pct("seo"),
    lcpMs: Math.round(lhr.audits?.["largest-contentful-paint"]?.numericValue ?? 0),
    tbtMs: Math.round(lhr.audits?.["total-blocking-time"]?.numericValue ?? 0),
    cls: Number((lhr.audits?.["cumulative-layout-shift"]?.numericValue ?? 0).toFixed(4)),
    fcpMs: Math.round(lhr.audits?.["first-contentful-paint"]?.numericValue ?? 0),
    ttfbMs: Math.round(lhr.audits?.["server-response-time"]?.numericValue ?? 0),
    bytes: Math.round(lhr.audits?.["total-byte-weight"]?.numericValue ?? 0),
  };
}

async function runSingleLighthouse(routePath, outPath, { preset = "mobile", seoOnly = false } = {}) {
  if (REUSE_AFTER_BUILD && fs.existsSync(outPath) && fs.statSync(outPath).mtimeMs > BUILD_ID_MTIME) {
    try {
      return parseLhrFile(outPath);
    } catch {}
  }
  const args = [
    LH_CLI,
    `${ORIGIN}${routePath}`,
    "--output=json",
    `--output-path=${outPath}`,
    seoOnly
      ? "--only-categories=seo"
      : "--only-categories=performance,accessibility,best-practices,seo",
    "--quiet",
    "--chrome-flags=--headless=new",
    "--chrome-flags=--no-proxy-server",
    "--chrome-flags=--host-resolver-rules='MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'",
    ...(preset === "desktop" ? ["--preset=desktop"] : []),
  ];
  await execFileAsync(process.execPath, args, {
    env: cleanEnv({ CHROME_PATH }),
    timeout: 120000,
    maxBuffer: 12 * 1024 * 1024,
    windowsHide: true,
  });
  return parseLhrFile(outPath);
}

async function main() {
  const server = await startServer();
  try {
    // Warmup SSR + SSG caches
    await fetch(`${ORIGIN}/en/`);
    await fetch(`${ORIGIN}/en/templates/`);

    const primaryResults = {};
    for (const item of PRIMARY_ROUTES) {
      primaryResults[item.slug] = { route: item.route, mobile: null, desktop: null };
      for (const preset of ["mobile", "desktop"]) {
        const runs = [];
        for (let i = 1; i <= 3; i++) {
          const outFile = path.join(LH_DIR, `${item.slug}-${preset}-run${i}.lhr.json`);
          console.error(`LH full: ${item.slug} [${preset}] run ${i}/3...`);
          runs.push(await runSingleLighthouse(item.route, outFile, { preset, seoOnly: false }));
        }
        primaryResults[item.slug][preset] = {
          runs,
          median: {
            perf: median(runs.map((r) => r.perf)),
            a11y: median(runs.map((r) => r.a11y)),
            bp: median(runs.map((r) => r.bp)),
            seo: median(runs.map((r) => r.seo)),
            lcpMs: median(runs.map((r) => r.lcpMs)),
            tbtMs: median(runs.map((r) => r.tbtMs)),
            cls: median(runs.map((r) => r.cls)),
            fcpMs: median(runs.map((r) => r.fcpMs)),
            ttfbMs: median(runs.map((r) => r.ttfbMs)),
            bytes: median(runs.map((r) => r.bytes)),
          },
        };
      }
    }

    // Complete SEO verification across all 34 indexable routes (reusing mobile run1 SEO for 6 primary + dedicated SEO-only for remaining 28)
    console.error("Running SEO-only sweep for remaining 28 indexable routes...");
    const allSeoScores = [];
    const primarySet = new Set(PRIMARY_ROUTES.map((p) => p.route));
    for (const r of ALL_INDEXABLE_ROUTES) {
      if (primarySet.has(r)) {
        const pr = PRIMARY_ROUTES.find((x) => x.route === r);
        allSeoScores.push({ route: r, seo: primaryResults[pr.slug].mobile.median.seo, source: "3x-full-mobile-median" });
      } else {
        const safeName = r === "/" ? "root-portal" : r.replace(/^\/|\/$/g, "").replace(/\//g, "_");
        const outFile = path.join(LH_DIR, `seo-only-${safeName}.lhr.json`);
        const res = await runSingleLighthouse(r, outFile, { preset: "mobile", seoOnly: true });
        allSeoScores.push({ route: r, seo: res.seo, source: "seo-only" });
      }
    }

    // Check strict thresholds
    for (const s of allSeoScores) {
      assert.equal(s.seo, 100, `Expected SEO 100 on ${s.route}, got ${s.seo}`);
    }
    for (const [slug, data] of Object.entries(primaryResults)) {
      assert(data.mobile.median.perf >= 90, `Mobile Perf < 90 on ${slug}: ${data.mobile.median.perf}`);
      assert(data.desktop.median.perf >= 95, `Desktop Perf < 95 on ${slug}: ${data.desktop.median.perf}`);
      assert(data.mobile.median.lcpMs <= 2500, `Mobile LCP > 2500ms on ${slug}: ${data.mobile.median.lcpMs}`);
      assert(data.mobile.median.tbtMs < 200, `Mobile TBT >= 200ms on ${slug}: ${data.mobile.median.tbtMs}`);
    }

    const summary = {
      capturedAt: new Date().toISOString(),
      origin: ORIGIN,
      totalIndexableSeo100: allSeoScores.length,
      primaryResults,
      allSeoScores,
    };
    fs.writeFileSync(path.join(LH_DIR, "lighthouse-summary.json"), JSON.stringify(summary, null, 2));
    console.log(
      JSON.stringify(
        {
          totalIndexableSeo100: allSeoScores.length,
          medians: Object.fromEntries(
            Object.entries(primaryResults).map(([k, v]) => [
              k,
              { mobile: v.mobile.median, desktop: v.desktop.median },
            ])
          ),
        },
        null,
        2
      )
    );
  } finally {
    await stopServer(server);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
