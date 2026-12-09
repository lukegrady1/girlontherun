@AGENTS.md
# GirlOnTheRun

Multi-page marketing site for Girl On The Run (written with spaces, per Tam), tam.i.am's hair suite at 1026 Broad Street, Unit 10, Suite 13, Shrewsbury, NJ 07702. Booking links out to Vagaro. Built by Grady Digital; same stack and conventions as the Stevie Cain Hair Care site, with its own visual identity.

**"Run For Your Life…Not From It"** (Tam's slogan, `site.tagline`; replaced "Girls run the world" on 2026-12-09).

## Stack

- Next.js 16 (App Router, static export) + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- Phosphor icons
- Instrument Serif + Instrument Sans via `next/font`

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
npm run lint
```

## Where things live

- `src/lib/site.ts` — every business fact: address, phone, hours, the full Vagaro service menu, reviews, photo slots. Change it here and every section follows.
- `src/components/` — one file per section. `XMark.tsx` holds `XMark` (the crossed arrows with L-shaped corner heads, from Tam's red-and-black arrow logo) and `LogoMark` (the X over the letters G·O·T·R, used in the wordmark, favicon and share card). `SocialLinks.tsx` renders Instagram/TikTok (@girlonxtherun) from `site.social` in the footer, the Visit page and JSON-LD `sameAs`. `BookButton.tsx` opens Vagaro's services page in a new tab.
- `src/app/icon.svg` — favicon (LogoMark: red X, white letters, on black). `opengraph-image.png` is the share card (static PNG, 1200×630; alt text in `opengraph-image.alt.txt`).

## Pages

`/` home (poster hero + collage, ticker, Meet Tam, menu index, HairPeace, work, reviews, visit) · `/about/` · `/services/` (full menu as accordions) · `/hairpeace/` (Tam's lace clip-in line) · `/gallery/` (grid + lightbox) · `/visit/` · `/privacy/` · `/terms/` · custom 404.

## Design

**Palette (client revision, 2026-12-09): red and black.** Paper `#fafafa`, ink `#111`, black dark bands, logo red `#d0111e`. The token names `wine` (now black) and `blush` (now light grey/white) are kept so components didn't change. The home hero sits on the suite interior photo (`suite-wide.webp`) under a black gradient overlay.

The "Velvet" direction, merged into `main` from the `different-design` branch. Pulled from Tam's brand (red crossed-arrows logo, black-and-white damask suite, red shelving) and softened into an editorial look: Instrument Serif for display type (its italic carries emphasis) and Instrument Sans for body; colors per the palette note above. Arched photo frames, pill buttons, a CSS `.damask` pattern for dark bands, a scalloped `.scallop-b` hem on HairPeace, a spinning `SpinBadge`, and the service menu as `<details>` accordions (`OpenOnHash` opens the one a link points to).

The original poster design (Archivo at `wdth 62`, ink black, square buttons with hard offset shadows, `.lace` pattern) lives in commit `b35e0cd` if it's ever needed.

## Booking

Vagaro (`site.vagaro`). Vagaro needs the client signed in and its cookies are blocked in cross-site iframes on Safari/iOS, so every Book link opens `vagaro.com/girlontherun/services` in a new tab. No per-service deep links exist.

## Photos

All from Tam's Vagaro gallery, downloaded at 800px (the largest Vagaro serves) and converted to WebP in `public/images/` (`gallery/`, `suite/`, `brand/`, `tam/`). Higher-res originals from Tam would sharpen the hero and gallery. Convert with `cwebp -q 82 in.jpg -o out.webp`.

## Open items

- No Google Business Profile Place ID yet: directions and the map search the street address. Add the Place ID in `site.ts` when confirmed.
- No public email yet (`site.email` is null; legal pages show phone only).
- Live at **https://girlonthexrun.com** (Netlify; http and www 301 to it). Absolute URLs (og:image, canonical, sitemap, JSON-LD) use `NEXT_PUBLIC_SITE_URL`, else Netlify's `URL`, else `girlonthexrun.com`. `girlontherun.com` (no x) is a parked domain, not this site.
- Tam is doing a professional photo shoot (early 2027); swap in the new photos for the gallery and hero when they arrive.
- The About bio is Tam's Vagaro text and still says "empower girls to run the world"; it conflicts a little with the new slogan and all-genders messaging. Ask Tam whether to update it.
- "DreadHead" and "HairLingerie" are $0 on Vagaro and show as "Free"; confirm with Tam how she wants them priced.

## Content rules

- Service names, prices, descriptions, hours, and reviews are Tam's exact Vagaro wording, including her capitalization style. Don't tidy them.
- Reviews show the name as Vagaro shows it. No per-review stars; the 5.0 / 15 aggregate is Vagaro's.

## Deploy (Netlify)

`netlify.toml` builds with `npm run build` and publishes `out/`. Env vars are listed in `.env.example`.
