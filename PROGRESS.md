# Progress: what has been done so far

Last updated: 2026-11-16

## Stage 1: Discovery and design direction. Done
- Reviewed the client information form, the Dribbble reference ("AI Financial Intelligence Website"), 7 reference screenshots and a screen recording.
- Decided: hybrid design (light editorial base plus soft purple dark sections), friendly and approachable tone, English and Tamil with a toggle.
- Goals set: calls for insurance and property, leads through WhatsApp or forms, plus a chatbot.
- Added an Admin stage (Stage 5) and a Chatbot stage (Stage 7) to the plan.
- Built a plan spreadsheet with three tabs: Build Stages, Tech Stack, Client Inputs.
- Built an animated home page design on a design canvas, with a working English/Tamil toggle, orbiting logos, mobile layout and glowing placeholders.

## Stage 2: Project setup and design system. Done
- Next.js 16 project with TypeScript and Tailwind CSS 4.
- Design tokens: colours, fonts (Space Grotesk, Inter, Noto Sans Tamil), glowing placeholder tags, sheen button.
- Language routing: `/en` and `/ta`, JSON dictionaries, `proxy.ts` redirects by browser language, toggle keeps the same page.
- Components: Button, PlaceholderTag, Marquee, Navbar with mobile menu, Footer, LanguageToggle, OrbitHero.
- Orbiting logos: icon badges on an inner ring, insurer name badges (LIC, Star Health, IFFCO-Tokio, HDFC) on an outer ring turning the other way. Sized in container units so it scales to phones. Stops for reduced motion.
- Checks: lint clean, production build passes, `/en` and `/ta` serve correctly, desktop English and mobile Tamil screenshots reviewed.
- Pushed to GitHub: https://github.com/Indra9078/subramaniam_insurance

## Stage 3: Home page (done, 2026-11-16)
- Full home page at `/en` and `/ta`: hero with orbiting logos, insurer band, Insurance and Real estate cards plus call back, WhatsApp and chat tiles, how it works, "why people trust me" with animated chat preview, featured properties, testimonials, FAQ accordion, contact section, footer.
- Sections live in `components/home/`. Every missing detail (phone, address, hours, stats, story, listings, testimonials, FAQ answers, IRDAI number) is a glowing placeholder tag.
- The contact form is layout only. Sending is connected in Stage 6. The chat preview is an animation, the real chatbot is Stage 7.
- The old design-system preview moved to `/en/design` and `/ta/design`.
- Checks: lint clean, production build passes, both languages serve, desktop and mobile screenshots reviewed (English and Tamil).
- The `/privacy` and `/terms` pages were added in Stage 4.

## Stage 4: Inner pages (done, 2026-11-16)
- New pages, each in English and Tamil: `/about`, `/insurance`, `/insurance/health`, `/insurance/life`, `/insurance/vehicle`, `/insurance/corporate`, `/real-estate`, `/real-estate/[id]`, `/faq`, `/contact`, `/privacy`, `/terms`. All 52 inner page versions are prerendered at build time.
- Shared pieces: `PageHeader` (purple band with navbar and breadcrumb), `CtaBand` (call, WhatsApp, call back), `FaqList` (accordion, used on home, FAQ and product pages), `ListingCard` and `ListingBrowser` (type and location filters), `LegalPage`.
- The navbar and footer now link to the real pages and highlight the current one. The home page links to the full FAQ and to all listings.
- Data files: `lib/site.ts` (phone, WhatsApp, email, all dummy), `lib/products.ts` (which insurer offers which product), `lib/listings.ts` (6 sample listings with English and Tamil fields, the same shape planned for the Stage 5 Supabase table).
- Each page has its own title and description in both languages (`lib/meta.ts`, title template in the layout).
- Dummy details as agreed: phone `+91 00000 00000`, email `hello@example.com`, sample listings with `[00,00,000]` prices, draft FAQ answers, draft privacy and terms text. Every one of them is a glowing placeholder. `PlaceholderTag` has a new `block` option for whole sentences and paragraphs.
- Checks: lint clean, production build passes, all pages tested in `/en` and `/ta` at 1440px and 390px (no horizontal scroll, no console errors), listing filters, mobile menu and language toggle tested in the browser.

