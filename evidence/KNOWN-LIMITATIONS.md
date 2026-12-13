# Known Limitations & Scope Boundaries — DEMO-04 Next.js (FlowPilot Workspace)

**Project:** Quadvexa DEMO-04 Next.js Bilingual SaaS Demonstration (`60cf9acc`)  
**Evaluation Environment:** Isolated Windows localhost (`127.0.0.1:3104`)  
**Audit Date:** 2026-12-12

---

1. **Upcoming Next.js Coordinated Security Release (`2026-12-15`):**
   Pinned dependencies (`next@16.5.1`, `@next/mdx@16.5.1`, `170` total packages) show **`0` current vulnerabilities** in `post-fix/final-npm-audit.json` as of `2026-12-12`. However, Next.js has an advance coordinated security advisory release scheduled for **`2026-12-15`** specifically covering the `16.5.x` branch. Before promoting any commercial Next.js client project on or after `2026-12-15`, Quadvexa must install and re-audit the patched `16.5.x` maintenance version.
2. **Local Loopback Runtime vs. Live Cloud CDN/Edge Hosting (`Layer B.12` Unverified):**
   Running `next start -H 127.0.0.1 -p 3104` proves SSR, routing, headers, compression, and metadata accurately at the origin layer, but does not verify third-party WAF rules, multi-region edge caching (`CDN` cache key variance by `Accept-Encoding`/query string), TLS termination, or verified server-log AI crawler IPs (`check-crawlers.mjs --live` tested UA policy only without CDN logs).
3. **JSON File-Backed SSR Catalog vs. Production Database Concurrency:**
   `readLiveWorkspaceCatalog()` in `src/lib/catalog.ts` safely proves request-time App Router SSR (`force-dynamic` + `connection()`) without installing Docker, PostgreSQL, or Redis. On real high-concurrency production apps across multiple serverless instances, structured catalogs must use a persistent transactional database or shared cache rather than local filesystem JSON.
4. **Offline System & Devanagari Font Trade-Off:**
   Because sandboxed Windows builds cannot reliably reach `fonts.googleapis.com` (`3` remote `next/font/google` fetch failures observed on untouched commit `e32146f`), FlowPilot uses zero-latency local system stacks (`Segoe UI` + Windows `Nirmala UI` Devanagari support). Real client deployments targeting Linux/macOS/Android uniformly should self-host crisp `.woff2` Latin + Devanagari fonts inside `public/fonts/` via `next/font/local`.
5. **External Search & AI Visibility Metrics Unproven (`Layer D`):**
   No Search Console property, Bing Webmaster verification, CrUX 28-day field Core Web Vitals, real organic traffic, or third-party AI citations exist on isolated `127.0.0.1`. Running `analyze-gsc.mjs` used an explicitly labeled synthetic CSV fixture (`post-fix/synthetic-gsc-fixture.csv`) solely to verify script compatibility.
6. **Automated vs. Manual Screen-Reader Accessibility Coverage:**
   `axe-core` `4.14.0` passed with **`0` violations across `12/12` EN & HI views** (`320–1920px`), alongside Escape-key drawer focus restoration and semantic landmark verification. Full end-to-end manual assistive-technology testing with NVDA/VoiceOver on mobile touchscreens was not executed in headless Chromium.
7. **Simulated Contact & Analytics Backends:**
   `POST /api/demo-enquiry` and `POST /api/analytics-demo` store anonymized, bounded volatile in-memory summaries (`no external email delivery, CRM writes, or disk PII logs`), intentionally avoiding external SMTP or commercial tracking accounts during demonstration runs.
