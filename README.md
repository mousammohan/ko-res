# Ko-Res (KŌREN) — Restaurant Website, Next.js

## Project overview
Contemporary Japanese dining concept site for KŌREN, converted from the original single-file HTML site to Next.js. A restaurant menu, story and reservation path readable in seconds on a phone. Demonstration site: sample prices are for demonstration only, no real tables are booked.

## Features
- Exact original design restored: red/rice/pine/gold, Krisha + Jua fonts, striped KŌREN hero with noodle art
- Original sections: intro, featured dishes, values, chef, glimpse wheel gallery, reviews, reserve panel, footer, navigation drawer
- Menu page with category filters (All, Sushi & Sashimi, Small Plates, Drinks, Maki & Rolls, Main Dishes) and the original 10 dishes/prices
- All original subpages (about, chefs, gallery, journal, events, FAQ, contact and more) via `?page=` links
- Original animations: letter/word reveals, dish/sticker/values/gallery reveals, panel clip scrub, parallax, wheel rotation, page wipe, roll hover; reduced-motion support
- Reservation demo form with local validation (nothing is sent or stored)

## Tech stack
Next.js 15 (App Router), React 19, TypeScript. Static export (`output: "export"`, `basePath: "/ko-res"`) for GitHub Pages. Images from the original site are embedded as data URIs in `lib/images.ts` so the export is self-contained.

## Installation / setup
```bash
git clone https://github.com/mousammohan/ko-res.git
cd ko-res
npm install
npm run dev    # local development
npm run build  # static export to out/
```

## Live demo
https://mousammohan.github.io/ko-res/

GitHub Pages must serve the exported site: repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/docs`**. The `docs/` folder in this repo is the committed static export. Until that setting is changed, Pages keeps serving the previous root `index.html`.

Built by [Mousam Mohan](https://github.com/mousammohan) / Base Studios.