## Stage 5: Admin page (done, 2026-11-16)
- Supabase project connected (URL and publishable key in `.env.local` and Vercel). No service-role key is used anywhere.
- Database: `supabase/migrations/0001_admin.sql` creates `admins`, `listings`, `listing_photos`, `testimonials`, `faqs`, `leads`, row level security and the public `listing-photos` bucket (5 MB, JPEG/PNG/WebP). Visitors can only read published content. Only emails in `admins` can write or read leads. The database refuses to publish a testimonial without written permission and a date.
- `supabase/seed.sql` holds 6 sample listings and 19 draft FAQs, all marked `is_sample` (they glow as placeholders). Saving an item in the admin marks it real.
- Admin at `/admin` (English only, noindex): login, dashboard (warns while samples are live), listings with photo upload (resized in the browser, reorder, cover), testimonials, FAQs by category with "show on home", leads with status, notes and CSV export (formula-safe).
- Security: `proxy.ts` refreshes the session and sends logged-out visitors to the login page. Every admin page, server action and the CSV route checks the session and the admins list again on the server (`lib/admin/auth.ts`).
- Public site: listings, FAQs (home, FAQ page, product pages) and testimonials read from Supabase through cached functions (`lib/data.ts`). Admin saves call `updateTag`, so changes show at once. Empty tables show friendly "coming soon" messages. FAQ content moved out of the dictionaries into the database.
- Listing URLs are now `/real-estate/[slug]`.
- Client contact details are live: phone and WhatsApp +91 97879 20117, email subramaniam9757@gmail.com. Address and hours are still placeholders.
- Checks: lint clean, production build passes, admin redirects to login, wrong password message works, admin pages send `X-Robots-Tag: noindex`, public pages checked in `/en` and `/ta` at 1440px and 390px with an empty database. Visitors cannot read leads or admins (checked).
- End-to-end admin test passed (automated browser test against the live Supabase project, admin account indrajitksofficial@gmail.com, all test data removed afterwards): login, sample warning, draft listing hidden from the public, upload of 2 photos (2400x1800 shrunk to a 32 KB JPEG), reorder, publish and feature, listing shown on EN and TA pages, home and detail page, empty title rejected, FAQ create, edit and delete (home and Tamil FAQ page), testimonial refused without permission then published and removed, leads page and CSV export, listing delete removes its photo files, logout, admin and CSV blocked when logged out.
- Fixes from the test: admin forms keep what was typed when a save is refused (React 19 resets forms by default). Removed or unpublished listings show a friendly "no longer listed" page (noindex) instead of a cached 404 that did not refresh. Admin pages no longer log "Date.now() while prerendering" (`connection()` before the session client). Listing saves and photo changes also refresh the listing pages by path.
- Known behaviour: after a listing changes, the very first visitor to that listing's page can see the previous version once while Next rebuilds it in the background; the next visit is fresh.
- Admin accounts: subramaniam9757@gmail.com (client) and indrajitksofficial@gmail.com (owner). Change the owner password, since it was shared in the build chat.
- Write-blocking for anonymous visitors was not probed live (to avoid writing to the production database). It is enforced by the row level security in the migration.
- Local note: in this cloud sandbox, build and start need `NODE_USE_ENV_PROXY=1` so Node can reach Supabase through the proxy. Not needed on Vercel or a normal machine.

