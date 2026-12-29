# Yixuan Zhuang — Academic Website

A static Astro website presenting my research in computer architecture, AI accelerators, and design automation at Fudan University.

Use Node.js 24.15.0. Install dependencies with `npm ci`, then start local development with `npm run dev`.

Run `npm run check`, `npm run build`, and `npm run verify:build` before previewing with `npm run preview -- --port 4322`. The build check also verifies the published CV against its original SHA-256.

Research pages live in `src/content/research/<language>/`; all other visible copy is in `src/i18n/`, and language-independent facts (links, dates, figures) are in `src/data/`. Public assets and attribution files are in `public/`.

The About section includes a dated snapshot of my public Codex activity. Update `ai.tokensValue`, `ai.tokensExpansion` and `ai.snapshotDate` in every `src/i18n` dictionary together with `snapshotDate` in `src/data/profile.ts`; the profile link leads to the latest activity.

For browser checks, install Chromium with `npx playwright install chromium`, keep the preview running, and run `npm run test:browser`. `TEST_URL` and `CHROME_PATH` can override the preview URL and browser executable.

The manually triggered GitHub Pages workflow builds for `https://yixuanzhuang.com/`. Asset credits and applicable third-party licenses are documented on the site's `/credits/` page and in `public/licenses/`.

## Languages

English is served at the site root, with Simplified Chinese at `/zh-cn/`, Traditional Chinese (Taiwan) at `/zh-tw/`, and Japanese at `/ja/`. Edit all four languages together: type checking rejects missing strings, and `npm run verify:build` fails when a translated page loses a link, figure, or number found on the English page. In the copy, `|` marks an optional line break and `\n` a forced one.

The root homepage opens in Traditional Chinese for visitors in Taiwan, Hong Kong and Macau, in Japanese for visitors in Japan, and in English elsewhere, based on the device time zone (`src/components/RegionalDefault.astro`). A language chosen from the menu is remembered in the browser and takes priority; links to specific pages are never redirected.

Chinese and Japanese headings use small Noto Serif subsets. After changing them, build, keep the preview running, and run `npm run fonts:cjk` (or add `-- --check` to only compare), then build again.
