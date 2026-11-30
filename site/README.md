# Daily Dose Coffee Roasters — website

A static site with a single scroll-driven film on the home page. The film goes from one roasted bean to an iced latte in the Daily Dose cup. The site's real content (story, signature drinks, every branch's menu and prices, locations) appears alongside it as real HTML.

- **Stack:** Astro 5 (static output), TypeScript, Lenis for smooth scrolling
- **Paid services:** none
- **Third-party scripts at runtime:** none

## Run it
```bash
npm install
npm run dev       # http://127.0.0.1:4321
npm run build     # outputs static files to dist/
npm run preview   # serves dist/ locally
```

**Testing the fallback:** open `/?static` to see the reduced-motion / no-film version. That's the same view a visitor gets if they have "reduce motion" turned on or the video fails.

## Deploy
`dist/` is plain static files, so any static host works: Cloudflare Pages, Netlify, Vercel, S3 + CloudFront, or nginx. No environment variables or secrets are needed.

**Hosting requirements:**
- **Byte-range requests for `.mp4`:** the host must serve `.mp4` files with byte-range support. All the hosts listed above do. Without it, the film can't seek.
- **Cache headers:** cache `/media/*`, `/frames/*` and `/fonts/*` for a long time. They change only when the film changes.
- **Domain:** set the real domain in `astro.config.mjs` (`site:`). It's used for canonical URLs, Open Graph and structured data.

## Structure
```
src/
  data/menus.json      ← every branch's menu + prices (from the official menu files, 30 Nov 2026)
  data/site.ts         ← copy, branches, links, hours (only published facts)
  pages/index.astro    ← the cinematic home page (6 chapters ↔ film timestamps, see CH map at the top)
  pages/menu/          ← /menu/ and /menu/<branch>/ (searchable, Menu structured data)
  pages/locations/     ← /locations/ and /locations/<branch>/ (CafeOrCoffeeShop structured data)
  scripts/cinema.ts    ← the single scroll controller (film time, copy fades, nav state, progress bar)
  scripts/menu.ts      ← branch switching (shared by signatures + menu panel) and menu search
public/
  media/               ← cinematic-desktop.mp4 (1920×1080), cinematic-mobile.mp4 (1080×1920), posters
  frames/              ← storyboard stills used as the static fallback for each chapter
  fonts/, img/         ← brand fonts, logo, line illustrations
```

## Updating content
- **Prices or menus:** edit `src/data/menus.json`, then rebuild. Menu pages, the home menu panel and the signature cards all read from this file.
- **Hours, phone numbers, Talabat links:** edit `BRANCHES` in `src/data/site.ts`. Fields left empty show a neutral fallback ("See today's hours on Google Maps").
- **Chapter timing against the film:** edit the `CH` map in `src/pages/index.astro`.
  - `t0`/`t1` are the film seconds each chapter covers.
  - `h` is the chapter's scroll length in vh.

## Before publishing (must do)
1. **Coolvetica web licence.** The font is included for **local development only**. Confirm Daily Dose already owns a web licence, or buy one (Typodermic, MyFonts or FontShop), then replace `public/fonts/Coolvetica.woff2` with the licensed file. Google Sans is open source (OFL), so it needs nothing.
2. **Client approval.** The site uses Daily Dose's name, logo, menus and photos-of-product. Publish only with their go-ahead.
3. **Kiosk prices marked for checking** (The Driive / O West). These were hard to read on the source image: High Protein Salad 296, Honey Granola 171, Seasonal Granola 182. Confirm them with the branch.
4. **Cairo opening hours and phone numbers.** These aren't published anywhere yet. Add them to `site.ts` when Daily Dose provides them.