## Stage 6: Lead capture (done, 2026-11-16)
- `supabase/migrations/0002_leads.sql`: the `submit_lead()` database function is the only way visitors can add a lead. It validates name, Indian mobile number, email and consent, and allows 5 enquiries per hour per device (hashed IP, raw IP never stored) and 3 per hour per phone number. New columns: product, listing, answers (`details`), consent version and time.
- Forms (`components/forms/LeadForm.tsx`, English and Tamil): call back (home and contact page), insurance enquiry on each product page with the agreed fields (health, life, vehicle, corporate), property enquiry on each listing. Consent wording links to the privacy policy. A hidden trap field and a 3-second timing check stop bots (they see a thank-you, nothing is saved). Fields are kept when a submission is refused. The thank-you message names the chosen call time and offers WhatsApp.
- Email alert to subramaniam9757@gmail.com through Resend, sent after the visitor gets the reply (`after()`), with tap-to-call and WhatsApp buttons and a link to the admin. The lead is always saved first; a failed email is only logged.
- WhatsApp: a typed-in message for each page (general, product, listing with link). Phone action bar (Call, WhatsApp, Enquire) on every public page on phones, floating WhatsApp button on larger screens. Footer shows phone and email.
- Admin leads: product, property, answers, WhatsApp button, delete button. CSV includes the new columns.
- Privacy policy names Supabase and Resend and says leads are kept only as long as needed (the owner deletes them by hand).
- Checks: lint clean, build passes. End-to-end browser test against the live database: invalid phone and missing consent refused with input kept, English call back, Tamil vehicle form, property form, honeypot and fast bots not saved, 4th enquiry from one phone blocked, WhatsApp texts per page, action bar on phones and floating button on desktop, leads and answers in the admin and CSV, delete works. One real alert email accepted by Resend. All test leads deleted. No horizontal scroll on the changed pages at 390px and 1440px in English and Tamil.
- Vercel needs `RESEND_API_KEY` (set by the owner). Optional: `NEXT_PUBLIC_SITE_URL` (links in WhatsApp messages and emails; otherwise Vercel's production URL), `LEAD_ALERT_TO`, `LEAD_ALERT_FROM`, `LEAD_HASH_SALT`.

## Stage 7: Guided assistant (done, 2026-11-16)
- Decision: no AI for now (cost and compliance). Built "Subramaniam's Helper", a free menu-driven assistant. The name stays in English; all menus and answers are in English or Tamil to match the page. It is built so AI can be added later without redoing the widget.
- Every public page: "Need help?" button (above the phone action bar on mobile, above the WhatsApp button on desktop). Full-screen panel on phones, side panel on desktop. Home "Try the assistant" button replaces the fake input in the chat preview.
- Paths: each insurance product (what it covers, who it is for, documents, real FAQs from the database, call back, full page), property (by type with counts, then by area, up to 3 cards with View and WhatsApp enquiry, sell or rent), claims help (general steps shown as a glowing draft until the client approves), talk to Mr. Subramaniam. Every answer offers Call, WhatsApp (topic typed in) and Request a call back (Stage 6 form inside the chat, lead saved with Source: Assistant).
- Keyword search over topics and FAQ questions in English, Tamil and Tanglish (word-start matching for Tamil endings; FAQ answers count half). No match shows the contact options.
- Content comes only from the dictionaries and the database through `/api/assistant` (cached). Sample listings and FAQs show as glowing placeholders, like the rest of the site. The panel's code and data load only when opened; the conversation is kept between pages (session storage).
- Accessibility: dialog with focus moved in on open and back to the button on close or Escape, newest answer focused, typing pause skipped for reduced motion, 44px+ tap targets.
- Usage counts (`supabase/migrations/0003_assistant.sql`): anonymous opens, topics, contact taps and searches; search text kept only when nothing matched, without digits. Admin dashboard shows "Assistant, last 30 days": opens, contact taps, top topics, searches with no answer. Privacy policy mentions the anonymous counts.
- Checks: lint clean, build passes, browser test of every path in English and Tamil on phone and desktop (search, back, start over, call back inside the chat, property cards, navigation, persistence, Escape focus, reduced motion, no horizontal scroll, no page errors), usage counts appear on the dashboard. Fixed during testing: Back flicker, Escape focus, a false search match, panel header scrolling away on phones. Test leads and test usage events deleted.

## Stage 8: Polish, speed, accessibility and SEO (done, 2026-11-17)
- SEO: every page has a canonical URL and English/Tamil/x-default alternates (`lib/meta.ts`), `sitemap.xml` (all pages in both languages plus real published listings), `robots.txt`, structured data (insurance agency and real-estate agent on every page; breadcrumbs; real listings; approved FAQs only, never samples). Uses `NEXT_PUBLIC_SITE_URL`, or the Vercel production URL until the domain exists.
- Hidden from search engines until launch: every page is noindex and robots.txt blocks crawling unless `SITE_INDEXING=on` (to be set in Stage 9). Lighthouse SEO shows 66 because of this; it returns to normal when switched on.
- Link previews: a branded 1200x630 image for every page type (`lib/og.tsx` + `opengraph-image.tsx` files). The image renderer cannot shape Tamil script, so preview images use the English title on both languages; the Tamil page's own title and description still show in Tamil in WhatsApp.
- Branded bilingual 404 page (`app/global-not-found.tsx` for unknown URLs, `app/[lang]/not-found.tsx`) and a friendly error page (`app/[lang]/error.tsx`). The old `/design` preview page and unused text keys are removed (en and ta both have 355 keys).
- Temporary "AS" monogram icons (favicon, app icon, phone home-screen icon, web manifest) until the logo is designed. Logo concepts kept in `design/logo/` for later.
- Security headers on every response: nosniff, referrer policy, no framing (X-Frame-Options and CSP frame-ancestors), permissions policy, HSTS.
- Accessibility: skip-to-content link (both languages), visible focus ring, all page content inside landmarks (main wraps headers and content; assistant in its own region), single h1 per page. Orange accent darkened from #C94312 to #BA3C0F so text passes 4.5:1 on every background. axe (WCAG 2.1 AA + best practice): 0 violations on 43 page views (20 pages x phone and desktop, assistant open, admin login).
- Speed: fonts moved to next/font (preloaded, size-matched fallback, only the weights used; Tamil font limited to Tamil characters and `display: optional`); orbit hero CSS only on the home page; glowing placeholder tags animate opacity on a separate layer instead of repainting shadows. Layout shift is now 0 on every page tested (was 0.13 on /ta).
- Lighthouse (phone, simulated slow 4G), before → after, performance / accessibility / best practices: /en 90/96/100 → 89–91/100/100, /ta 85/96/100 → 83–89/100/100, /en/insurance/health 93/100/100 → 88–94/100/100, /en/real-estate 94 → 93, /ta/contact 90 → 88–91. Scores vary a few points between runs. In the observed browser run the main heading paints with the first paint (about 0.25 s locally); the simulated 3.3 s LCP comes from Lighthouse assuming the heading waits for all JavaScript on a slow connection.
- Scroll animations: sections and cards fade up as they enter the screen (`components/ui/Reveal.tsx`). Content already on screen is never hidden, nothing shifts, reduced motion shows everything, and without JavaScript everything is visible. Checked: no section left hidden after scrolling.
- Reports: `docs/tamil-review.csv` (467 strings with English source and columns for the reviewer) and `docs/PLACEHOLDERS.md` (25 items still to supply or approve, with where each appears and how to replace it). The Google Sheet version needs an empty sheet shared by the owner (no Google Drive connector in this session to create one).

## Stage 9: Update and iterate (batch 1, 2026-11-17)
Twelve client changes built and deployed together. Everything works before the new database file is run (plans fall back to built-in samples, account pages show a friendly notice), but visitor accounts, property submissions, plan requests and the new admin pages need `supabase/migrations/0004_products_accounts.sql` (and optionally `supabase/seed_products.sql`) to be run in the Supabase SQL editor, plus two Supabase Authentication settings (see README).
1. Hero backdrop: a blurred insurance and real-estate scene (skyline, houses, shield, umbrella) baked into `public/images/hero-bg.jpg` (and a small version behind inner-page headers). It is an illustration; drop a real photo at the same path to replace it.
2. Orbit globe: outer ring LIC, Tata AIA Life Insurance, Star Health Insurance, IFFCO-Tokio Vehicle Insurance, United India Vehicle Insurance, HDFC Life Insurance; inner ring Property Selling, Property Buying, Consulting. Both rings turn together (spacing never changes; checked every angle at 7 widths). On very small phones the service names show under the globe. "United Vehicle Insurance" was read as United India Insurance (the public-sector insurer): confirm. Insurer lists on the marquee, About and plan pages use the official names. Logos still need each company's permission.
3. Assistant renamed Vinu (English name on both languages, greeting introduces Vinu).
4. How it works: the dangling dashed line is gone; dashes now only connect step to step.
5. Years of experience, families served and claims assisted moved into the hero (still placeholders until real numbers arrive; they stay on About too).
6. Insurance plans: plan cards (category filter) on /insurance with 8 sample plans, a plan page (`/insurance/plans/[slug]`), and Admin > Plans (add, edit, publish, order, feature, delete, upload an image). Plans without an image get a drawn cover per category. Plans live in the database (`insurance_products`, bucket `product-images`).
7. Property listing by visitors: "List my property" on Real estate. Visitors submit through their account; the listing is hidden (pending) until the admin approves it in Admin > Listings (filter "Pending approval", Approve or Reject with a note). Visitor input is forced to pending, not featured, owned by them, by a database trigger, whatever they send.
8. Visitor accounts (`/en/account`, `/ta/account`): sign up and log in (email and password), edit details, see and edit their pending or rejected listings with photos, request a plan and follow its status and the advisor's note. Admin > Requests lists requests with the visitor's contact, status and note. The client gets an email for each new plan request and property submission.
9. About: praise section (real testimonials from the admin; six glowing placeholders until real ones exist, nothing invented).
10. The separate FAQ page is removed (old links redirect to the home page). FAQs now sit at the bottom of each page for its topic (home, About, Contact, Insurance, each category and plan page, Real estate, each listing), managed under Admin > FAQs by category.
11. Admin dashboard: KPI tiles with change and sparklines, "needs attention", recent activity, daily enquiries chart (hover, keyboard and table view), ranked bars, lead follow-up and language splits, plan and property stats, Vinu stats, 7/30/90-day range. Charts follow the data-viz method; the orange/violet/aqua order passed the colour validator (aqua needs the labels and table view it has).
12. Admin theme: sunset orange (gradient header with a sun, warm cream background, same layout and components).
- Checks: lint clean, build passes, 61 database access-rule checks pass (local Postgres test of migrations 0001-0004: visitors cannot approve, feature or edit others' listings, cannot touch status, cannot read other people's data or leads), axe 0 violations on public pages (both languages, phone and desktop) and all admin pages, no horizontal scroll, account validation and login flow tested against the live project, dashboard tested with temporary leads (deleted).
- Bugs found and fixed while building: scroll-reveal left streamed-in content invisible (now observes new content), orbit captions colliding with insurer badges, white text contrast on chart segments, long error messages overflowing on phones.
- End-to-end test against the live project (2026-12-03, after the SQL was run and sign-ups enabled): 25 checks passed. Real sign-up with profile saved from the form, duplicate email refused, plan request sent and a second one for the same plan refused, property submitted and kept hidden while pending, 2 photos uploaded, admin saw it under Pending approval with the owner's contact, approved it and it went live with photos, visitor saw "Live on the site" and could no longer edit, admin updated a request and the visitor saw the status and note (also in Tamil), plan image upload and removal, dashboard counts updated. All test listings, photos and requests were deleted; the test account `e2e-test-...@example.com` must be deleted in Supabase Authentication > Users (the site cannot delete auth users). The 8 sample plans were loaded through the admin account. Supabase has "Confirm email" off for now (turn on before launch).

## Stage 9: batch 2, frosted-glass UI (2026-12-03)
- iPhone-style frosted glass on buttons and tabs across the public site and the admin: `gb` buttons (ember, dark, green, clear, frost), `seg` segmented tabs (language toggle, main nav, plan filters, log in / create account, admin nav and list filters), `glass-panel` surfaces (mobile menu, assistant, dock). Existing pill buttons are restyled by CSS so nothing was left flat.
- Phones: a floating glass dock (Call, WhatsApp, Enquire, Vinu) replaces the flat bottom bar; the assistant opens as a bottom sheet; the floating "Need help?" button shows on tablets and up only.
- Automatic sizing: touch size `--tap` grows on touch screens (48 to 56 px), blur is lighter on phones, safe-area insets respected, `dvh` for the sheet. No manual size control (as chosen).
- Fallbacks: solid frosted look without `backdrop-filter`, `prefers-reduced-transparency`, and `forced-colors`.
- Checked: lint, types, build; EN and TA at phone and desktop widths (no horizontal overflow); axe on public pages (no violations). Not checked here: admin pages visually (needs the admin login, password is not kept in the environment). Please look at /admin on a phone.

## Stage 9: batch 3 (2026-12-03)
- Account is now an icon-only glass button at the top right of the header (all pages, label for screen readers), no longer in the main tabs.
- Phone header compacted (smaller logo, tighter language toggle, 44 px icons) so nothing is clipped down to 320 px.
- Every card is frosted glass: white cards, pastel tiles (insurance categories, contact, real estate, home bento), dark cards, chips and the orbit pills.
- Glass buttons are softer and more translucent (lower contrast edges, rings and shadows); text stays at 4.5:1 or better.

## Stage 9: batch 4 (2026-12-03)
- Real working hours added (Mon–Sat 9 AM–6 PM, Sun 10 AM–5 PM) in the home contact block, the Contact page (day-by-day card) and the assistant.
- Contact page now has a live Google map of the office plus an "Open in Google Maps" button; the Visit card links to the map. The written address is now real (Opp. Kanna Tiles Mart, near Indian Oil petrol bunk, Mettupalayam Main Road); its Tamil wording is mine and needs the native-speaker review.

## Stage 9: batch 5 (2026-12-03)
- Words no longer split inside cards: removed `break-all` (it was cutting the new address), added safe wrapping rules, balanced headings, non-breaking times in the hours, and smaller Tamil headings on phones. A script checked 9 pages at 4 widths in EN and TA; only natural hyphen wraps remain.
- Plan catalogue: 27 real plans added through the admin account (9 health, 13 life, 3 vehicle, 2 group), each with English and Tamil text and its own illustration. The 8 sample plans were removed. Sources: Star Health, Tata AIA, HDFC Life, LIC (brochures), IFFCO-Tokio sites; United India from public documents and listings because its site blocks automated reading.
- Copy of the plan data: `docs/insurer-plans.json`. Environment network allowlist now includes the insurer sites (can be removed).
- Tamil plan text is my translation and needs the native-speaker review.

## Open items and risks

- Tamil text is my translation. A native speaker must review it before launch.
- Logo badges are plain text. Real logos need permission from LIC, Star Health, IFFCO-Tokio and HDFC.
- HDFC was not in the client form. Confirm which HDFC product he sells, or remove it.
- Client details still missing (see "Information still needed" in PLAN.md). All such content is shown as glowing placeholders.
- Star Health and LIC marketing approval must be confirmed in writing before launch.
- Optional later: switch the assistant to AI (Claude Haiku 5.5 is the low-cost option, about $1 per 1,000 replies). Needs a pay-per-use Anthropic API key.
- Claims help steps in the assistant are a draft; the client must approve them.
- Product pages use general wording only, with a "subject to policy terms" note. Star Health and LIC should approve this wording before launch.
- Which insurer the vehicle code is with, and whether corporate and group cover is sold, are still to confirm (shown as placeholders on those pages).
- FAQ answers, privacy policy and terms are drafts. The client (or a lawyer for the legal text) must approve them.
- The new Tamil text (about 450 lines) needs the native-speaker review.
- Alerts come from onboarding@resend.dev until the client's domain is verified in Resend (Stage 9). Mark the first alert as 'Not spam'.
- Supabase dashboard: Authentication > Sign In / Providers > turn ON "Allow new users to sign up" (reverses the earlier advice, needed for visitor accounts). Set URL Configuration: Site URL = the website address, and add `<website address>/auth/callback` to Redirect URLs. Decide whether to keep "Confirm email" on (recommended) and note Supabase's built-in email sender is limited to a few emails an hour; a custom SMTP (for example Resend) is better before launch.
- Visitor accounts expose new public write paths (accounts, listings, photos). Rate limits and database rules are in place; the planned security stage (10) reviews them in depth.
- Sample listings and FAQs from `supabase/seed.sql` are live and glow as placeholders. Replace them with real content from the admin before launch.
- Supabase free projects pause after about a week without activity. Upgrade or keep traffic flowing after launch.
- Confirm in the Supabase dashboard that "Allow new users to sign up" is off.
- An unknown product URL shows the branded 404 with status 200 (Next streams it); it is marked noindex.
- Logo still to be designed (after development). Temporary monogram icons are in place.
- Link preview images are English-only (Tamil shaping limitation of the image renderer).

## Links
- Plan sheet: https://claude.ai/artifact/9mJ7HSBqCNtZyZCcJFsRDJ
- Home page design canvas: https://claude.ai/artifact/N38mQMDiY7wQEcRG1tyHTf
- Repo: https://github.com/Indra9078/subramaniam_insurance

### Stage 9, batch 6 (back buttons, category plans, Star Health)
- Glass `BackButton` on every inner public/account page (in `PageHeader`) and on admin sub-pages (in `AdminShell`); goes to the previous page on this site, else the parent section.
- Insurance category pages (`/insurance/health|life|vehicle|corporate`) now list that category's plans, with Insurer and "Who is it for" (individual / family / senior) filters; the same filters are on `/insurance`. Audience is mapped by plan slug in `lib/plan-audience.ts`.
- 8 more Star Health plans written (EN + TA): Senior Citizens Red Carpet, Young Star, Women Care, Health Premier, Medi Classic, Arogya Sanjeevani, Diabetes Safe, Hospital Cash. Definitions in `docs/insurer-plans.json`; loaded into the database via the admin account, with relevant illustrations (elder, woman, bed, drop).
- Home hero now uses the ice-blue marketing background (`public/images/hero-ice.webp`, 38 KB) with a slight blur and a navy scrim for readable text. Inner page headers still use the purple theme.
- Insurance page and the four insurance category pages use the family photo header (`public/images/insurance-bg.webp`) via a new `bg` option on `PageHeader`.
- Real estate pages (listing page and each listing) use the futuristic land/buildings photo header (`public/images/realestate-bg.webp`) with a teal tint (`bgTone="teal"` on `PageHeader`).
- Contact page uses the warm window/phone photo header (`public/images/contact-bg.webp`, `bgTone="warm"`).
- About page uses the indigo and gold study photo header (`public/images/about-bg.webp`, `bgTone="indigo"`). All four main pages now have their own photo header.
- Home hero now fits one screen on desktop (lg+): hero height = viewport minus the orange marquee, content scales with viewport height, so the marquee sits flush at the bottom at 100% zoom (checked 1280x720 to 1920x1080, EN and TA).
- Home hero fits one screen on tablet and phone too: marquee sits at the bottom (above the floating dock on phones); the orbit moved under the marquee below desktop (`HeroOrbitStrip`); WhatsApp button, phone line and (on short phones) stat cards are hidden in the hero on phones because the dock already has them.
- Compact pass across the public site: section spacing, gaps, card padding and heading sizes reduced (about 15% shorter pages on phones, up to 45% on the insurance page); WhatsApp button is back in the phone hero (stat cards hide on phones under 900px tall); plan cards are compact thumbnail rows on phones with a "Show more plans" button (9 at a time); How it works is a compact row list on phones; listing photos shorter on phones. Admin pages untouched. axe: no violations; split-word check: only normal hyphen breaks.
- Second compact pass: tighter paddings, gaps, card padding, radii, line heights and heading sizes; marquee and navbar slimmer; hero fit constants updated. Phone page heights: Home 7170, Insurance 5777, Health 5457, Real estate 4336, About 5828, Contact 3508. axe: no violations.
- Real numbers added (client supplied): 20 years, 10,000 families, 1,000 claims assisted, biggest claim ₹50 lakh. Shown as 4 cards in the home hero and on About (EN and TA).
- Added "+" to the first three numbers: 20+, 10,000+, 1,000+.
