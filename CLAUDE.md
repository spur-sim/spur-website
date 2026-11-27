# spur-website

Spur's public website: a static Astro site, deployed to GitHub Pages by `.github/workflows/deploy.yml`. See README.md.

- **Canadian English** in all copy ("colour", "licence" as a noun, "catalogue").
- **The look matches the Spur app:** ink on warm paper, IBM Plex. Use the tokens in `src/styles/global.css`, not one-off colours. The one accent (`--markup`) marks what's current or Spur's own column.
- **Links inside the site go through `import.meta.env.BASE_URL`**, because the site is served under `/spur-website/` until it has a domain.
- **Keep other tools' descriptions fair and general,** based on their public material: what each is for, not how good it is.
- Check changes with `npm run build`. Willem checks visual changes by hand; don't drive a browser.
