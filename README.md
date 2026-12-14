# The Bentley Black Studio

Existing React, TypeScript, Vite site. This branch is for local review; it is not deployed.

## Run

```sh
npm ci
npm run dev
npm test
npm run typecheck
npm run build
```

Copy `.env.example` to `.env.local` only when a public events feed, general contact endpoint, or booking page is ready. The site works without them: events quietly fall back to the quote, and booking and inquiry open email drafts.

## Bentley's remaining setup

1. Create a private **Events** Google Sheet from `docs/events-sheet-template.csv`. Do not put student, booking, payment, or other private information in it. Format dates as `YYYY-MM-DD` and use a checkbox for `Published`. Keep draft events here.
2. Create a **separate public-feed spreadsheet** with the formula in `docs/public-feed-formula.txt`, replacing the private spreadsheet ID. Grant the one-time `IMPORTRANGE` permission as the owner. This public spreadsheet contains only checked, published rows. Publish only the public-feed tab as CSV using Google Sheets **File → Share → Publish to web → CSV**. Set `VITE_PUBLIC_EVENTS_CSV_URL` to that HTTPS `docs.google.com` URL, then rebuild. The site also checks published status, expiration in America/Chicago, URL safety, and chronological order. Test the live CSV in a browser after publishing; Google Sheets can cache updates. No events have been invented or published.
3. Keep email booking until Bentley chooses and configures a scheduling provider. `VITE_BOOKING_URL` accepts a live HTTPS booking page without redesign. The site does not sell packages or claim a consultation service.
4. For direct general-contact submission, create a Formspree form addressed to the studio and set `VITE_GENERAL_FORM_ENDPOINT`. General messages show success only after the provider accepts a request. Until then, the form opens a reviewable email draft.
5. Student inquiry remains email-only. Birthday and audition-video fields are visibly disabled until Bentley approves the secure provider, privacy approach, and parent or guardian submission rules.
6. Send the studio's real Facebook, Instagram, and YouTube profile URLs if these should appear. The original Wix site's social icons currently point to Wix demo accounts, so they were not reproduced.

## Provider notes (reviewed December 2026)

- [Calendly Free](https://calendly.com/help/choose-the-right-calendly-plan-for-your-team) supports one event type, one calendar, confirmation emails, and embedding. Multiple appointment types, group events, and payment integrations require a paid tier. Package credit tracking needs separate verification.
- [Cal.com Individuals Free](https://cal.com/pricing) currently lists unlimited booking links and connected calendars, confirmations, and Stripe/PayPal payments. Recurring bookings and team features are on a paid tier. Confirm how to manage a purchased two-session package before promising self-service package redemption.
- [Formspree uploads](https://help.formspree.io/articles/building-your-form/file-uploads) require a paid plan; files have a 25 MB each limit and account storage quota. [Free account limits](https://help.formspree.io/articles/account-management/account-limits) include 50 submissions per month. Its dashboard stores submissions, so birthdays and videos need a separate privacy decision before activation.

The nearby Embody Yoga Apps Script implementation was reviewed. Its private reservations and email workflows are unnecessary for this public events-only feed; a dedicated published CSV avoids credentials, backend maintenance, and unnecessary adaptation.
