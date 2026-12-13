import assert from "node:assert/strict";
import { execFile, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PKG || "playwright");

const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NEXT_BIN = path.join(APP_DIR, "node_modules", "next", "dist", "bin", "next");
const CATALOG_PATH = path.join(APP_DIR, "src", "data", "workspaceCatalog.json");

const EV_POST = path.join(APP_DIR, "evidence");
const SHOTS = path.join(APP_DIR, "evidence", "screenshots");
const RANKX_DIR = process.env.RANKX_DIR || "";
const AXE_PATH = process.env.AXE_PATH || "";
const CHROME_PATH = process.env.CHROME_PATH || undefined;

fs.mkdirSync(path.join(EV_POST, "rankx"), { recursive: true });
fs.mkdirSync(SHOTS, { recursive: true });

const PORT = 3104;
const ORIGIN = `http://127.0.0.1:${PORT}`;

const INDEXABLE_ROUTES = [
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

function cleanChildEnv(extra = {}) {
  const env = { ...process.env, ...extra };
  delete env.http_proxy;
  delete env.https_proxy;
  delete env.HTTP_PROXY;
  delete env.HTTPS_PROXY;
  return env;
}

async function startNextServer(demoMode) {
  const env = cleanChildEnv({
    NEXT_PUBLIC_SITE_URL: ORIGIN,
  });
  if (demoMode === undefined) {
    delete env.DEMO_MODE;
  } else {
    env.DEMO_MODE = demoMode;
  }
  const child = spawn(process.execPath, [NEXT_BIN, "start", "-H", "127.0.0.1", "-p", String(PORT)], {
    cwd: APP_DIR,
    env,
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });

  let stderr = "";
  child.stderr.on("data", (d) => { stderr += d.toString(); });

  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`${ORIGIN}/api/health`);
      if (r.ok) return child;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  child.kill();
  throw new Error(`Next server failed to start in mode=${demoMode}: ${stderr}`);
}

async function stopServer(child) {
  if (!child) return;
  child.kill("SIGTERM");
  await new Promise((r) => setTimeout(r, 800));
  if (!child.killed) {
    try { process.kill(child.pid, "SIGKILL"); } catch {}
  }
}

async function runRankx(script, args) {
  try {
    const { stdout } = await execFileAsync(process.execPath, [path.join(RANKX_DIR, script), ...args, "--json"], {
      env: cleanChildEnv(),
      timeout: 60000,
      maxBuffer: 12 * 1024 * 1024,
      windowsHide: true,
    });
    return { exitCode: 0, ...JSON.parse(stdout) };
  } catch (err) {
    let parsed = {};
    try { parsed = JSON.parse(err.stdout || "{}"); } catch {}
    return { exitCode: err.code ?? 1, ...parsed };
  }
}

