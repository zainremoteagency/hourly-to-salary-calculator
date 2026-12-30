# WageMetric — USA Hourly to Salary Calculator



A fast, static, SEO-optimized **USA Hourly to Salary Calculator** built with React, TypeScript, Vite, and Tailwind CSS. Designed for instant deployment to **Cloudflare Pages** (build output `dist`) from the `zainremoteagency` GitHub repository—requiring zero backend, zero login, and zero API keys.

## Features

- **Instant Gross Salary Conversion**: Converts any USD hourly wage into **Annual**, **Monthly** (12/yr), **Semi-Monthly** (24/yr), **Bi-Weekly** (26/yr), **Weekly** (active & 52-week average), **Daily**, and **Effective Hourly Equivalent** pay.
- **Overtime & Unpaid Leave**: Supports custom weekly hours, days/week, weeks/year, FLSA overtime hours with `1.5×` / `2.0×` / custom multipliers, and unpaid weeks off.
- **Quick Preset Chips**: One-click `$15`, `$20`, `$25`, `$30`, `$40`, and `$50` hourly presets plus interactive comparison table rows.
- **Visualizations & Breakdown Table**: Earnings composition bar (regular vs. overtime), schedule coverage bar, hourly benchmark bars, and a full pay-period table with tabular numerals.
- **Copy, Share Link & Print**: Copy a formatted text summary, share a URL with persisted query parameters (`?rate=25&hours=40...`), or print a clean report (`@media print`).
- **SEO & Structured Data**: Includes `index.html` Open Graph/Twitter cards, `robots` meta, `sitemap.xml`, `robots.txt`, and JSON-LD `WebApplication` + `FAQPage` schemas.

## Local Development

```bash
npm install
npm run dev
```

Build production static files into `dist/`:

```bash
npm run build
```

## Cloudflare Pages Deployment (`zainremoteagency`)

1. Push this repository to GitHub under `zainremoteagency`.
2. In the **Cloudflare Dashboard**, navigate to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and configure:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. After deployment, update the canonical URL, `og:url`, `public/sitemap.xml`, and `public/robots.txt` with your live Cloudflare Pages or custom domain.

## Adsterra Integration & Lazy-Load Note

`src/components/AdSlot.tsx` contains **placeholder-only** reserved ad containers with fixed minimum heights to eliminate Cumulative Layout Shift (CLS) and maintain at least `24px` spacing from interactive controls:

- **728×90 Leaderboard** (`leaderboard-728x90`) — desktop/tablet below hero
- **300×250 Rectangle** (`sidebar-300x250`) — desktop sidebar
- **Native In-Content Banner** (`native-in-content`) — between editorial sections
- **320×50 Mobile Sticky Bottom** (`mobile-sticky-320x50`) — mobile only (`< md`), no popunders, social bars, or deceptive close buttons

### Recommended Lazy-Load Pattern (Core Web Vitals)

To keep initial page load fast and protect Largest Contentful Paint (LCP), avoid injecting third-party ad scripts synchronously in `<head>`. Instead, inside `src/components/AdSlot.tsx`:

1. Attach a `ref` to the `[data-ad-slot]` container.
2. Use an `IntersectionObserver` (`rootMargin: '200px'`) to dynamically append your verified Adsterra `<script>` element only when the slot approaches the viewport (or after initial hydration via `requestIdleCallback` for above-the-fold slots).
3. Keep the `min-h-[...]` wrapper classes intact so layout height stays reserved before the creative renders.
**Live site:** https://hourly-to-salary-calculator-t1i.pages.dev/
