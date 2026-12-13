# Source Provenance & Publication Redactions — `seo-demo-nextjs` (`DEMO-04`)

- **Internal Source Provenance:** Exported cleanly from accepted Next.js remediation commit `60cf9acc3b06d725b509c48758eb84a3b8b6c21d` + handover cleanup commit **`1275e93303c826d9ce0380e897405c82a48c53ac`** (`evidence/demo-04-handover.patch`). Cold backup archive: `demo-04-final-remediated.zip` (`579,012 B`, SHA-256 `1C59E357D59496DEFC00EAF0D5D47E45F550B5B4C6DE4436B5F31C636CDF3028`).
- **Upstream Attribution Preserved:** Derived from [`Cloudzyro/template-saas-landing`](https://github.com/Cloudzyro/template-saas-landing) at commit `69c97d94` (MIT License retained verbatim in `LICENSE`).
- **Sanitizations & Redactions Applied for Public Release:**
  1. Excluded `screenshot.png`, `screenshot-2.png`, `screenshot-3.png`, and `screenshot-mobile.png` originating from the upstream *Tallyrise* template (`FlowPilot` baseline/final Playwright captures preserved in `evidence/screenshots/`).
  2. Normalized absolute Windows workspace paths and local tool paths inside `tests/*.mjs` to repo-relative resolution and environment variables (`CHROME_PATH`, `LIGHTHOUSE_CLI`, `RANKX_DIR`, `PLAYWRIGHT_PKG`).
  3. Replaced full verbose per-route raw `.lhr.json` trace arrays with verified score/CWV summaries in `evidence/lighthouse-summary.json` and scrubbed internal backup archive filesystem paths in `evidence/backup-restore-summary.json`.
