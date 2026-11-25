# Performance Validation, Regression Analysis & Security Audit (Phase F)

**Project:** My Own Holidays — Visa & Travel Portal  
**Repository:** `c:\Users\DELL\OneDrive\Desktop\cloudscape-transitions-main`  
**Branch:** `perf-optimization`  
**Date:** November 25, 2026  
**Stack:** TanStack Start + React 19 + Vite 8 + Tailwind CSS v4 + GSAP + Lenis + Nitro (`cloudflare-module`)

---

## 1. Regression Acknowledgment & Baseline Comparison

Using **Phase A** (local Node production build) as the fixed reference baseline:

| Metric | Phase A (Baseline) | Phase E (Local Uncompressed) | Phase A -> E Change | Phase F (Local + Brotli/gzip) | Phase F Target | Target Met? |
|---|---:|---:|---:|---:|---|---|
| **Performance** | 69 (60 / 69 / 71) | 62 (67 / 62 / 57) | **-7 pts (worse)** | **75** (75 / 84 / 82 / 64 / 72) | 90+ | **NO** |
| **FCP** | 1.71s (1,708ms) | 1.31s (1,307ms) | -23.4% (better) | **0.92s** (922ms) | <= 1.8s | **YES** |
| **LCP** | 11.91s (11,911ms) | 8.53s (8,525ms) | -28.6% (better) | **3.10s** (3,095ms) | <= 2.5s | **NO** |
| **TBT** | 199ms | 498ms | **+150.3% (worse)** | **399ms** | <= 200ms | **NO** |
| **Speed Index** | 4.30s (4,297ms) | 2.66s (2,662ms) | -38.1% (better) | **6.48s** (6,480ms) | <= 3.0s | **NO** |
| **CLS** | 0.0004 | 0.0009 | +0.0005 | **0** | <= 0.1 | **YES** |
| **Accessibility** | 91 | 100 | +9 pts | **100** | 95+ | **YES** |
| **Best Practices** | 100 | 100 | 0 | **100** | 100 | **YES** |
| **SEO** | 100 | 100 | 0 | **100** | 100 | **YES** |

Explicitly acknowledged regressions:
- **Phase A -> Phase E:** Performance dropped by 7 points (`69 -> 62`) and TBT regressed by `150.3%` (`199ms -> 498ms`) due to uncompressed local transfer (`1.39 MB`) and `vendor-react` / `LazyOnView` reconciliation + deferred GSAP execution clustering into long tasks.
- **Phase E -> Phase F Speed Index:** Switching CSS from inline (`101.6 KB` inside HTML) to an external cacheable stylesheet (`<link rel="stylesheet">`) cut HTML from `123 KB` to `21.4 KB` and improved LCP from `8.53s` to `3.10s`, but introduced a render-blocking stylesheet request and deferred scene rotation (`scenesReady`), increasing Speed Index from `2.66s` to `6.48s`.

---

## 2. Cloudflare Preview Deployment Status & 5x Lighthouse Results

- **Cloudflare Preview URL:** **Not deployed.** No `wrangler.toml` / `wrangler.jsonc` / `wrangler.json` exists in the repository, `wrangler` is not installed globally, and `npx wrangler whoami` failed (`Cannot find module '...\node_modules\cloudflare\shims\web.js'`) with no Cloudflare account credentials configured. Production deployment was **not** attempted.
- **Measurement Environment:** Local HTTP server serving `.output/public/` on `http://localhost:3000/` with **Brotli (`br`) and gzip compression enabled** (simulating Cloudflare edge compression on static assets).
- **Lighthouse CLI:** `13.6.0`, mobile preset (Moto G Power, Slow 4G), 5 runs saved to `scratch/lh-phase-f-{1..5}.json`.

