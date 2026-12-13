# Case Study: Converting an Offline-Broken Static SaaS Template into a Bilingual Next.js 16.5.1 SSR + SSG Application (`DEMO-04`)

> **Disclosure:** **FlowPilot Workspace** is a fictional SaaS technical demonstration built strictly on local loopback (`127.0.0.1:3104`, `₹0` spend). Metrics below reflect technical lab execution and Lighthouse benchmarks — **not** Google search rankings, organic traffic, or real customer inquiries.

---

## 1. Executive Summary
- **Platform:** Next.js `16.5.1` App Router · React `19.3.1` · TypeScript `5.9.3` · Tailwind CSS `4.3.5`
- **Scope:** `34` intended indexable URLs across non-redirecting `/` portal, `17` English (`/en/`), `16` Hindi (`/hi/`) routes, including `2` request-time SSR routes (`/en/templates/`, `/hi/templates/`), genuine `404` untranslated boundaries, and `6` single-hop legacy migrations.
- **Key Achievement:** Resolved upstream build failures, removed fake customer testimonials, upgraded `output: "export"` into hybrid SSG + request-time SSR (`6 -> 7 -> 6` catalog mutations verified without rebuild), fixed multi-hop `308 -> 301` Next.js redirects, scored **`34 / 34 = 100`** Lighthouse SEO, **`100 / 100 / 100 / 100`** Desktop medians, **`94–98`** Mobile Performance (`CLS 0`), and **`0`** `axe-core` WCAG A/AA findings.

---

## 2. Fictional Client / Project Background
Modern SaaS marketing teams frequently start with sleek React/Next.js static templates that look polished visually yet break critical search and compliance foundations: hardcoded third-party font fetches, static-only builds (`output: "export"`), missing multilingual URL parity, multi-hop redirects when enforcing trailing slashes, fake social-proof widgets, and leaky client forms. **FlowPilot Workspace** reused an authentic MIT-licensed SaaS starter (`Cloudzyro/template-saas-landing`) and transformed it into an enterprise-grade multilingual Next.js App Router reference build.

---

## 3. Initial Technical, SEO, GEO, AEO, Performance & Accessibility Baseline
Under untouched baseline `e32146f` / `a072f6d` (`Next.js 16.4.6`, *Tallyrise* static export):
- **Broken Build & External Font Coupling:** Clean offline sandbox builds failed on `3` remote `next/font/google` requests before font decoupling.
- **Zero Dynamic SSR or International Architecture:** `output: "export"` allowed `0` dynamic request-time catalog pages, shipped only `4` monolingual `en-US` HTML routes (`/`, `/blog/`, and `2` posts), and omitted `hreflang` alternates (`0`).
- **Performance & Entity Gaps:** Baseline Desktop Best Practices scored `96`, baseline Mobile LCP measured **`4,439 ms` (`Perf 83`, `622.8 kB` payload)**, and **`0`** Schema.org JSON-LD blocks existed across pages.
- **Compliance & Template Placeholder Defects:** Included unverified logos/testimonials, `3` console `404` errors on `/blog/`, and lacked runtime `X-Robots-Tag` protection for non-production environments.

---

## 4. Key Fixes & Engineering Changes Implemented
1. **Multi-Root App Router Layout + Clean `hreflang` Boundaries:** Built non-redirecting `/` selector (`x-default`, `en`, `hi` with `0` forced `Accept-Language` redirects), reciprocal `/en/` (`17` routes) & `/hi/` (`16` routes) hierarchies, and strict HTTP `404` (`notFound()`) on `/hi/resources/audit-changelog/` so untranslated pages never emit broken `hreflang` targets.
2. **True Request-Time SSR (`force-dynamic` + `connection()`):** Engineered `/en/templates/` and `/hi/templates/` to read live `src/data/workspaceCatalog.json` on every request with `0` console hydration warnings and canonical URL normalization (`?category=` & `utm_*` stripped).
3. **Single-Hop Legacy Redirects (`skipTrailingSlashRedirect` + `src/proxy.ts`):** Eliminated Next.js default `308 -> 301` chains so `/blog`, `/blog/`, `/pricing-old`, `/pricing-old/`, and legacy article paths resolve cleanly in a single `301` hop; also enforced fail-closed `DEMO_MODE=protected` (`X-Robots-Tag: noindex, nofollow` + `Disallow: /`).
4. **Performance, Privacy & Accessibility Hardening:** Replaced blocking external fonts with zero-latency local typography, removed synthetic testimonials/logos, added opt-in telemetry consent with withdrawal purge, browser PII query scrubbing (`?email=&token=` removed while preserving `utm_*`), `502` fault-tolerant `/api/demo-enquiry` idempotency, keyboard-trapped mobile drawer focus, and `next@16.5.1` lockfile hygiene.

