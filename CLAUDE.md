# spur-website

Spur Rail's public website: a static Astro site, deployed to GitHub Pages by `.github/workflows/deploy.yml`. See README.md.

- **Canadian English** in all copy ("colour", "licence" as a noun, "catalogue").
- **The look:** ink on warm paper and IBM Plex, as in the Spur app, with transit-map line colours (`--line-*`) for drawings, steps and cards, and a dark drafting-board band (`--hero-*`) for the closing section. The hero is light, to match the app recording in it. Use the tokens in `src/styles/global.css`, not one-off colours.
- **Naming:** the product and site are "Spur Rail"; the open-source engine is "Spur".
- **Links inside the site go through `import.meta.env.BASE_URL`**, because the site is served under `/spur-website/` until it has a domain.
- **Keep other tools' descriptions fair and general,** based on their public material: what each is for, not how good it is.
- Check changes with `npm run build`. Willem checks visual changes by hand; don't drive a browser.
