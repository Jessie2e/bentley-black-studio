# Bentley Black Studio launch notes — 2026-12-14

## Deployment identity

- Repository: `Jessie2e/bentley-black-studio`, production branch `main`.
- Established Vercel project: `jessie2es-projects/bentley-black-studio`.
- Established production address: `https://bentley-black-studio.vercel.app/`.
- The custom Bentley domain is still on the existing Wix site; this deployment does not alter its DNS or email service.

## Social sharing

- Editable source: `scripts/generate-og.py` using the studio-supplied `public/assets/bentleyonstage-sparkly.jpg`.
- Production image: `public/assets/bentley-social-2026.jpg` (1200 × 630, 80,299 bytes, JPEG).
- Visual review: brand name and coaching purpose are legible at small size. The portrait and text have safe margins for modest edge crops; the portrait's lower leg can crop without losing the face or name. Navy/white/gold contrast was inspected.
- Root and four public routes have generated HTML with route-specific title, description, canonical URL, Open Graph URL, Twitter title/description, absolute HTTPS image URL, image type, dimensions, and descriptive alt text. React also updates these on client-side navigation.
- The `main` deployment at `c8b1966` was verified at the established Vercel address. Root, About, Coaching, Book, Contact, `robots.txt`, and `sitemap.xml` returned HTTP 200. About and Contact returned the expected route-specific title, canonical and OG URL in server HTML.
- The social image returned HTTP 200 with `image/jpeg` and 1200 × 630 dimensions. Facebook, X/Twitter, and LinkedIn crawler user agents each received HTTP 200 and `image/jpeg`.
- Meta Sharing Debugger fetched the root URL and displayed the correct image preview. It reported a missing `fb:app_id` property; no Facebook app ID was supplied, and the preview rendered without one. Platform caches can vary after later changes; use “Scrape Again” in the debugger if a stale card appears.

## Site checks

- `npm test`: 9 passed. `npm run typecheck`, `npm run build`, and `git diff --check` passed.
- Checked 390 px phone, 768 px tablet, and 1280 px desktop layouts in the local browser; no document overflow. Verified the phone principle row's manual next control scrolls, and the contact select arrow position.
- The footer uses the exact plain-text credit “Designed by 2e Studio”.
- Booking, student inquiry, and general contact remain email-based until Bentley connects provider accounts. Birthday and video submission remain disabled. No test inquiry was sent to Bentley.

## Remaining account-dependent work

- Bentley must create or authorize the public events feed, booking provider, and general contact endpoint to activate those integrations.
- Student birthdays and videos require an approved secure service and guardian/privacy rules before enabling them.
- Verified studio social profile URLs are still needed before adding social links.