| Run | Performance | FCP | LCP | TBT | Speed Index | CLS |
|---:|---:|---:|---:|---:|---:|---:|
| Run 1 | 75 | 1,040ms | 3,257ms | 457ms | 6,480ms | 0 |
| Run 2 | 84 | 922ms | 2,647ms | 311ms | 5,937ms | 0 |
| Run 3 | 82 | 920ms | 3,095ms | 258ms | 6,555ms | 0 |
| Run 4 | 64 | 811ms | 2,836ms | 3,298ms | 4,086ms | 0 |
| Run 5 | 72 | 1,362ms | 3,687ms | 399ms | 8,433ms | 0 |
| **Median** | **75** | **922ms** | **3,095ms** | **399ms** | **6,480ms** | **0** |
| **Min / Max** | 64 / 84 | 811ms / 1,362ms | 2,647ms / 3,687ms | 258ms / 3,298ms | 4,086ms / 8,433ms | 0 / 0 |

---

## 3. LCP Element & Root-Cause Investigation

- **LCP Element:** `img.scene-img` (`/assets/scene-usa-CnRJHY32.webp`, `loading="eager"`, `decoding="sync"`, `fetchPriority="high"`, `width=1600`, `height=900`, `89.9 KB` WebP).
- **JS-Disabled Verification:** Tested `/` in Playwright (`375x812`) with `javaScriptEnabled: false`. Result: `img.scene-img` loaded with `complete: true`, `naturalWidth: 736`, `opacity: "1"`, parent `opacity: "1"`, `h1` `opacity: "1"`, `visibility: "visible"`. The prerendered hero renders visibly without JavaScript.
- **Why Phase E had 8.53s LCP despite 97ms observed resource load:**
  1. In Phase E, `observedLargestContentfulPaint` was `953ms` (trace unthrottled), while Lighthouse's Lantern simulator reported `8,525ms` under Slow 4G + 4x CPU throttling because:
     - `HeroWindow.tsx` rendered CSS `backgroundImage: url(...)` on **all 5** `.scene-blur` divs + `cloudWipe` + `cloudSeaAsset` immediately on SSR/mount, forcing **~381 KB** of offscreen/unused WebP images (`scene-canada`, `scene-uk`, `scene-japan`, `scene-europe`, `cloud-wipe`, `cloud-sea`) to download concurrently with the LCP image.
     - `index.html` was **123 KB** uncompressed due to `101.6 KB` of inlined CSS.
     - `scene-usa-CnRJHY32.webp` was preloaded **twice** in `<head>` (once by SSR/React, once by `src/routes/index.tsx`), alongside `myown-logo.png` (`62.6 KB`).
- **Phase F Timing Breakdown (Run 2, best run):**
  - Time to First Byte: `168.0ms`
  - Resource Load Delay: `44.6ms`
  - Resource Load Duration: `63.6ms`
  - Element Render Delay: `1,484.3ms` (driven by external render-blocking CSS + main-thread hydration)
- **Fixes Applied in Phase F:**
  - `src/components/HeroWindow.tsx`: Gated offscreen scenes (`SCENES.slice(1)`), `cloudWipe`, and `cloudSeaAsset` `backgroundImage` behind `scenesReady` (set in `scheduleAfterLcp()`).
  - `src/routes/index.tsx`: Removed duplicate `<link rel="preload" as="image" href={sceneUsa} />`.
  - `src/routes/__root.tsx`: Switched CSS from `?inline` to `?url` external stylesheet.

---

## 4. JavaScript & Long-Task Analysis

Phase F median TBT is **399ms** (above the `200ms` target; down from `498ms` in Phase E).

