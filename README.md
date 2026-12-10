# Lupe's Cuts

Website for Lupe's Cuts, served at **lupescuts.com**. Plain HTML/CSS/JS, no build step, hosted on Cloudflare Pages.

## Pages
- `index.html`: hero, services and prices, recent work, Book button
- `gallery.html`: photo grid
- `about.html`: Lupe's story
- `book.html`: online booking (scheduler embed)
- `contact.html`: address, hours, map, contact form

Placeholders are marked with `TODO` comments. Search for `TODO` to find everything that still needs real info.

## Still to fill in
- Services and prices, hours, address, phone, Instagram
- Photos: put them in `images/` and swap the `.ph` placeholder divs for `<img>` tags
- Booking: paste the Square Appointments or Cal.com embed into `book.html`
- Contact form: create a free form at formspree.io and replace `YOUR_FORM_ID` in `contact.html`
- Map: Google Maps > Share > Embed a map, paste the iframe into `contact.html`

## Deploy (Cloudflare Pages)
1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, pick this repo.
2. Framework preset: None. Build command: (blank). Output directory: `/`.
3. After the first deploy: the project > Custom domains > add `lupescuts.com` (and `www.lupescuts.com`). DNS is set up automatically since the domain is on Cloudflare.
4. Turn on Web Analytics in the Pages project's Metrics tab (free, no cookie banner needed).

Every push to `main` redeploys the site.
