# My Own Holidays — Visa & Travel Portal

TanStack Start + React 19 + Vite + Tailwind CSS v4 + GSAP + Lenis, deployed on Cloudflare Workers via Nitro (`cloudflare-module`).

## Prerequisites

- Node.js 22+
- npm 10+

## Environment Variables

Copy `.env.example` to `.env` if you need to override defaults:

```bash
cp .env.example .env
```

Never place secrets in `VITE_*` variables (all `VITE_*` values are bundled into client JS).

## Local Development

```bash
npm install
npm run dev
```

Dev server runs on `http://localhost:8080`.

## Quality Checks

```bash
npx tsc --noEmit
npx eslint .
npm run knip
```

## Production Build

```bash
npm run build
```

This builds the client bundle, SSR server, Nitro Cloudflare Worker (`.output/`), and prerenders all public routes (`/`, `/privacy-policy`, `/refund-policy`, `/terms`, `/visa/*`) + `sitemap.xml` into `.output/public/`.

To preview locally with Node:

```bash
NITRO_PRESET=node-server npm run build
node .output/server/index.mjs
```

## Smoke Test

With the production Node server running on `http://localhost:3000`:

```bash
node tests/smoke.mjs
```

## Deploy (Cloudflare Workers)

```bash
npm run build
npx nitro deploy --prebuilt
```
