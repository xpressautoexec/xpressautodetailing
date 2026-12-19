# Xpress Auto Detailing

Mobile detailing site (Calgary, AB). React 18 + TS + Vite 5 + Tailwind v3 + shadcn/ui,
React Router v6 (lazy), Lucide icons, Supabase (Lovable Cloud) + Resend.
Build: `npm run build` = client build + SSR build of `src/entry-server.tsx` +
`node scripts/prerender.mjs`. All three must pass. Lint: `npm run lint`.

## Rules

1. Prices/service names live in `src/data/pricing.ts`, copy in `src/data/copy.ts`.
   Never hardcode them in pages — duplicated prices have already drifted.
2. New route → add to `ROUTES` in `scripts/prerender.mjs`. A route rendering
   `<Navigate>` must stay out of `ROUTES` (empty HTML fails the build); keep the
   runtime redirect in `src/App.tsx`.
3. Never edit auto-gen: `src/integrations/supabase/{client,types}.ts`,
   `previewAuthStorage.ts`, `.env`, `supabase/config.toml`.
4. No emojis (Lucide only). Banned terms: "Money-Back Guarantee", "Trained &
   Certified", "Fully Insured", "Eco-Friendly". No "X, not Y" contrast copy ("years, not a season",
   "extracted, not just vacuumed", "X instead of Y" used the same way): state the benefit plainly.
5. No hardcoded color utilities (`text-white`, `bg-[#...]`) — use tokens in
   `src/index.css` (`--brand-dark`, `--brand-blue`, `--primary`) and shadcn variants.
6. Roles: separate `user_roles` table + `security definer` `has_role()`, never a
   column on profiles. Every new public table needs `GRANT`s + RLS in the same migration.
