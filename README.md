# Shu'a Imaging — radiology & imaging centers (demo)

A bilingual (English / Egyptian Arabic) demo for a radiology network in Egypt: seven scan types explained in plain language, nine centers with machine lists and opening hours, client-side search and filters, and a four-step booking flow with simulated availability.

Built as a portfolio piece. **Every center, address, phone number, price, hour, machine and slot is invented demo data.** Nothing here is medical advice and no booking is real.

## Stack

- Next.js 15 (App Router), static export (`output: 'export'`)
- framer-motion for scroll reveals, staggered cards, counters, hover states, parallax and page transitions (all respect `prefers-reduced-motion`)
- Installable PWA: web manifest, generated icons, service worker with an offline fallback page
- Bilingual copy with a full-word language toggle, full RTL layout, Arabic typography (Cairo) and logical CSS properties throughout
- Deployed to GitHub Pages (`gh-pages` branch)

## Run locally

```bash
npm install
npm run dev            # http://localhost:3000
```

## Build for GitHub Pages

The site is served from `/<repo-name>/`, so the base path is set at build time:

```bash
NEXT_PUBLIC_BASE_PATH=/shua-imaging npm run build
touch out/.nojekyll
```

`out/` is a complete static site. To preview it locally, serve it under the same path:

```bash
mkdir -p /tmp/serve && ln -s "$PWD/out" /tmp/serve/shua-imaging
cd /tmp/serve && python3 -m http.server 8099
# http://127.0.0.1:8099/shua-imaging/
```

## Structure

```
app/            routes: /, /services, /services/[slug], /centers, /centers/[slug], /book, /prepare, /offline
components/     header, footer, cards, hours table, FAQ, booking flow, reveal/counter primitives
lib/            content data (services, centers, FAQs), UI copy (EN/AR), hours + slot helpers
public/         generated imagery, icons, manifest, service worker
```

All content lives in `lib/data.js` and `lib/copy.js`, so a real center network could be swapped in without touching the components.

## Screenshots

- **Home, desktop (English):** ![Home page in English on desktop](screenshots/home-desktop-en.jpg)
- **Home, desktop (Arabic):** ![Home page in Arabic on desktop](screenshots/home-desktop-ar.jpg)
- **Home, mobile (English):** ![Home page in English on mobile](screenshots/home-mobile-en.png)
- **Home, mobile (Arabic):** ![Home page in Arabic on mobile](screenshots/home-mobile-ar.png)
- **Centers directory:** ![Centers directory page](screenshots/centers-desktop-en.jpg)
- **Booking flow:** ![Booking flow page](screenshots/booking-desktop-en.jpg)