### Run 2 Long Tasks (`> 50ms`)
| Script / Attribution | Start Time | Duration |
|---|---:|---:|
| `Unattributable` | 978.8ms | 224ms |
| `vendor-react-1mAYWLj3.js` | 3,952.2ms | 158ms |
| `http://localhost:3000/` | 829.8ms | 149ms |
| `Unattributable` | 730.8ms | 98ms |
| `vendor-react-1mAYWLj3.js` | 4,110.2ms | 78ms |
| `http://localhost:3000/` | 1,202.8ms | 74ms |
| `vendor-react-1mAYWLj3.js` | 3,879.2ms | 73ms |
| `vendor-gsap-DVdIUfYP.js` | 5,860.9ms | 73ms |
| `Unattributable` | 1,276.8ms | 61ms |
| `vendor-gsap-DVdIUfYP.js` | 5,758.9ms | 54ms |
| `vendor-react-1mAYWLj3.js` | 4,188.2ms | 53ms |
| `Unattributable` | 5,700.9ms | 51ms |

Primary TBT driver remains React 19 hydration (`vendor-react` total `362ms` across 4 tasks) of the hero + `SiteNav` (`35.0 KB` raw) on Slow 4G Moto G Power emulation.

---

## 5. CSS Bundle Analysis

- **Built CSS Size:** `101,673 B` (`99.3 KB`) raw | `16,973 B` (`16.6 KB`) gzip | `13,583 B` (`13.3 KB`) Brotli.
- **Rule Group Breakdown:**
  - `@layer utilities`: `91,578 B` (`90.1%` — generated across all components and `/visa/$country` routes)
  - `@layer base`: `4,567 B`
  - `@layer theme`: `3,628 B`
  - `@layer properties`: `1,816 B`
  - `@layer components`: `18 B`
  - `@font-face` (5 rules): `784 B`; `@keyframes` (13 animations)
- **Utility & Duplication Metrics:**
  - Bracket/arbitrary-value occurrences: `277`
  - Top repeated declarations in `@layer utilities`: `color:color-mix(...)` (`83`), `inherits:false` (`65`), `syntax:"*"` (`55`), `box-shadow:var(--tw-inset-shadow)...` (`29`), `--tw-space-y-reverse:0` (`21`).
- **Inlining Overhead vs External Cacheable CSS:**
  - Inlining `101.6 KB` CSS across 86 prerendered HTML files added `~8.74 MB` of duplicated CSS in `.output/public/` (`123,041 B` HTML vs `21,368 B` HTML without inline CSS).
  - Switching to external `<link rel="stylesheet" href="/assets/styles-*.css">` reduced `index.html` by `82.6%`, enables 1-year `immutable` browser caching, and transfers only `13.3 KB` under Brotli — though it adds one render-blocking request that hurts Speed Index on first cold visit (`6.48s`). Reducing raw CSS below `40 KB` would require splitting `/visa/$country` styles or replacing Tailwind utility volume across destination detail templates.

---

## 6. Image Integrity & Visual Regression Validation

- **Deleted Assets Cross-Reference (`git show ec65c51`):** Verified all `83` deleted `public/` files (destination images, unused fonts, `manifest.json`) against every file in `src/`. **0 references found.**
- **86-Route Crawl & Scroll Test:** Crawled all `86` prerendered HTML routes in `.output/public/` using Playwright, scrolling each page to `50%` and `100%` of `document.body.scrollHeight`:
  - **0** console errors or `pageerror` exceptions.
  - **0** broken local images (`/assets/*`, `/images/*`).
  - Initial fast-navigation crawl (`250ms` wait) aborted 19 in-flight external Unsplash image requests (`net::ERR_ABORTED`). Re-verifying all `19` routes with `waitUntil: "networkidle"` confirmed **0 broken images (`[]`)**.
- **Smoke Test:** `npm run test:smoke` passed **75/75** canonical routes.
- **Screenshots Captured (for manual visual review):**
  - `scratch/screenshots/home-desktop.png` (`1440x900`)
  - `scratch/screenshots/home-tablet.png` (`768x1024`)
  - `scratch/screenshots/home-mobile.png` (`375x812`)
  - `scratch/screenshots/home-nojs-mobile.png` (`375x812`, JS disabled)
  - `scratch/screenshots/visa-usa-desktop.png`, `visa-usa-tablet.png`, `visa-usa-mobile.png`
