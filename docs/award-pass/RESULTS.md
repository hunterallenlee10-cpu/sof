# Award pass: results

Branch `claude/quirky-franklin-whwpc2`. Nothing is merged to `main` or promoted to production; that waits for Hunter's OK.

## Before and after

Lighthouse 12, simulated mobile throttling, home page. "Before" is the live site (sof-market.vercel.app, 6 Dec 2026).
"After, preview" is this branch's Vercel preview, same tool and settings. "After, local" is `next start` in the build container.
Mobile scores swing about ±5 run to run in this container, so the local mobile figure is the median of several runs.

| | Before | After, preview | After, local |
|---|---|---|---|
| Performance, mobile | 76 | 80 to 83 | 80 (76 to 86) |
| Performance, desktop | 100 | 99 | 100 |
| Accessibility (all 7 pages) | 100 (home) | 100 | 100 |
| Best practices | 100 | 100 | 100 |
| SEO | 69 (noindex) | 61 (noindex by design; Lighthouse reads robots.txt without the preview login, so it gets the login redirect) | 100 on all 7 pages in a live-mode build |
| LCP, mobile | 2.8 s | 2.9 to 3.0 s | 3.2 to 3.8 s |
| CLS | 0 | 0 | 0 |
| TBT, mobile | 800 ms | 490 to 590 ms | 300 to 410 ms |
| Initial weight, mobile | 346 KB | 525 KB | 559 KB (target < 900 KB) |
| JS, mobile | 170 KB | 179 KB | 174 KB |
| Empty alt attributes | 11 | 0 | 0 |
| "placeholder" / "coming soon" / "sample" on page | all three | none | none |
| Console errors | 0 | 0 | 0 |
| Pages | 2 | 7 | 7 |
| /visit, mobile Performance | not a page before | 93 to 94 (LCP 2.6 s) | 86 |

Playwright audit, after: 7 pages × 7 widths (375 to 1920) = 49 runs with 0 console errors, 0 failed requests,
0 empty alts, 0 truncated (ellipsis) elements, 0 horizontal overflow, 0 placeholder strings, exactly one H1 per page.

Screenshots: `before/` and `after/` (home and /visit at 390 and 1440). After screenshots pin the clock to
Sunday 6 Dec 2026, 2 PM New York (`?now=`).

## Mocked times (New York and Tokyo device clocks give identical results)

| Moment | Hero tag | Brudergarten pill | Today's row |
|---|---|---|---|
| Mon noon | Closed today / Opens tomorrow 10 AM | Taps open tomorrow at 4 PM | Monday |
| Tue 9:59 AM | Open today / 10 AM to 7 PM | Taps open today at 4 PM | Tuesday |
| Tue 10:00 AM | Open now / until 7 PM | Taps open today at 4 PM | Tuesday |
| Fri night 12:30 AM (Sat) | Open today / 10 AM to 7 PM | Pouring now until 1 AM | Saturday |
| Sat 1:00 AM (Sun) | Open today / 11 AM to 5 PM | Taps open today at 11 AM | Sunday |
| Sun 5:01 PM | Closed now / Opens Tuesday 10 AM | Pouring now until 7 PM | Sunday |
| Dec 25 | Christmas card shows "Merry Christmas" | | |
| Dec 26 | Christmas card steps aside; weekly events lead | | |

The same cases, plus DST and an empty or filled closures list, are unit tests in `lib/live.test.ts` (40 passing).

## Needs from owner

Nothing below is guessed on the site. Where it is missing, the design works around the gap.

1. **Real reviews with permission** (Google or Facebook). The site quotes none; it leads with the 92% stat and links to Facebook.
2. **A fresh "92% of 28" figure** before launch (recorded 11 Nov 2026).
3. **Photos**: Juice Buzz, Reflexology with Ruth, and the self-care shops. Designed brand tiles stand in until then.
4. **Bowl 29 photo**: confirm the ramen bowl is theirs. It is captioned "From the market's kitchens" until confirmed.
5. **Clean photos without overlays**: the current files had shop names and SOF|MARKET marks burned in. They are cropped
   now, which costs some framing; uncropped originals would let the photos breathe.
6. **The full shop list** (79 listed of 90+) and confirmation of the Gift Finder category tags.
7. **Holiday closures**, including Christmas Day (a Friday in 2026). The site currently shows normal Friday hours on Dec 25.
   Add dates to `HOLIDAY_CLOSURES` in `lib/hours.ts`; the live text, hours tables and JSON-LD all follow.
8. **Parking and accessibility details** (step-free entry, lift to the second floor, restrooms). Left off until confirmed.
9. **Pet policy.**
10. **Karaoke start time** (trivia is 7 to 9 PM; karaoke has a day but no time).
11. **Botanic ordering link** and **service booking links** (barbershop, tattoo, music lessons, reflexology).
12. **Brudergarten private-event contact** (enquiries go to the general inbox for now).
13. **Vendor reply timing**, and how many spaces are open.
14. **Production domain**. Indexing turns on only with `NEXT_PUBLIC_SITE_MODE=live` plus a real `NEXT_PUBLIC_SITE_URL`.
15. **Whether (240) 309-4067 takes texts.**

## Not done, and why

- **Mobile Performance 95+ and mobile LCP under 1.8 s: not reached.** The page carries every original section plus a 79-shop
  directory and a 16-photo gallery, so its HTML is about 650 KB before compression (half is the React Server Components payload
  that duplicates it). Under Lighthouse's 4× CPU throttle, parsing that delays the hero paint. Taking the LCP photo out of the
  load animation, adding content-visibility and trimming srcsets brought it from 72 to about 80 locally. Reaching 95 would need
  a product decision: move the full directory and gallery to /shops and a gallery page and keep previews on the home page.
  **Decision for Hunter.**
- **Desktop Performance 99+**: met (100).
- **JS below ~178 KB**: met locally (174 KB); the preview measures 179 KB, about 1 KB over. The interactive sections (Gift Finder, directory, gallery, planner) are
  client components. The planner modal is lazy.
- **Lenis**: skipped, as the brief allows. Native scrolling, CSS scroll-driven animations and View Transitions instead.
- **SEO 100 on the preview**: not possible by design. Previews are noindex. A live-mode build scores 100 on all 7 pages.

## Proposed generated imagery (not made; needs Hunter's OK)

None is required. If wanted: an illustrated map of Duke Street for the directions card, or a short muted loop of the porch
string lights at dusk for the Brudergarten header. Real photos from the owner (items 3 and 5 above) would be better than either.
