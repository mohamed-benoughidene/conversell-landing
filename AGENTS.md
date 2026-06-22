# Conversell Landing

Marketing landing page at [conversell.tech](https://conversell.tech) — Vite + React 19 SPA deployed to Cloudflare Pages.

## Stack

- Vite 6, React 19, TypeScript 5
- Framer Motion for animations
- Cloudflare Pages (hosting + CDN)
- Cloudflare Workers + D1 + Resend (email collection)

## Layout

- `src/sections/` — Page sections (HeroSection, PricingSection, etc.)
- `src/pages/` — TermsOfService, PrivacyPolicy (hash routing)
- `src/data/` — Content files (copy.ts, pricing.ts, etc.)
- `worker/` — Email collection Worker (D1 + Resend)
- `public/` — Static assets, agent readiness files

## Commands

```bash
npm run dev                          # Vite dev server
npm run build                        # tsc && vite build → dist/
npx wrangler pages deploy dist       # preview deployment
```

## Email Collection

NotifyForm → POST /api/notify → Cloudflare Worker → D1 → Resend

Worker URL: https://conversell-notify.mohamedbenoughidene.workers.dev

## Domain

`conversell.tech` → Cloudflare DNS (CNAME proxied) → Cloudflare Pages

## Related Repos

- [conversell-backend](https://github.com/mohamed-benoughidene/conversell-backend)
- [conversell-wordpress](https://github.com/mohamed-benoughidene/conversell-wordpress)

## License

GPLv2 or later — See [LICENSE](./LICENSE).