- **Real-Device Mobile Test:** Not performed in this environment (desktop/headless Chrome emulation only).

---

## 7. Security & Secret Audit

- **Header Configuration Review:** Security headers are defined in three places (`vite.config.ts` Nitro `routeRules`, `src/server.ts` `applyResponseHeaders`, and `public/_headers` for Cloudflare static assets). For Cloudflare `cloudflare-module` + prerendered static files, `public/_headers` governs static HTML/assets while `src/server.ts` governs dynamic SSR responses; keeping them synchronized is required by the Nitro + static hybrid architecture.
- **Deployed Headers / `securityheaders.com`:** Not tested because no Cloudflare preview was deployed.
- **CSP Review:** `Content-Security-Policy` currently includes `script-src 'self' 'unsafe-inline' 'unsafe-eval'` and `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`. `'unsafe-inline'` is currently required for TanStack Router's inline scroll-restoration/streaming `<script>` tags; migrating to nonce-based CSP requires per-request SSR nonce injection and is incompatible with static prerendered HTML unless generated at edge worker runtime.
- **Gitleaks & Secret Scan:** `gitleaks` is **not installed** on `PATH` (`gitleaks: not recognized`), so full-history Gitleaks scanning could not run. Manual `.env*` variable key check found only `VITE_SITE_URL` and `PORT` (no secrets in `VITE_*` variables). `npm audit --omit=dev`: **0 vulnerabilities**.

---

## 8. Sitemap, Canonical & Backup Verification

- **Prerendered Pages (86) vs Sitemap URLs (75):** Confirmed exact `11`-page difference in `src/data/destinations/index.ts` (`aliasSlugs` Set, lines 93–105):
  `united-states`, `united-kingdom`, `europe-schengen`, `schengen`, `czech`, `uae`, `dubai-uae`, `srilanka`, `hongkong`, `saudi`, `korea`.
  These 11 alias routes are prerendered for direct URL resolution but excluded from `sitemap.xml` to avoid duplicate-content indexing.
- **`masters/` Backup:** Verified `masters/airplane_window_transparent.png` (`12,225,862 B`) is intact in the repository.
- **Image Processing Workflow (Post-`sharp` Removal):** `sharp` was removed from `devDependencies` in Phase D so `knip` reports zero unused dependencies. Future master image exports (`masters/`) should use an external CLI (e.g., `npx @squoosh/cli`, `cwebp`, `avifenc`) or a one-off `npm exec` invocation before committing optimized `.webp`/`.avif` assets to `src/assets/`.

---

## 9. Modified Files in Phase F

- `src/components/HeroWindow.tsx` — Deferred offscreen scene `.scene-blur` / `SCENES.slice(1)` + `cloudWipe` + `cloudSeaAsset` loading until `scheduleAfterLcp()` (`scenesReady`).
- `src/routes/index.tsx` — Removed duplicate `scene-usa` preload link.
- `src/routes/__root.tsx` — Switched `styles.css` from `?inline` to external cacheable `?url`.
- `PERFORMANCE_OPTIMIZATION_REPORT.md` — Updated with Phase F audit, regression analysis, and validation results.

---

## 10. Remaining Issues & Acceptance Gate Summary

- **Unmet Performance Targets:** Performance (`75` vs `90+`), LCP (`3.10s` vs `<= 2.5s`), TBT (`399ms` vs `<= 200ms`), and Speed Index (`6.48s` vs `<= 3.0s`) did **not** meet target budgets in local Slow 4G Moto G Power emulation.
- **Pending External Checks:** Cloudflare preview deployment (`wrangler` auth + config), live `curl -I` / `securityheaders.com` verification, `gitleaks` binary scan, visual inspection of screenshots, and real-device mobile QA.
- **Recommendation:** Do **not** deploy to production until Cloudflare preview benchmarks and visual/security checks are completed.
