// @ts-check
import { defineConfig } from 'astro/config';

// Served from GitHub Pages at spur-sim.github.io/spur-website until Spur has
// its own domain. Then set `site` to the domain, drop `base`, and add
// public/CNAME (see README.md).
export default defineConfig({
  site: 'https://spur-sim.github.io',
  base: '/spur-website',
});
