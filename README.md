# Joe’s Mission Trips — website

A mobile-friendly Next.js starter for the 2027 SENT AGAIN missions campaign.

## Current scope
- Public campaign landing page with Brazil and Spain trip sections
- Updates/newsletter archive placeholder (website-published updates only; no email delivery or subscriber collection configured)
- Prayer information section
- Official SEU Managed Missions giving links and Venmo display
- Pledge form (give once, weekly, every 2 weeks, monthly; last gift by April 15, 2027) with running total; saves to Supabase when connected (see DEPLOY.md)
- PWA manifest for home-screen installation support

## Run locally
1. Install Node.js 20 or later.
2. In this folder run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.

## Free hosting
A free Vercel deployment can use a `*.vercel.app` address. A possible project slug is `sent-again` (resulting address `sent-again.vercel.app` only if available). This is a suggestion, not a reserved or live domain.

## Before launch
- Have an authorized adult/SEU campaign contact oversee hosting, accounts, donor records, and privacy decisions.
- Confirm trip descriptions, dates, fundraising goals, and Venmo instructions.
- Confirm official SEU giving links still work.
- Do not treat the sample update cards as actual trip reports.
- No donor database, login, newsletter email delivery, public comments, or payment processing is included in this starter.
- Do not collect bank/card details or sensitive donor information in this site.

## Adding or editing trips
All past trips live in `content/trips.ts`. Copy an existing trip block, change the words, and add photos to `public/images/`. Each trip gets its own page automatically at `/trips/<slug>`. Set `hidden: true` to keep a draft off the site.

## Admin page, prayer points and updates
See `ADMIN.md`. Visit `/admin` after setup. Built-in fallbacks live in `content/prayer.ts` and `content/updates.ts`.
