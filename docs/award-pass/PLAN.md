# Award pass: plan and baseline

Branch `claude/quirky-franklin-whwpc2`, based on `main` at 07ee4ab (the commit live on production).
Production deploys from `main` through the Vercel Git integration; pushing this branch builds a preview only.

## Baseline ("before"), live site https://sof-market.vercel.app, 6 Dec 2026

Lighthouse 12 from the build container (simulated throttling):

| | Perf | A11y | BP | SEO | LCP | CLS | TBT | Initial weight | Requests | JS |
|---|---|---|---|---|---|---|---|---|---|---|
| Mobile | 76 | 100 | 100 | 69 | 2.8 s | 0 | 800 ms | 346 KB | 19 | 170 KB |
| Desktop | 100 | 100 | 100 | 69 | 0.6 s | 0 | 20 ms | 414 KB | 24 | 177 KB |

Full scroll-through (Playwright, every lazy image loaded): 727 KB / 57 requests at 375px, 1,317 KB / 65 requests at 1440px.
SEO 69 is the `is-crawlable` audit: the page ships `noindex, nofollow`.

Other findings: 0 console errors, 0 failed requests, 11 images with empty alt (10 in the Gift Finder stack, 1 decorative),
"placeholder", "coming soon" and "sample" all present in rendered text, 1,312 DOM elements, 3.3 s main-thread work on mobile.
Screenshots: `before/` (390 and 1440, home and /visit).

## What is in the repo already

- `lib/hours.ts` (tested) drives the hero tag, nav pill, Brudergarten pill, hours tables and JSON-LD. All four read the
  same tables; the live text swaps in after mount (server renders a neutral line), which is the visible flash to remove.
- Photos are the market's own, but 03 to 15 and 31 carry a burned-in shop name plus "SOF|MARKET" in the bottom ~20%,
  and the Botanic and Brudergarten food shots carry a logo stamp in a corner.
- `NEXT_PUBLIC_SITE_MODE` already switches robots, but nothing stops a production build from being indexed on `*.vercel.app`.

## Plan

1. **Images.** Crop the source files so no frame can ever show burned-in text (originals kept out of `public/`).
   Crop the countdown photo above the "47". Static imports for every photo: intrinsic size plus an automatic blur placeholder,
   so nothing appears as a blank box on fast scroll. Only the hero storefront is preloaded.
2. **Hours without a flash.** A ~2 KB inline script in `<head>`, generated from `lib/hours.ts`, writes the live
   status into CSS custom properties and `data-` attributes on `<html>` before first paint. The server HTML is identical for
   everyone (static), the first paint is already correct, and React later renders the same words, so there is no swap and
   no hydration mismatch. A test runs the inline script against the TS module minute by minute so they can never disagree.
   Add an (empty) holiday closures list. Christmas countdown and the after-Christmas state use the same mechanism.
3. **Content and trust.** Remove sample reviews, lead with the Facebook stat; designed typographic tiles replace every
   photo placeholder; shop count driven by `SHOPS.length` ("79 of 90+ shops listed so far").
4. **System.** Tokens (colour, night tones, radii, shadows, fluid spacing and type with `clamp()`, motion), a paper grain
   tile under 5 KB, hand-drawn SVG accents. One section rhythm everywhere.
5. **Sections.** Hero rebalance and load choreography (transform only on the LCP photo), bento hover, Gift Finder FLIP,
   sticky A to Z bar, Brudergarten night mode, gallery on a fixed grid with View Transitions, editorial story with a
   timeline, ticket-style events, carousel with fades, snap, buttons and progress, FAQ side card, footer directions card
   with a click-to-load map. Back to top lives in the gutter on desktop and inside the quick bar on phones.
6. **Performance.** Cut hydration: fewer client components, no scroll listeners, `content-visibility` below the fold.
7. **SEO.** Sub-pages for shops, eat and drink, Brudergarten, events and selling, each with its own H1, copy from known
   facts and internal links. Robots from env plus an `X-Robots-Tag: noindex` header on any `*.vercel.app` host.
   Organization, WebSite and Event JSON-LD; sitemap lists every page.
8. **QA gate.** Screenshots at seven widths, scroll-through, keyboard, reduced motion, mocked times, string search,
   Lighthouse on the preview.

No motion library and no Lenis: CSS and a few lines of Web Animations cover the motion, and native scrolling keeps anchors,
keyboard scrolling and INP untouched.
