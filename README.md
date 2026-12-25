# Presence of Jesus Ministry website

Static multi-page site built with [Astro](https://astro.build) and Tailwind CSS (v3, compiled at build time).
Every page is a real URL with its own title, description, canonical link, Open Graph tags, breadcrumbs and JSON-LD.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview
```

## URLs

| Page | URL |
|---|---|
| Home | `/` |
| About the ministry | `/about/` |
| About the pastor | `/about/pastor/` |
| Ministries hub | `/ministries/` |
| Each ministry | `/ministries/<slug>/` (`church`, `children`, `youth`, `mens-prayer`, `womens-prayer`, `village-gospel`, `good-news-festival`, `new-year-blessing`, `media`, `missionary`) |
| Prayer request | `/prayer-request/` |
| Give | `/give/` |
| Service times & contact | `/contact/` |

Old links of the form `/#/ministries/church` are redirected to the new URLs by a small script on the home page.

## Where to edit things

- `src/data/routes.ts`: page titles, meta descriptions, breadcrumbs, ministry list (menu).
- `src/data/site.ts`: phone numbers, email, address, social links, footer service times (also feeds the JSON-LD).
- `src/pages/**.astro`: page content (plain HTML with Tailwind classes).
- `src/components/`, `src/layouts/Layout.astro`: header, footer, breadcrumbs, shared `<head>`.
- `src/scripts/site.js`: menu, dropdowns, carousels, copy buttons, sermon player, prayer form.
- `public/`: favicons, `og-image.jpg` (1200x630 share image), logo, UPI QR code, `CNAME`.
- `assets/poj-logo-original.png`: full-size source logo (not served).

## Staging vs production

`astro.config.mjs` reads `SITE_URL` (default `https://test.presenceofjesus.org`).
While the hostname starts with `test.`, every page gets `noindex` and `robots.txt` disallows everything.
At go-live set the repository variable `SITE_URL` (GitHub: Settings > Secrets and variables > Actions > Variables) to the real domain,
update `public/CNAME`, and the site becomes indexable with a sitemap at `/sitemap-index.xml` automatically.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`.
In the repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**.

## Before going live (content to-do)

- Replace the Unsplash stock photos with real photos of the sanctuary, services and pastor. The same stock photo is currently used as the "Pastor T. Inbakumar" portrait on the home and about pages.
- Show the registered trust/society name and registration details on `/give/` (or say clearly where gifts go).
- Replace the WhatsApp-only prayer form with a real form backend and add a short privacy/consent note.
- Verify the site in Google Search Console and keep name/address/phone identical on the Google Business Profile.

## Video updates and slideshow checks

The default player uses the channel's YouTube uploads playlist. Selecting a video changes
the player, title, direct link and Share target. Back to latest uploads restores the playlist.
The four recent cards come from the channel Atom feed at build time (no API key).
The Pages workflow also runs every six hours. Feed failures leave the playlist, channel link
and hand-picked sermons available. Run a manual build to refresh sooner.

Run `npm ci`, `npm test`, `npm run build` and `npm run preview`. Check the following on desktop and mobile:

- Home and all ten ministry galleries show full-height images. Verify wraparound, arrows,
  touch swipe, pause/play and reduced motion. Home also has slide selectors.
- Select a recent video and a featured sermon. Verify the title, playback, YouTube link,
  copied link and return to the uploads playlist.
- Test the prayer form with dummy details. Delivery requires pressing Send in WhatsApp.