---

## 5. Structured Data, Crawling & Indexing Architecture
- Prerendered / server-rendered `@graph` JSON-LD per route (`Organization`, `WebSite`, `BreadcrumbList`, `SoftwareApplication`, `TechArticle`, and localized descriptions) checked across all `34` indexable routes.
- Clean `sitemap.ts` generating reciprocal `en`/`hi`/`x-default` entries excluding non-indexable `/api/*`, `/404`, and untranslated Hindi boundaries.
- Explicit bot policy tested via `robots.ts` and `RankX` (`30` crawler probes, `check-sitemap` `0` findings).

---

## 6. Before-and-After Comparison Table

| Metric | Baseline (`a072f6d`) | Final (`1275e933`) |
|---|---:|---:|
| Indexable HTML Routes Verified | `4` (`en-US` static export) | **`34`** (`/` portal + `17` EN + `16` HI) |
| Live SSR Routes (No Rebuild) | `0` | **`2`** (`/en/templates/`, `/hi/templates/`, verified `6->7->6`) |
| Single-Hop Legacy `301` Migrations | Untested / trailing `308` risk | **`6 / 6` single-hop `301`** |
| Reciprocal `hreflang` & JSON-LD Coverage | `0` / `0` | **`34 / 34`** reciprocal + valid `@graph` |
| Mobile Homepage Lighthouse (`LCP` / `Perf`) | `Perf 83` / `4,439 ms` (`622.8 kB`) | **`Perf 95–96` (`2,249–2,356 ms`, `242.8 kB`, `CLS 0`)** |
| Primary Route Mobile Perf Medians (`6` templates) | `83` | **`94–98`** (`LCP 2,029–2,310 ms`, `CLS 0`) |
| Desktop Lighthouse (`6` templates) | `99 / 100 / 96 / 100` | **`100 / 100 / 100 / 100`** (`0 ms` TBT) |
| All Indexable Routes Lighthouse SEO | `4 / 4 = 100` | **`34 / 34 = 100`** |
| `axe-core` WCAG 2.1 AA / Overflow | Template console `404`s | **`0`** violations (`12/12`), **`0 px`** overflow (`49/49`) |

---

## 7. Visual Evidence & Screenshots

| Baseline Static Template (`Tallyrise`) | Remediated Bilingual Workspace (`FlowPilot /en/`) |
|---|---|
| ![Baseline Desktop](evidence/screenshots/baseline-home-desktop.png) | ![Final EN Desktop](evidence/screenshots/final-en-home-desktop.png) |
| Remediated Portal (`/` non-redirecting) | Remediated Hindi (`FlowPilot /hi/`) |
| ![Portal Desktop](evidence/screenshots/final-portal-desktop.png) | ![Final HI Desktop](evidence/screenshots/final-hi-home-desktop.png) |

---

## 8. How to Reproduce / Inspect Locally
See [`README.md`](./README.md#2-quick-local-run-loopback-127001-only) for exact `npm ci --ignore-scripts`, `verify-clean-repo.mjs`, `npm run typecheck`, `npm run build`, default `DEMO_MODE=protected` verification, and isolated `indexability-audit` startup commands.

---

## 9. Known Limitations & Unproven External Outcomes
- **Scheduled Next.js `16.5.x` Security Release (`2026-12-15`):** `npm audit` returns `0` vulnerabilities as of `2026-12-13`, but the pinned `next@16.5.1` branch must be upgraded to the patched `16.5.x` release post-Dec 15 before any production launch.
- **Loopback vs Edge CDN (`Layer B.12` Unverified):** Origin SSR/headers are proven locally on `127.0.0.1:3104`; CDN cache key isolation, WAF rules, and real crawler IP logs require live cloud staging/production testing.
- **Zero External Search / AI Outcomes (`Layer D`):** No live domain, GSC/Bing property, CrUX field metrics, or external AI citations exist. Full disclosure: [`evidence/KNOWN-LIMITATIONS.md`](./evidence/KNOWN-LIMITATIONS.md).

---

## 10. Related Demonstrations & Contact
- Central Portfolio Overview (`DEMO-00`–`DEMO-06`): [`@quadvexa-technologies/seo-geo-aeo-portfolio`](https://github.com/quadvexa-technologies/seo-geo-aeo-portfolio)
- High-Volume Dynamic Database Demo (`DEMO-06`): [`@quadvexa-technologies/seo-demo-fastapi-directory`](https://github.com/quadvexa-technologies/seo-demo-fastapi-directory)
- **Discuss a Next.js or Technical SEO Audit:** [`https://quadvexa.com/contact`](https://quadvexa.com/contact)
