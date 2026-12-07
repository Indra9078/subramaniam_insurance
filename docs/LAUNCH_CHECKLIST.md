# Launch checklist (target: live on the domain before 10 December 2026)

Status at 2026-12-07. "Me" = work Claude can do in the repo/admin; "You" = needs the owner or client.

## A. Must finish before going live
| # | Task | Who |
|---|---|---|
| 1 | Domain: buy/confirm it, add it in Vercel (Settings > Domains), set DNS (A/CNAME), wait for HTTPS | You (I give exact records) |
| 2 | Vercel env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL` (the domain), `RESEND_API_KEY`, `LEAD_ALERT_TO`, `LEAD_ALERT_FROM`, then `SITE_INDEXING=on` last | You |
| 3 | Supabase: Auth > URL Configuration (Site URL = domain; add `<domain>/auth/callback` to Redirect URLs) | You |
| 4 | Supabase: turn "Confirm email" back on and set custom SMTP (Resend) so sign-up emails work; delete test user `e2e-test-1796281541063@example.com` | You |
| 5 | Resend: verify the sender domain (DNS records) so alerts stop coming from onboarding@resend.dev | You |
| 6 | Change the admin password (it was shared in chat) and use a password manager | You |
| 7 | Client details: IRDAI number and expiry, certificates/awards, portrait photo, short personal story | Client |
| 8 | Written OK from Star Health and LIC for marketing wording | Client |
| 9 | Confirm: vehicle insurer, corporate/group cover sold or not, HDFC product, "United Vehicle" = United India, areas and property types covered | Client |
| 10 | Real content: replace or delete 6 sample listings, 19 sample FAQ answers; add real testimonials with written permission (or hide the section) | Client + me |
| 11 | Privacy policy and terms: client/lawyer approval, set "last updated" date | Client |
| 12 | Claims help steps in the assistant: client approval | Client |
| 13 | Tamil review by a native speaker (`docs/tamil-review.csv`); then I apply corrections | You + me |
| 14 | Verify the 27+8 loaded plans are ones the client sells; check United India details first | Client |
| 15 | Security stage (Stage 10): review rate limits, RLS, upload rules, headers, dependency audit; fix findings | Me |
| 16 | Final QA on the live domain: every page EN/TA, phone/tablet/desktop, forms send email, WhatsApp/call links, sign-up and login, admin, Lighthouse and axe | Me |
| 17 | Placeholder sweep: `document.querySelectorAll('[data-placeholder]').length` must be 0 on every page | Me |

## B. Nice to have (can follow after launch)
- Logo (temporary "AS" monogram until then); insurer logos only with written permission.
- Real photos for property listings; real photo instead of illustration if wanted.
- Optional AI assistant (needs an Anthropic API key).
- Optional blog / reels (Stage 12).
- Supabase free plan pauses after about a week idle: upgrade or keep traffic.

## C. Suggested schedule
- Dec 7 (today): domain + Vercel env + Supabase/Resend settings (A1-A6); send client the details list (A7-A12).
- Dec 8: I run the security review and fixes (A15); apply client details as they arrive; Tamil review starts.
- Dec 9: content cleanup (A10, A14), final QA on the preview URL (A16-A17), switch domain DNS.
- Dec 10 (morning): set `SITE_INDEXING=on`, re-test on the real domain, go live.
