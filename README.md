# Lupe's Cuts

Website for Lupe's Cuts, served at **lupescuts.com**. Plain HTML/CSS/JS, no build step, hosted on Cloudflare Pages.

## Pages
- `index.html`: hero, services and prices, recent work, Book button
- `gallery.html`: photo grid
- `book.html`: online booking (scheduler embed)
- `contact.html`: address, hours, map, contact form

Placeholders are marked with `TODO` comments. Search for `TODO` to find everything that still needs real info.

## Editing prices, hours and the announcement banner
These live in `content/site.json` (English and Spanish fields), which the pages read when they load. Lupe can edit it without touching code through
[Pages CMS](https://pagescms.org): sign in there with GitHub, open this repo, then invite Lupe by email from the
project's Collaborators page. `.pages.yml` defines her editing form. Saving commits to the repo and Cloudflare redeploys.
A service with a blank price shows "Call or text".

## Still to fill in
- Real prices and hours (in `content/site.json`)
- All site text is in `js/i18n.js`; the EN/ES switch remembers the visitor's choice and defaults to their phone's language
- Booking (ready, switched off): create the Cal.com event, then put its link (e.g. `lupescuts/haircut`) in `cal_link` in `content/booking.json`. The Book page then shows the calendar above the text/call card. Leave it blank to keep it off. That file is kept out of Lupe's editing screen on purpose.
- Photos came from @lupes_cuts on Instagram; confirm Lupe is fine with them being used

## Deploy (Cloudflare Pages)
1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, pick this repo.
2. Framework preset: None. Build command: (blank). Output directory: `/`.
3. After the first deploy: the project > Custom domains > add `lupescuts.com` (and `www.lupescuts.com`). DNS is set up automatically since the domain is on Cloudflare.
4. Turn on Web Analytics in the Pages project's Metrics tab (free, no cookie banner needed).

Every push to `main` redeploys the site.
