# Upstream Attribution, Licenses & Modification Boundaries (DEMO-04 Next.js)

**Project:** Quadvexa DEMO-04 — FlowPilot Workspace (Bilingual EN/HI Next.js App Router SSR + SSG Demo)  
**Policy Alignment:** Quadvexa Open-Source-First & Evidence-First Demonstration Standards

---

## 1. Upstream Open-Source Foundation
- **Repository:** `https://github.com/Cloudzyro/template-saas-landing`
- **License:** **MIT License** (`Copyright (c) 2026 Cloudzyro Ltd`, preserved verbatim in `upstream-reference/LICENSE` and `app/LICENSE`)
- **Pinned Upstream Commit Inspected:** `69c97d9491e031ad97ed1cf34242f8302f9f1125` (`2026-11-24`)
- **Untouched Reference Mirror:** `internal upstream-reference/ archive mirror (retained offline for provenance)`

## 2. Why Cloudzyro `template-saas-landing` Was Selected Over Alternatives
| Candidate Inspected | License / Latest Activity | Decision | Technical Basis |
|---|---|---|---|
| `Cloudzyro/template-saas-landing` (`69c97d94`) | MIT · `2026-11-24` | **Selected** | Clean Next.js 16 App Router + Tailwind v4 starter (`163` packages, `0` npm audit vulns) highlighting genuine real-world static-only, monolingual, SEO & privacy remediation gaps. |
| `vercel/next.js` (`v16.5.1` + `examples/i18n-routing`) | MIT · `2026-12-10` | Runtime Reference Only | Used `next@16.5.1` (`2026-12-10`) engine upgrade and examined App Router pattern; rejected full `examples/i18n-routing` template because it pinned React `18.2` and `middleware` auto-redirect behavior unsuitable for non-redirecting root SEO rules. (`examples/app-dir-i18n-routing` returned 404 on v16.5.1.) |
| `amannn/next-intl` | MIT · `2026-12-11` | Declined | Prompt scope prefers native Next.js `[locale]` segments + local TypeScript dictionaries without extra i18n runtime dependency layers. |
| `next-multilingual/next-multilingual` | MIT · `2024-10-05` | Declined | Stale upstream pinned to Next `14.2.7` / React `18.3.1`. |

## 3. Dependency Pinning & Security Audit Ledger
- **Pinned Production Dependencies (`app/package.json` & `package-lock.json`):**
  - `next@16.5.1` (upgraded from upstream `16.4.6`)
  - `@next/mdx@16.5.1` (retained in dependency tree at `16.5.1`, build wrapper disabled in `next.config.mjs`)
  - `react@19.3.1`, `react-dom@19.3.1`
  - `tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`, `typescript@5.9.3`
- **Dependency Installation Hygiene:** Installed strictly via `npm install --ignore-scripts --no-fund` (`170` total audited packages; zero lifecycle scripts executed).
- **Verified `npm audit` Status:**
  - Baseline (`upstream-npm-audit.json`): `0` vulnerabilities (`163` packages).
  - Final (`post-fix/final-npm-audit.json`): **`0` vulnerabilities** (`170` packages).
- **Advance Upstream Advisory Notice Recorded:** Next.js maintainer notice reflects a coordinated security update scheduled for **`2026-12-15`** targeting the `16.5.x` release line. For any real commercial customer deployment post-`2026-12-15`, Quadvexa must pull the patched `16.5.x` maintenance release before production promotion.

## 4. Separation of Upstream vs. Quadvexa Original Additions

### A. Adapted / Rethemed From Cloudzyro (`template-saas-landing`, MIT)
- Visual color palette (`#0c2a22` forest, `#c8f051` lime, `#eef5ec` mint, `#fbfbf6` cream) and baseline CSS structural tokens (`src/app/globals.css`), updated with offline system + `Nirmala UI` Devanagari typography rules and contrast compliance.
- SVG geometric vector icon structure (`src/components/Icon.tsx`) and base brand mark concept (`src/components/Logo.tsx` rebranded as **FlowPilot**).
- Interactive Monthly/Annual pricing toggle structure (`src/components/PricingSection.tsx`), rewritten cleanly in bilingual English & Hindi with dynamic `h2`/`h3` heading depth and clear non-commercial disclaimer.

### B. Removed Upstream Items (Compliance & Defect Remediation)
- Deleted `output: "export"` static-only restriction and external `next/font/google` build-blocking network dependency.
- Removed upstream `Tallyrise` fabricated customer logos (`Harbor & Pine`, `Quarrystone`, `Oriel Labs`, etc.) and fabricated testimonials (`Dana Whitfield`, `Marcus Ellery`, `Priya Anand`).
- Removed unlocalized `/blog/*` stub files (`runway-in-plain-english.mdx`, `why-spreadsheet-forecasts-break.mdx`) and raw unvalidated waitlist/mailto handlers.

### C. Authored Cleanly by Quadvexa for DEMO-04
- `next.config.mjs` (`skipTrailingSlashRedirect: true`, `globalNotFound: true`, security headers, single-hop `301` parity).
- `src/proxy.ts` (runtime `DEMO_MODE=protected` vs `indexability-audit` `X-Robots-Tag` controller + direct single-hop legacy `301` redirect handler for trailing- and non-trailing-slash URLs).
- `src/lib/siteConfig.ts`, `src/lib/catalog.ts`, `src/lib/demoStore.ts`, `src/data/workspaceCatalog.json`.
- `src/content/types.ts`, `src/content/en.ts`, `src/content/hi.ts`, `src/content/dictionaries.ts` (34-route authentic EN/HI bilingual copy + EN-only `audit-changelog`).
- `src/components/SiteChrome.tsx`, `src/components/MobileMenuDrawer.tsx`, `src/components/ConsentManager.tsx`, `src/components/ContactEnquiryForm.tsx`, `src/components/JsonLd.tsx`, `src/components/Breadcrumbs.tsx`.
- App Router multi-root layout (`(portal)/layout.tsx`, `(intl)/[locale]/layout.tsx`, `global-not-found.tsx`, `robots.ts`, `sitemap.ts`, `og.png/route.tsx`, request-time `force-dynamic` `[locale]/templates/page.tsx`, and `/api/health`, `/api/demo-enquiry`, `/api/analytics-demo`).
- Automated test & negative-fixture verification suites (`tests/negative-fixtures/verify-negative-defects.mjs`, `tests/run-functional-suite.mjs`, `tests/run-lighthouse-suite.mjs`) and offline vector diagrams (`public/images/flowpilot-hero.svg`, `public/images/flowpilot-architecture.svg`).

---

## Security Advisory Notice (`2026-12-13` Status)

- `package-lock.json` pins `next@16.5.1` and `@next/mdx@16.5.1` (`170` total npm packages; **`0` vulnerabilities** in `npm audit --json` as of `2026-12-13`).
- Official Next.js advance security advisories schedule a coordinated `16.5.x` security release for **Tuesday, December 15, 2026**. Before any real commercial or internet-facing deployment on or after `2026-12-15`, install the patched `16.5.x` maintenance version and re-run `npm audit`.
