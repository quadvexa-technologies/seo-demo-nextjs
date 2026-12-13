# FlowPilot Workspace — Bilingual Next.js 16.5.1 SSR + SSG Technical SEO Demo (`DEMO-04`)

> **Portfolio Disclosure & Protected Default:** **FlowPilot Workspace** is a fictional B2B workflow-automation SaaS demonstration built by **Quadvexa** on local loopback (`127.0.0.1:3104`, `₹0` spend) to demonstrate App Router hybrid SSG + SSR SEO, reciprocal bilingual `hreflang` (`/en/` + `/hi/`), single-hop legacy migrations (`src/proxy.ts`), consent/PII safeguards, and clean fail-closed staging. Leave `DEMO_MODE` unset (or `DEMO_MODE=protected`) to enforce `X-Robots-Tag: noindex, nofollow` and `Disallow: /`.

- **Customer-Readable Walkthrough:** [`CASE-STUDY.md`](./CASE-STUDY.md)
- **Live Services Reference:** [`https://quadvexa.com/contact`](https://quadvexa.com/contact)
- **Authoritative Lockfile:** `npm` (`package-lock.json` via `npm ci --ignore-scripts --no-fund`)
- **Security Maintenance Note:** Pins `next@16.5.1` (`0` npm audit vulns as of `2026-12-13`; Next.js `16.5.x` coordinated security release scheduled for **December 15, 2026** — upgrade prior to real production use).

---

## 1. Before-and-After Technical Highlights (`a072f6d -> 1275e933`)

| Dimension | Upstream Static Baseline (`Next 16.4.6`) | Remediated Bilingual App (`Next 16.5.1`) | Evidence |
|---|---|---|---|
| Rendering Mode | `output: "export"` static-only (`4` HTML routes) | **Hybrid `● SSG` (`32`) + `ƒ Dynamic` request-time SSR (`2` `/templates/` routes)** + `/` portal | [`evidence/functional-verification-results.json`](./evidence/functional-verification-results.json) |
| Multilingual / `hreflang` / `404` | Single language (`en-US`), `0` `hreflang` | Reciprocal **`en` / `hi` / `x-default`**, `/hi/resources/audit-changelog/` -> genuine **`404`** | [`evidence/functional-verification-results.json`](./evidence/functional-verification-results.json) |
| Legacy `301` Chains | Next trailing-slash `308 -> 301` multi-hop risk | **`6 / 6` single-hop `301`** (`skipTrailingSlashRedirect: true` + `src/proxy.ts`) | [`evidence/functional-verification-results.json`](./evidence/functional-verification-results.json) |
| Structured Data & AEO | `0` JSON-LD blocks | **`34 / 34`** valid `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, `SoftwareApplication`, `TechArticle`) | [`evidence/functional-verification-results.json`](./evidence/functional-verification-results.json) |
| Lighthouse SEO & Core Web Vitals | Mobile Perf `83` (`4,439 ms` LCP, `622.8 kB`), `100` on `4` routes | **`34 / 34` SEO `100`**, Desktop **`100 / 100 / 100 / 100`**, Mobile Perf **`94–98`** (`LCP 2.03–2.31s`, `CLS 0`) | [`evidence/lighthouse-summary.json`](./evidence/lighthouse-summary.json) |
| Accessibility & Privacy E2E | Missing image dimensions / template placeholders | **`0`** `axe-core` fails (`12/12`), **`0 px`** overflow (`49/49`), `?email=&token=` scrubbed keeping `utm_*` | [`evidence/KNOWN-LIMITATIONS.md`](./evidence/KNOWN-LIMITATIONS.md) |
| Negative Defect Suite & Audit Readiness | — | `6/6` negative defect detectors PASS; Internal SEO **`14/14`**, GEO **`9/9` local (`9/10` overall)**, AEO **`9/9`** | [`evidence/negative-fixture-results.json`](./evidence/negative-fixture-results.json) |

---

## 2. Quick Local Run (Loopback `127.0.0.1` Only)

### Safe Protected Staging Default (`noindex, nofollow` Enforced)
```bash
npm ci --ignore-scripts --no-fund
node tests/verify-clean-repo.mjs
npm run typecheck
npm run build
npm run start   # binds 127.0.0.1:3104 with DEMO_MODE=protected
```

### Controlled Local Indexability Audit Mode (Isolated Local Testing Only)
```powershell
$env:DEMO_MODE = "indexability-audit"
$env:NEXT_PUBLIC_SITE_URL = "http://127.0.0.1:3104"
npm run build
npm run start
```

---

## 3. Repository Structure & Attribution

- `src/app/(portal)/` & `src/app/(intl)/[locale]/` — Multi-root App Router layouts (`/`, `/en/`, `/hi/`), genuine locale `not-found.tsx` & `global-not-found.tsx`
- `src/proxy.ts` — Single-hop legacy `301` redirect layer + dynamic fail-closed `X-Robots-Tag` protection
- `src/data/workspaceCatalog.json` & `src/lib/catalog.ts` — Live runtime-read catalog proving SSR updates without rebuilding
- `src/components/` — Accessible mobile focus-trapping drawer, `@graph` JSON-LD emitter, opt-in consent manager, validated form
- `tests/` — Functional E2E suite, Lighthouse runner, `verify-clean-repo.mjs`, and 6-defect negative fixture test
- `evidence/` — Curated JSON summaries, `demo-04-handover.patch`, limitations, provenance notes, and `12` verified screenshots

Licensed under [`LICENSE`](./LICENSE) (adapting Cloudzyro's `template-saas-landing` MIT starter) — full upstream dependency & security disclosures in [`THIRD-PARTY-NOTICES.md`](./THIRD-PARTY-NOTICES.md).