function parseMetaTags(html) {
  const lang = html.match(/<html[^>]*lang="([^"]+)"/i)?.[1] || null;
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1] || null;
  const desc = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1]
    || html.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/i)?.[1] || null;
  const canonicalTag = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((m) => m[0])
    .find((t) => /rel=["']canonical["']/i.test(t));
  const canonical = canonicalTag?.match(/href=["']([^"']+)["']/i)?.[1] || null;
  const robotsTag = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((m) => m[0])
    .find((t) => /name=["']robots["']/i.test(t));
  const robotsMeta = robotsTag?.match(/content=["']([^"']+)["']/i)?.[1] || null;
  const hreflangs = [];
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    if (/rel=["']alternate["']/i.test(tag) && /hreflang=/i.test(tag)) {
      const hl = tag.match(/hreflang=["']([^"']+)["']/i)?.[1];
      const hf = tag.match(/href=["']([^"']+)["']/i)?.[1];
      if (hl && hf) hreflangs.push({ lang: hl, href: hf });
    }
  }
  const jsonLdBlocks = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    jsonLdBlocks.push(JSON.parse(m[1]));
  }
  return { lang, title, desc, canonical, robotsMeta, hreflangs, jsonLdBlocks };
}

async function main() {
  console.error("=== STAGE 1: DEFAULT UNSET DEMO_MODE (FAIL-CLOSED PROTECTED) VERIFICATION ===");
  let listenerCheck = null;
  const protServer = await startNextServer(undefined);
  try {
    const { stdout: psNet } = await execFileAsync(
      "powershell.exe",
      ["-NoProfile", "-Command", `Get-NetTCPConnection -LocalPort ${PORT} -State Listen | Select-Object LocalAddress,LocalPort,OwningProcess | ConvertTo-Json -Compress`],
      { windowsHide: true }
    );
    listenerCheck = JSON.parse(psNet.trim());
    const rows = Array.isArray(listenerCheck) ? listenerCheck : [listenerCheck];
    assert(rows.every((r) => r.LocalAddress === "127.0.0.1"), `Non-loopback listener detected: ${psNet}`);

    const health = await (await fetch(`${ORIGIN}/api/health`)).json();
    assert.equal(health.demoMode, "protected");

    for (const p of ["/", "/en/", "/hi/", "/en/templates/"]) {
      const resp = await fetch(`${ORIGIN}${p}`);
      assert.equal(resp.status, 200);
      assert.equal(resp.headers.get("x-robots-tag"), "noindex, nofollow", `Missing noindex header on ${p} in protected mode`);
    }
    const protRobots = await (await fetch(`${ORIGIN}/robots.txt`)).text();
    assert(/Disallow:\s*\//i.test(protRobots), "Protected robots.txt must disallow /");
    console.error("  Protected mode verified cleanly (127.0.0.1 strictly isolated, X-Robots-Tag noindex present).");
  } finally {
    await stopServer(protServer);
  }

  console.error("=== STAGE 2: INDEXABILITY-AUDIT FULL VERIFICATION ===");
  const server = await startNextServer("indexability-audit");
  const originalCatalogRaw = fs.readFileSync(CATALOG_PATH, "utf8");
  try {
    // 2A. Live Request-Time SSR Verification without Rebuild
    console.error("  [2A] Testing live request-time SSR (/en/templates/ & /hi/templates/)...");
    const beforeEnHtml = await (await fetch(`${ORIGIN}/en/templates/`)).text();
    const beforeHiHtml = await (await fetch(`${ORIGIN}/hi/templates/`)).text();
    assert(beforeEnHtml.includes("2026.12.1"), "Initial catalog version missing in EN SSR");
    assert(beforeHiHtml.includes("B2B क्लाइंट ऑनबोर्डिंग गेट"), "Initial Hindi SSR template missing");

    const catalogObj = JSON.parse(originalCatalogRaw);
    const mutatedObj = {
      ...catalogObj,
      catalogVersion: "2026.12.99-ssr-probe",
      updatedAt: "2026-12-12T10:45:00Z",
      templates: [
        ...catalogObj.templates,
        {
          id: "tpl-live-ssr-probe",
          category: "engineering",
          slaHours: 2,
          steps: 3,
          status: "active",
          updatedAt: "2026-12-12",
          en: {
            name: "Live SSR Verification Probe Gate",
            categoryLabel: "Engineering",
            summary: "Added dynamically to disk after next build to verify force-dynamic SSR without rebuilding.",
            ownerRole: "QA Probe",
          },
          hi: {
            name: "लाइव SSR सत्यापन जांच गेट",
            categoryLabel: "इंजीनियरिंग",
            summary: "बिना रीबिल्ड किए force-dynamic SSR जांचने के लिए डिस्क पर जोड़ा गया।",
            ownerRole: "QA परीक्षक",
          },
        },
      ],
    };
    fs.writeFileSync(CATALOG_PATH, JSON.stringify(mutatedObj, null, 2));
    await new Promise((r) => setTimeout(r, 150));

    const afterEnResp = await fetch(`${ORIGIN}/en/templates/`);
    const afterEnHtml = await afterEnResp.text();
    const afterHiHtml = await (await fetch(`${ORIGIN}/hi/templates/`)).text();
    const afterSitemapXml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
    assert.equal(afterEnResp.status, 200);
    assert(afterEnHtml.includes("2026.12.99-ssr-probe"), "SSR failed to read mutated catalogVersion without rebuild");
    assert(afterEnHtml.includes("Live SSR Verification Probe Gate"), "SSR EN missing mutated template row");
    assert(afterHiHtml.includes("लाइव SSR सत्यापन जांच गेट"), "SSR HI missing mutated template row");
    assert(afterSitemapXml.includes("2026-12-12"), "Sitemap did not reflect live catalog date");

    // Check SSR hydration cleanliness in Playwright while mutated!
    const ssrBrowser = await chromium.launch({ executablePath: CHROME_PATH, headless: true, args: ["--no-proxy-server"] });
    const ssrHydrationErrors = [];
    try {
      const ctx = await ssrBrowser.newContext();
      const page = await ctx.newPage();
      page.on("pageerror", (e) => ssrHydrationErrors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error") ssrHydrationErrors.push(m.text()); });
      await page.goto(`${ORIGIN}/en/templates/`, { waitUntil: "load" });
      await page.getByTestId("ssr-template-count").waitFor({ state: "visible" });
      const countText = await page.getByTestId("ssr-template-count").textContent();
      assert.equal(countText?.trim(), "7");
      await ctx.close();
    } finally {
      await ssrBrowser.close();
    }
    assert.equal(ssrHydrationErrors.length, 0, `Hydration/console errors on SSR mutation: ${ssrHydrationErrors.join("; ")}`);

    // Restore original JSON catalog & confirm immediate rollback in SSR HTML
    fs.writeFileSync(CATALOG_PATH, originalCatalogRaw);
    const restoredEnHtml = await (await fetch(`${ORIGIN}/en/templates/`)).text();
    assert(!restoredEnHtml.includes("tpl-live-ssr-probe") && restoredEnHtml.includes("2026.12.1"));
    const ssrProof = {
      status: "PASS",
      beforeItems: 6,
      mutatedItems: 7,
      restoredItems: 6,
      hydrationErrorsDuringMutation: 0,
      verifiedWithoutRebuild: true,
    };

    // 2B. Complete 34-Route HTTP, Canonical, Hreflang, JSON-LD, Redirect & 404 Matrix
    console.error("  [2B] Auditing all 34 indexable routes + redirects + 404s...");
    const routeMatrix = [];
    for (const p of INDEXABLE_ROUTES) {
      const resp = await fetch(`${ORIGIN}${p}`, { redirect: "manual", headers: { "Accept-Language": "hi-IN,hi;q=0.9" } });
      assert.equal(resp.status, 200, `Expected 200 on ${p} (got ${resp.status})`);
      assert.equal(resp.headers.get("x-robots-tag"), null, `Unexpected X-Robots-Tag header on ${p} in audit mode`);
      const html = await resp.text();
      const meta = parseMetaTags(html);
      const expectedLang = p.startsWith("/hi/") ? "hi" : "en";
      assert.equal(meta.lang, expectedLang, `Expected lang=${expectedLang} on ${p}, got ${meta.lang}`);
      assert.equal(meta.canonical, `${ORIGIN}${p}`, `Canonical mismatch on ${p}: ${meta.canonical}`);
      assert(!meta.canonical.includes("\\"), `Backslash in canonical on ${p}`);
      assert(meta.desc && meta.desc.length >= 40, `Missing/short description on ${p}`);
      assert(meta.jsonLdBlocks.length >= 1, `Missing JSON-LD on ${p}`);
      if (p === "/en/resources/audit-changelog/") {
        assert(!meta.hreflangs.some((h) => h.lang === "hi"), "Untranslated audit-changelog must omit hreflang=hi");
      } else {
        assert(meta.hreflangs.some((h) => h.lang === "en") && meta.hreflangs.some((h) => h.lang === "hi"), `Missing reciprocal hreflang on ${p}`);
      }
      routeMatrix.push({ path: p, status: resp.status, lang: meta.lang, canonical: meta.canonical, hreflangs: meta.hreflangs.length, jsonLdBlocks: meta.jsonLdBlocks.length });
    }

    // Filtered canonical strips query string
    const filteredHtml = await (await fetch(`${ORIGIN}/en/templates/?category=governance&utm_source=demo`)).text();
    assert.equal(parseMetaTags(filteredHtml).canonical, `${ORIGIN}/en/templates/`);

    // 404 boundary tests
    const notFoundChecks = [];
    for (const p of ["/hi/resources/audit-changelog/", "/fr/", "/de/", "/en/does-not-exist/", "/random-404-probe/"]) {
      const resp = await fetch(`${ORIGIN}${p}`, { redirect: "manual" });
      const html = await resp.text();
      const meta = parseMetaTags(html);
      assert.equal(resp.status, 404, `Expected genuine HTTP 404 on ${p}, got ${resp.status}`);
      assert(meta.robotsMeta?.includes("noindex"), `404 page ${p} missing noindex`);
      notFoundChecks.push({ path: p, status: resp.status, robotsMeta: meta.robotsMeta });
    }

    // Single-hop 301 legacy redirects
    const redirectChecks = [];
    for (const [src, dst] of [
      ["/blog/", "/en/resources/"],
      ["/blog", "/en/resources/"],
      ["/blog/runway-in-plain-english/", "/en/resources/recurring-work/"],
      ["/blog/why-spreadsheet-forecasts-break/", "/en/resources/task-vs-workflow/"],
      ["/pricing-old/", "/en/pricing/"],
      ["/pricing-old", "/en/pricing/"],
    ]) {
      const resp = await fetch(`${ORIGIN}${src}`, { redirect: "manual" });
      const loc = resp.headers.get("location");
      assert.equal(resp.status, 301, `Expected HTTP 301 on ${src}, got ${resp.status}`);
      const normLoc = loc?.startsWith("http") ? new URL(loc).pathname : loc;
      assert.equal(normLoc, dst, `Expected single-hop location ${dst} for ${src}, got ${loc}`);
      redirectChecks.push({ source: src, status: resp.status, location: normLoc });
    }

    // Check API headers & og.png
    const ogResp = await fetch(`${ORIGIN}/og.png`);
    assert.equal(ogResp.status, 200);
    assert(ogResp.headers.get("content-type")?.includes("image/png"));
    const apiHealthResp = await fetch(`${ORIGIN}/api/health`);
    assert.equal(apiHealthResp.headers.get("x-robots-tag"), "noindex, nofollow");

    // 2C. Full RankX Audit across all 34 URLs + Sitemap + Crawlers + Crawl + GSC Fixture
    console.error("  [2C] Running RankX across all 34 routes, sitemap, crawlers & site crawl...");
    const rankxPages = [];
    let rankxErrorCount = 0;
    for (const p of INDEXABLE_ROUTES) {
      const out = await runRankx("audit-page.mjs", [`${ORIGIN}${p}`]);
      const errs = (out.findings || []).filter((f) => f.level === "error");
      if (errs.length > 0) rankxErrorCount += errs.length;
      rankxPages.push({ path: p, status: out.status, words: out.facts?.words, textChars: out.facts?.textChars, jsonLdBlocks: out.facts?.jsonLdBlocks, errors: errs });
    }
    assert.equal(rankxErrorCount, 0, `RankX audit-page reported errors: ${JSON.stringify(rankxPages.filter((p) => p.errors.length))}`);

    const rawSitemap = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
    assert(!rawSitemap.includes("\\"), "Sitemap XML contains Windows backslash!");
    const rankxSitemap = await runRankx("check-sitemap.mjs", [`${ORIGIN}/sitemap.xml`]);
    assert.equal(rankxSitemap.urls, 34, `Expected 34 sitemap URLs, got ${rankxSitemap.urls}`);
    assert.equal(rankxSitemap.clean, 34, "Not all sitemap URLs were clean");
    assert(!(rankxSitemap.findings || []).some((f) => f.level === "error" || f.rule === "lastmod-restamp"), `Sitemap findings issue: ${JSON.stringify(rankxSitemap.findings)}`);

    const rankxCrawlers = await runRankx("check-crawlers.mjs", [ORIGIN, "--live"]);
    const rankxCrawl = await runRankx("crawl-site.mjs", [ORIGIN, "--max", "60"]);
    assert.equal(rankxCrawl.counts?.errors, 0, "Crawl errors > 0");
    assert.equal(rankxCrawl.depth?.unreachedFromStart, 0, `Unreached orphan pages found in crawl: ${JSON.stringify(rankxCrawl.depth)}`);

    // Synthetic GSC fixture validation (explicitly labeled synthetic!)
    const gscCsv = path.join(EV_POST, "synthetic-gsc-fixture.csv");
    fs.writeFileSync(
      gscCsv,
      [
        "Top pages,Clicks,Impressions,CTR,Position",
        "http://127.0.0.1:3104/en/,42,1200,3.50%,8.4",
        "http://127.0.0.1:3104/hi/,28,890,3.15%,9.1",
        "http://127.0.0.1:3104/en/templates/,35,760,4.61%,6.8",
        "http://127.0.0.1:3104/hi/templates/,19,510,3.73%,7.9",
        "http://127.0.0.1:3104/en/resources/project-management/,64,2100,3.05%,11.2",
        "http://127.0.0.1:3104/hi/resources/project-management/,31,940,3.30%,10.5",
      ].join("\n")
    );
    const rankxGsc = await runRankx("analyze-gsc.mjs", [gscCsv]);

    fs.writeFileSync(path.join(EV_POST, "rankx", "rankx-complete-results.json"), JSON.stringify({ rankxPages, rankxSitemap, rankxCrawlers, rankxCrawl, rankxGsc }, null, 2));

    // 2D. Playwright UI, Responsive EN+HI, JS-off, Consent, PII Scrub, Enquiry E2E, axe-core & Screenshots
    console.error("  [2D] Running Playwright responsive, E2E, consent, axe-core & screenshots...");
    const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true, args: ["--no-proxy-server"] });
    const axeSource = fs.readFileSync(AXE_PATH, "utf8");
    const responsiveResults = [];
    const axeResults = [];
    const interactiveResults = {};

    try {
      // Responsive overflow check EN + HI across 320..1920
      const viewports = [
        { name: "mobile-320", width: 320, height: 568 },
        { name: "mobile-360", width: 360, height: 800 },
        { name: "mobile-390", width: 390, height: 844 },
        { name: "tablet-768", width: 768, height: 1024 },
        { name: "desktop-1024", width: 1024, height: 768 },
        { name: "laptop-1366", width: 1366, height: 768 },
        { name: "desktop-1920", width: 1920, height: 1080 },
      ];
      const layoutRoutes = ["/", "/en/", "/hi/", "/en/templates/", "/hi/templates/", "/hi/resources/project-management/", "/en/contact/"];
      for (const vp of viewports) {
        const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        const page = await ctx.newPage();
        for (const r of layoutRoutes) {
          const errs = [];
          page.removeAllListeners("pageerror");
          page.on("pageerror", (e) => errs.push(e.message));
          await page.goto(`${ORIGIN}${r}`, { waitUntil: "load" });
          const metrics = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
            brokenImgs: [...document.querySelectorAll("img")].filter((img) => !img.complete || img.naturalWidth === 0).length,
          }));
          assert.equal(metrics.overflow, false, `Horizontal overflow on ${r} at ${vp.name} (${metrics.scrollWidth} > ${metrics.clientWidth})`);
          assert.equal(metrics.brokenImgs, 0, `Broken images on ${r} at ${vp.name}`);
          assert.equal(errs.length, 0, `Page errors on ${r}: ${errs.join("; ")}`);
          responsiveResults.push({ route: r, viewport: vp.name, ...metrics });
        }
        await ctx.close();
      }

      // Screenshots + axe-core WCAG 2.1 AA across desktop (1366x768) & mobile (390x844)
      const shotTargets = [
        { route: "/", file: "final-portal-desktop.png", vp: { width: 1366, height: 768 }, axe: true },
        { route: "/en/", file: "final-en-home-desktop.png", vp: { width: 1366, height: 768 }, axe: true },
        { route: "/en/", file: "final-en-home-mobile.png", vp: { width: 390, height: 844 }, axe: true },
        { route: "/hi/", file: "final-hi-home-desktop.png", vp: { width: 1366, height: 768 }, axe: true },
        { route: "/hi/", file: "final-hi-home-mobile.png", vp: { width: 390, height: 844 }, axe: true },
        { route: "/en/templates/", file: "final-en-ssr-templates-desktop.png", vp: { width: 1366, height: 768 }, axe: true },
        { route: "/hi/templates/", file: "final-hi-ssr-templates-desktop.png", vp: { width: 1366, height: 768 }, axe: true },
        { route: "/hi/resources/project-management/", file: "final-hi-article-desktop.png", vp: { width: 1366, height: 768 }, axe: true },
        { route: "/en/features/workflow-automation/", file: null, vp: { width: 1366, height: 768 }, axe: true },
        { route: "/hi/pricing/", file: null, vp: { width: 1366, height: 768 }, axe: true },
        { route: "/en/contact/", file: "final-en-contact-desktop.png", vp: { width: 1366, height: 768 }, axe: true },
        { route: "/hi/privacy/", file: null, vp: { width: 1366, height: 768 }, axe: true },
      ];
      for (const t of shotTargets) {
        const ctx = await browser.newContext({ viewport: t.vp });
        const page = await ctx.newPage();
        await page.goto(`${ORIGIN}${t.route}`, { waitUntil: "load" });
        await page.waitForTimeout(200);
        await page.addScriptTag({ content: axeSource });
        const axe = await page.evaluate(async () => {
          const res = await window.axe.run();
          return {
            violations: res.violations.map((v) => ({ id: v.id, impact: v.impact, count: v.nodes.length, help: v.help })),
            passes: res.passes.length,
          };
        });
        assert.equal(axe.violations.length, 0, `axe-core violations on ${t.route}: ${JSON.stringify(axe.violations)}`);
        axeResults.push({ route: t.route, viewport: `${t.vp.width}x${t.vp.height}`, ...axe });
        if (t.file) {
          await page.screenshot({ path: path.join(SHOTS, t.file), fullPage: true });
        }
        await ctx.close();
      }

      // Mobile drawer keyboard & body scroll lock + scroll restoration test
      {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        const page = await ctx.newPage();
        await page.goto(`${ORIGIN}/en/`, { waitUntil: "load" });
        await page.getByTestId("mobile-menu-toggle").waitFor({ state: "visible" });
        await page.getByTestId("mobile-menu-toggle").click();
        await page.getByTestId("mobile-nav-drawer").waitFor({ state: "visible" });
        const locked = await page.evaluate(() => document.body.style.overflow);
        assert.equal(locked, "hidden", "Body scroll must lock when mobile menu opens");
        await page.keyboard.press("Escape");
        await page.getByTestId("mobile-nav-drawer").waitFor({ state: "hidden" });
        const restored = await page.evaluate(() => document.body.style.overflow);
        assert.equal(restored, "", "Body scroll must restore when Escape closes drawer");
        interactiveResults.mobileDrawer = "PASS";
        await ctx.close();
      }

      // Language Switcher + English-only fallback navigation test
      {
        const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
        const page = await ctx.newPage();
        await page.goto(`${ORIGIN}/en/pricing/`, { waitUntil: "load" });
        await page.getByTestId("lang-switch-hi").click();
        await page.waitForURL("**/hi/pricing/");
        await page.goto(`${ORIGIN}/en/resources/audit-changelog/`, { waitUntil: "load" });
        await page.getByTestId("lang-switch-hi-fallback").click();
        await page.waitForURL("**/hi/resources/");
        interactiveResults.languageSwitcher = "PASS";
        await ctx.close();
      }

      // Pricing billing toggle test (HI)
      {
        const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
        const page = await ctx.newPage();
        await page.goto(`${ORIGIN}/hi/pricing/`, { waitUntil: "load" });
        await page.getByRole("button", { name: /मासिक दृश्य/ }).click();
        const hasMonthly = await page.getByText("$49").isVisible();
        assert(hasMonthly, "Monthly billing price toggle failed in HI");
        interactiveResults.pricingToggleHi = "PASS";
        await ctx.close();
      }

      // Consent Gate + PII Query Scrubber + Withdrawal E2E
      {
        await fetch(`${ORIGIN}/api/analytics-demo`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reset" }),
        });
        const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
        const page = await ctx.newPage();
        await page.goto(`${ORIGIN}/en/?email=pii.visitor@example.org&token=secret_tok_99&utm_source=demo_e2e`, { waitUntil: "load" });

        // Wait a beat for effect to scrub & check pre-consent zero tracking
        await page.getByTestId("consent-banner").waitFor({ state: "visible" });
        const scrubbedSearch = await page.evaluate(() => window.location.search);
        assert(!scrubbedSearch.includes("email=") && !scrubbedSearch.includes("token="), `PII params not scrubbed: ${scrubbedSearch}`);
        assert(scrubbedSearch.includes("utm_source=demo_e2e"), `Non-PII utm_source lost: ${scrubbedSearch}`);
        const preConsentSnap = await (await fetch(`${ORIGIN}/api/analytics-demo`)).json();
        assert.equal(preConsentSnap.snapshot.pageViewCount, 0, "Analytics fired before consent!");
        const preCookies = await ctx.cookies();
        assert(!preCookies.some((c) => c.name === "fp_demo_analytics"), "Analytics cookie created before consent!");

        // Accept consent
        await page.getByTestId("consent-accept").click();
        await page.waitForTimeout(300);
        const postAcceptSnap = await (await fetch(`${ORIGIN}/api/analytics-demo`)).json();
        assert.equal(postAcceptSnap.snapshot.pageViewCount, 1, "Expected 1 page_view after consent grant");
        const postCookies = await ctx.cookies();
        assert(postCookies.some((c) => c.name === "fp_demo_analytics" && c.value === "1"));

        // Withdraw consent on /en/privacy/
        await page.goto(`${ORIGIN}/en/privacy/`, { waitUntil: "load" });
        await page.getByTestId("privacy-withdraw-btn").waitFor({ state: "visible" });
        await page.getByTestId("privacy-withdraw-btn").click();
        await page.waitForTimeout(200);
        const withdrawnCookies = await ctx.cookies();
        assert(!withdrawnCookies.some((c) => c.name === "fp_demo_analytics"), "Cookie not removed on withdrawal");
        const countAfterWithdraw = (await (await fetch(`${ORIGIN}/api/analytics-demo`)).json()).snapshot.pageViewCount;
        await page.goto(`${ORIGIN}/en/about/`, { waitUntil: "load" });
        await page.waitForTimeout(250);
        const countAfterNav = (await (await fetch(`${ORIGIN}/api/analytics-demo`)).json()).snapshot.pageViewCount;
        assert.equal(countAfterNav, countAfterWithdraw, "Analytics continued firing after consent withdrawal!");

        interactiveResults.consentAndPiiScrubber = {
          scrubbedSearch,
          preConsentPageViews: 0,
          postConsentPageViews: postAcceptSnap.snapshot.pageViewCount,
          withdrawalStoppedTelemetry: true,
        };
        await ctx.close();
      }

      // Enquiry Form Validation + Simulated 502 Failure + Double-Click Idempotency + Consent-Gated Lead Event
      {
        await fetch(`${ORIGIN}/api/analytics-demo`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reset" }),
        });
        const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
        const page = await ctx.newPage();
        let enquiryRequests = 0;
        let inject502 = true;
        await page.route("**/api/demo-enquiry", async (route) => {
          enquiryRequests += 1;
          if (inject502) {
            await route.continue({
              headers: { ...route.request().headers(), "x-demo-simulate-error": "502" },
            });
          } else {
            await route.continue();
          }
        });

        await page.goto(`${ORIGIN}/hi/contact/`, { waitUntil: "load" });
        await page.getByTestId("consent-accept").waitFor({ state: "visible" });
        await page.getByTestId("consent-accept").click();

        // 1. Invalid submit stays blocked client-side (0 server POSTs)
        await page.getByTestId("enquiry-submit").click();
        await page.getByTestId("enquiry-error").waitFor({ state: "visible" });
        assert.equal(enquiryRequests, 0, "Client validation failed to stop invalid submit");

        // 2. Fill valid fields, trigger simulated 502 error -> 0 lead events, fields preserved
        await page.fill("#fp-name", "Aarav Demo Tester");
        await page.fill("#fp-email", "tester@example.org");
        await page.fill("#fp-message", "Testing simulated failure recovery and consent lead tracking.");
        await page.check("#fp-consent");
        await page.getByTestId("enquiry-submit").click();
        await page.getByTestId("enquiry-error").waitFor({ state: "visible" });
        assert.equal(enquiryRequests, 1);
        const snapAfter502 = await (await fetch(`${ORIGIN}/api/analytics-demo`)).json();
        assert.equal(snapAfter502.snapshot.generateLeadCount, 0, "Lead event fired on simulated 502 failure!");

        // 3. Disable 502 fault & rapid double-click -> only 1 additional POST & 1 generate_lead event!
        inject502 = false;
        await page.evaluate(() => {
          const btn = document.querySelector('[data-testid="enquiry-submit"]');
          btn.click();
          btn.click();
        });
        await page.getByTestId("enquiry-success").waitFor({ state: "visible" });
        await page.waitForTimeout(300);
        assert.equal(enquiryRequests, 2, `Double-click caused duplicate submission! requests=${enquiryRequests}`);
        const snapAfterSuccess = await (await fetch(`${ORIGIN}/api/analytics-demo`)).json();
        assert.equal(snapAfterSuccess.snapshot.generateLeadCount, 1, "Expected exactly 1 generate_lead telemetry event");
        const refId = await page.getByTestId("enquiry-ref").textContent();

        interactiveResults.contactEnquiryE2E = {
          invalidBlockedClientSide: true,
          simulated502ZeroLeads: true,
          doubleClickSinglePost: true,
          generateLeadCount: snapAfterSuccess.snapshot.generateLeadCount,
          referenceId: refId,
        };
        await ctx.close();
      }

      // JS-disabled SSR/SSG readability check
      {
        const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } });
        const page = await ctx.newPage();
        for (const r of ["/", "/en/", "/hi/", "/en/templates/", "/hi/templates/", "/hi/resources/project-management/"]) {
          await page.goto(`${ORIGIN}${r}`, { waitUntil: "domcontentloaded" });
          const textLen = await page.evaluate(() => document.body.innerText.trim().length);
          const h1Len = await page.evaluate(() => (document.querySelector("h1")?.textContent || "").trim().length);
          assert(textLen > 300 && h1Len > 5, `JS-disabled empty body on ${r}`);
        }
        interactiveResults.jsDisabledReadability = "PASS (6/6 routes including live SSR)";
        await ctx.close();
      }
    } finally {
      await browser.close();
    }

    const summary = {
      capturedAt: new Date().toISOString(),
      nextVersion: "16.5.1",
      listenerCheck,
      ssrProof,
      indexableRouteCount: routeMatrix.length,
      routeMatrix,
      notFoundChecks,
      redirectChecks,
      rankxErrorCount,
      sitemapCount: rankxSitemap.urls,
      crawlerCheckCount: rankxCrawlers.bots?.length ?? 0,
      crawlUnreached: rankxCrawl.depth?.unreachedFromStart,
      responsiveCount: responsiveResults.length,
      axePagesPassed: axeResults.length,
      axeViolationsTotal: axeResults.reduce((s, r) => s + r.violations.length, 0),
      interactiveResults,
    };
    fs.writeFileSync(path.join(EV_POST, "functional-verification-results.json"), JSON.stringify(summary, null, 2));
    console.log(JSON.stringify({ ok: true, indexableRouteCount: summary.indexableRouteCount, axePagesPassed: summary.axePagesPassed, ssrProof: summary.ssrProof, interactiveResults: summary.interactiveResults }, null, 2));
  } finally {
    fs.writeFileSync(CATALOG_PATH, originalCatalogRaw);
    await stopServer(server);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
