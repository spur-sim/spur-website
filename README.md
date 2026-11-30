# spur-website

The website for Spur Rail: what it is and how it compares with other rail simulators. Built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

It lives at <https://spur-sim.github.io/spur-website/>, **unlisted**: anyone with the link can read it, but `robots.txt` and a `noindex` tag keep it out of search engines.

## Working on it

Astro needs Node 22.23.4 or later (`.nvmrc` says 22).

```sh
npm install
npm run dev      # http://localhost:4321/spur-website/
npm run build    # into dist/
```

- Pages are in `src/pages/`, and the shared header and footer in `src/layouts/Base.astro`.
- The comparison table is the `rows` list at the top of `src/pages/compare.astro`.

## Screenshots

Drop images (PNG, JPEG or WebP) into `src/assets/screenshots/`. They appear on the home page in file name order, captioned from the name without its number prefix: `02-results-by-station.png` reads "Results by station". With no images, the section isn't shown.

## The hero recording

`src/assets/video/network.mp4` is a 20-second silent loop cut from a screen recording of the app, and `network-still.jpg` is the frame shown before it plays and to anyone who prefers reduced motion. Keep the caption in `src/components/Hero.astro` while the network is a real one.

## Photographs

The strip under the hero shows every image in `src/assets/photos/`, in file name order. Describe each one (alt text and photographer) in the `about` list in `src/components/photos.ts`; the photographers are credited at the bottom of the home page. Crop out logos, liveries and station names, so the strip doesn't suggest any operator uses Spur Rail.

## Going public, and a domain

- **To list it**, remove the `robots` meta tag in `src/layouts/Base.astro` and the `Disallow` rule in `public/robots.txt`.
- **For a domain:**
  1. Set `site` in `astro.config.mjs` to the domain and delete `base`.
  2. Add `public/CNAME` containing the domain.
  3. Point the domain's DNS at GitHub Pages and set it under the repo's Settings → Pages.
