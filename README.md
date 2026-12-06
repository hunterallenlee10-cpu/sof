# Shepherd's Old Field Market: concept site

A front-end-only concept website for Shepherd's Old Field Market (SOF Market), 22725 Duke Street, Leonardtown, MD 20650. Built by Lee Enterprises Unlimited as a spec demo for the owners.

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, lucide-react. No backend, no database, no API keys.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # hours, live-text script and planner output tests (Vitest)
npm run build && npm start
```

Add `?now=2026-11-14T14:00:00-05:00` to any URL to preview the live "open now" tag, countdown, First Friday line and today's hours row at a fixed time.

Every live word is computed by `computeLive()` in `lib/live.ts`, in America/New_York. It runs as a small inline `<head>` script before first paint (writing CSS variables and `data-` attributes on `<html>`), so the static HTML never flashes from one state to another and nothing needs hydrating.

## Launch switch

| Variable | Values | Effect |
|---|---|---|
| `NEXT_PUBLIC_SITE_MODE` | `demo` (default) or `live` | demo: `noindex, nofollow`. live: `index, follow`, but only on a production build whose `NEXT_PUBLIC_SITE_URL` is a real domain. Previews and every `*.vercel.app` host are always noindex (meta tag and `X-Robots-Tag` header). |
| `NEXT_PUBLIC_SITE_URL` | e.g. `https://example.com` | base for canonicals, Open Graph and JSON-LD |

Keep the deployed demo in demo mode. See `SEO-LAUNCH.md` for launch day.

## Where things live

- `lib/business.ts`: every business fact (name, address, phone, emails, links)
- `lib/hours.ts`: market and Brudergarten hours and `HOLIDAY_CLOSURES` (add closed dates here)
- `lib/live.ts`: the one open-now / countdown / First Friday implementation (tested in `lib/live.test.ts`)
- `lib/shops.ts`, `lib/giftFinder.ts`, `lib/gallery.ts`, `lib/faq.ts`, `lib/photos.ts`: content
- `lib/planOutputs.ts`: `.ics`, `sms:` and `mailto:` builders for the Visit Planner
- `components/sections/`: one file per page section
- `components/VisitPlanner/`, `components/GiftFinder/`
- `assets/originals/`: the market's own photos as supplied; `assets/photos/`: the same photos cropped by `scripts/crop-images.mjs` (removes burned-in text and logo marks). Photos are static imports, so Next sizes them and adds blur placeholders.
- `app/shops`, `app/eat-and-drink`, `app/brudergarten`, `app/events`, `app/visit`, `app/sell-at-sof-market`: sub-pages, each with its own title, description and H1
- `docs/award-pass/`: the award pass plan, results, and before/after screenshots
- `scripts/brand/`: renders the Open Graph image, icons and logo (`node scripts/brand/render.cjs`)
- `docs/screenshots/`, `docs/lighthouse.md`: review material

Anything assumed is marked `DRAFT` in the code. Nothing on the page is a sample or placeholder: where a photo or fact is missing, the design works around the gap (see `docs/award-pass/RESULTS.md`, Needs from owner).