7. Visual system (main site, `.main-site` in index.css; /lp keeps the legacy theme): LLumar-style.
   White base, warm `bg-tint` surface, deep-navy `--ink` headlines, bright logo blue `--primary` for
   rules/icons, darker `--action` blue for white-labelled pill buttons, `--dark` for the "WHY ___" band.
   Display headings Unbounded uppercase (`llumar-hero-title`, `display-xl`, `why-title`), body Sofia Sans.
   Heroes = `<ServicePageHero />` (shaped `slanted-photo`); mega menu data in `src/data/navigation.ts`;
   `<WhyBand />` (data in `src/data/why.ts`) on service hubs; brand pages via `<BrandProductPage />` +
   `src/data/brand-pages.tsx`. Authorized installer: SunTek, CARPRO (System X dropped; Gtechniq and LLumar hidden for now; /…/llumar routes redirect to SunTek).
   CTA hierarchy (Dec 2026 funnel): each page has ONE primary action from `<PrimaryCta />`
   (src/components/site/PrimaryCta.tsx): "Book now" on bookable service pages, "Find your package"
   (finder sheet, `useFinder()` in src/lib/finderSheet.tsx; scrolls to #price on /) on general pages, and the
   page's quote action on quoted pages (fleet, RV, marine, lease return, training, contact/quote).
   Call is the outlined secondary; "Get a quote" is a quiet text link. Package cards lead with "Book now"
   (hub popup with service + size preselected). The finder never opens booking: it sends the visitor to
   the highlighted package (?size=&pkg=#pkg-id) to review first.
   Leads: `<QuoteForm />` (in `<QuoteSection />`, above the FAQ on service/landing pages, on / and /quote)
   writes `quote_requests` + photos in the private `quote-photos` bucket; trigger -> `notify-quote` emails
   support@. "Book online" (hub popup) on pricing cards; general booking links open the hub sidebar.
   Job receipts: `jobs` table (seed copy in src/data/jobs.ts), photos = asset path or https URL.
   "Next openings" strip under service heroes reads `next_openings` (hidden when none upcoming).
   Shared pieces: <WalkaroundGuarantee />, <CrewSection /> (CREW in data/season.ts), <Lightbox />, <ScrollRail />.
   Paid-ad landing pages live in src/pages/lp (routes /lp/*): <LpShell /> (noindex, logo + phone, no nav),
   blocks in components/lp. Keep them out of the sitemap. One CTA type per page.
   Brand system: src/data/brand.ts (named programs with TM on first mention, CTA wording, STATS,
   Xpress Process 01-06, warranty/care text, B2B testimonials) and src/config/site.ts
   (IS_3M_CERTIFIED gates every 3M certification/warranty claim; SEASON). CTA wording is fixed:
   Get a quote / Call 587-500-4523 / Book online / Request a yard walk / Book a free assessment.
   Quote forms carry `data-quote-form`; the mobile bar (mounted by `Footer`, portaled to <body>): icon-only call +
   the page's primary action; hidden while the booking window, finder sheet or 3-minute offer is open.
8. Keep it uncluttered: no new popups/toasts/floating widgets without asking. The only timed prompt is
   `<TimedOffer />` (3 minutes of active time, then timing -> first name -> WEB5 booking with prefill);
   one overlay at a time (src/lib/visit.ts). The hub kit's floating button is off (data-scroll-trigger="0").
   Online booking needs 24 hours (hub). Xpress Detail = phone-only rush option for detailing packages only
   (XPRESS_DETAIL in pricing.ts, copy in XPRESS_DETAIL_COPY): +$50, crew within 3 hours, waived if late.
   Mobile-first.

## Blog

- Time-limited promotions keep prices in pricing.ts and copy in copy.ts, share a client-clock hook, and use isolated seasonal tokens so expiration and styling stay consistent across page, banner and navigation.

Posts are JSON files in `src/content/blog/<slug>.json` (schema in `src/data/blog.ts`). Adding a
file is all it takes: page, /blog card, prerender and sitemap entry are automatic. No prices,
invented stats, testimonials or case studies in posts; link to the service page instead.

## Layout

`src/App.tsx` routes + `ScrollToTop` + legacy redirects. `src/pages/` route pages
(`Detailing.tsx` reads `?tab=`, `MonthlyPlan.tsx` = Xpress Pass).
`src/components/`: `HeroSection`, `ConcernFinder` (booking card), `AutoBreadcrumbs`,
`AutoPackages`/`AddOnList`, `SEO.tsx` (meta + JSON-LD).
Nav order: Car Detailing, Ceramic & PPF, RV & Trailer, Fleet, Reviews, More (Xpress Pass, Headlights,
Windshield Film, Marine, Gallery, Training, Gift Cards, Blog). Header: phone (wide screens) + one primary pill (`<PrimaryCta />`).
Window tint lives at `/window-tint` (+ `/llumar`, `/suntek`).

Phone 587-500-4523 · support@xpressautodetail.ca · Calgary, Airdrie, Chestermere,
Cochrane, Okotoks, Rocky View County.

## Booking

Standard booking → Xpress Hub (HUB_BOOKING_ORIGIN in src/data/pricing.ts; null sends every link back to its Fieldd key).
- The hub embed kit loads once in index.html (sidebar default; its floating button is turned off).
- Booking links: `bookingHref("<group>:<id>", fielddKey, { source, size, promo })` + `<BookLink mode>` or
  `bookLinkProps(href, mode)` (src/lib/bookLink.ts). Real `<a href>` to hub /book as the no-JS fallback, plus
  data-xpress-book="popup|sidebar" and data-service/size/promo/pass. Popup = package and price cards; sidebar = hero,
  closing band, nav. Inline frame: `<HubBookingInline />` (/detailing #book).
- New package → add its hub service to HUB_SERVICE (label slug, or id when two labels slug the same) or to FIELDD_KEEP.
  src/test/hub-booking.test.ts checks every package against src/test/fixtures/hub-catalog.json (refresh from
  <hub>/api/public/catalog when the hub catalog changes).
- Package cards carry packageTrackProps (data-xpress-package, data-package-name, data-package-price).
- book_click (index.html) on hub buttons; the Ads Book conversion fires once per confirmed booking (xpress:booked event).
