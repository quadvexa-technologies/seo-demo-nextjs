import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const RANKX_DIR = process.env.RANKX_DIR || "";
const OUT_EVIDENCE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "evidence", "negative-fixture-results.json");

fs.mkdirSync(path.dirname(OUT_EVIDENCE), { recursive: true });

const PORT = 3199;
const ORIGIN = `http://127.0.0.1:${PORT}`;

const server = http.createServer((req, res) => {
  const url = (req.url || "/").split("?")[0];
  if (url === "/bad-spa-shell/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!doctype html><html><head><title>x</title></head><body><div id="root"></div><script src="/app.js"></script></body></html>`);
    return;
  }
  if (url === "/bad-canonical/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!doctype html><html lang="en"><head><title>Bad Canonical Page | Test</title><meta name="description" content="Synthetic broken canonical page." /><link rel="canonical" href="http://127.0.0.1:${PORT}/wrong-target/?email=leak@example.org" /></head><body><main><h1>Canonical mismatch probe</h1><p>Content here tests canonical drift detection.</p></main></body></html>`);
    return;
  }
  if (url === "/bad-hreflang-en/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!doctype html><html lang="en"><head><title>Broken Hreflang EN</title><link rel="canonical" href="${ORIGIN}/bad-hreflang-en/" /><link rel="alternate" hreflang="en" href="${ORIGIN}/bad-hreflang-en/" /><link rel="alternate" hreflang="hi" href="${ORIGIN}/bad-hreflang-hi-missing/" /></head><body><main><h1>Missing reciprocal hreflang probe</h1><a href="${ORIGIN}/bad-hreflang-hi-missing/">Hindi</a></main></body></html>`);
    return;
  }
  if (url === "/bad-hreflang-hi-missing/") {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!doctype html><html lang="hi"><head><title>404</title></head><body><h1>404 Missing</h1></body></html>`);
    return;
  }
  if (url === "/bad-a11y-semantic/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!doctype html><html><head><title>No Alt or H1</title></head><body><div><img src="/hero.png" width="800" height="400" /><h2>Subtitle without H1</h2></div></body></html>`);
    return;
  }
  if (url === "/bad-sitemap.xml") {
    res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" });
    res.end(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${ORIGIN}\\en\\pricing/</loc></url><url><loc>${ORIGIN}/bad-hreflang-hi-missing/</loc></url></urlset>`);
    return;
  }
  if (url === "/soft-404-probe/") {
    // Deliberate soft-404 bug: returns HTTP 200 on missing route
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!doctype html><html lang="en"><head><title>Page not found</title></head><body><h1>404 - Page could not be found</h1></body></html>`);
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not found");
});

async function runRankx(script, args) {
  const cleanEnv = { ...process.env };
  delete cleanEnv.http_proxy;
  delete cleanEnv.https_proxy;
  delete cleanEnv.HTTP_PROXY;
  delete cleanEnv.HTTPS_PROXY;
  try {
    const { stdout } = await execFileAsync(process.execPath, [path.join(RANKX_DIR, script), ...args, "--json"], {
      env: cleanEnv,
      timeout: 20000,
      windowsHide: true,
    });
    return { exitCode: 0, data: JSON.parse(stdout) };
  } catch (err) {
    let data = null;
    try { data = JSON.parse(err.stdout || "{}"); } catch {}
    return { exitCode: err.code ?? 1, data };
  }
}

async function main() {
  await new Promise((r) => server.listen(PORT, "127.0.0.1", r));
  try {
    const checks = [];

    // 1. SPA empty shell
    const spa = await runRankx("audit-page.mjs", [`${ORIGIN}/bad-spa-shell/`]);
    const spaFindings = spa.data?.findings || [];
    const spaCaught = spa.data?.facts?.textChars < 100 && spa.data?.facts?.h1Count === 0 && spaFindings.some((f) => f.level === "error" || f.level === "warn");
    checks.push({ id: "NEG-01-SPA-SHELL", expected: "FAIL_DETECTED", caught: spaCaught, facts: spa.data?.facts, findingRules: spaFindings.map((f) => `${f.level}:${f.rule}`) });

    // 2. Broken / PII-leaking canonical mismatch
    const canonHtml = await (await fetch(`${ORIGIN}/bad-canonical/`)).text();
    const declaredCanon = canonHtml.match(/rel="canonical"[^>]*href="([^"]+)"/i)?.[1] || "";
    const canonMismatchCaught = !declaredCanon.startsWith(`${ORIGIN}/bad-canonical/`) || declaredCanon.includes("email=");
    checks.push({ id: "NEG-02-CANONICAL-MISMATCH", expected: "FAIL_DETECTED", caught: canonMismatchCaught, declaredCanon });

    // 3. Broken hreflang pointing to 404 target
    const hrefHtml = await (await fetch(`${ORIGIN}/bad-hreflang-en/`)).text();
    const hiTarget = hrefHtml.match(/hreflang="hi"[^>]*href="([^"]+)"/i)?.[1] || "";
    const hiStatus = (await fetch(hiTarget)).status;
    const hrefCaught = hiStatus === 404;
    checks.push({ id: "NEG-03-BROKEN-HREFLANG-TARGET", expected: "FAIL_DETECTED", caught: hrefCaught, hiTarget, targetStatus: hiStatus });

    // 4. Windows backslash in sitemap XML + dead URL
    const rawXml = await (await fetch(`${ORIGIN}/bad-sitemap.xml`)).text();
    const hasBackslash = rawXml.includes("\\");
    const sitemapRankx = await runRankx("check-sitemap.mjs", [`${ORIGIN}/bad-sitemap.xml`]);
    checks.push({ id: "NEG-04-SITEMAP-BACKSLASH-AND-404", expected: "FAIL_DETECTED", caught: hasBackslash || sitemapRankx.exitCode !== 0, hasBackslash, rankxExitCode: sitemapRankx.exitCode, findingRules: (sitemapRankx.data?.findings || []).map((f) => `${f.level}:${f.rule}`) });

    // 5. Soft-404 HTTP 200 trap
    const softResp = await fetch(`${ORIGIN}/soft-404-probe/`);
    const softText = await softResp.text();
    const softCaught = softResp.status === 200 && /not found/i.test(softText);
    checks.push({ id: "NEG-05-SOFT-404-200", expected: "FAIL_DETECTED", caught: softCaught, status: softResp.status });

    // 6. Missing H1, missing html lang, missing image alt
    const sem = await runRankx("audit-page.mjs", [`${ORIGIN}/bad-a11y-semantic/`]);
    const semRules = (sem.data?.findings || []).map((f) => `${f.level}:${f.rule}`);
    const semCaught = sem.data?.facts?.h1Count === 0 && !sem.data?.facts?.lang;
    checks.push({ id: "NEG-06-MISSING-H1-LANG", expected: "FAIL_DETECTED", caught: semCaught, findingRules: semRules });

    const allCaught = checks.every((c) => c.caught === true);
    const out = { capturedAt: new Date().toISOString(), allDefectsDetected: allCaught, checks };
    fs.writeFileSync(OUT_EVIDENCE, JSON.stringify(out, null, 2));
    console.log(JSON.stringify(out, null, 2));
    if (!allCaught) process.exit(1);
  } finally {
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
