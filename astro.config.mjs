// @ts-check
import { defineConfig } from 'astro/config';

// Static output. Images go through astro:assets (sharp), which re-encodes
// every photo and drops EXIF/GPS metadata at build time.
// GitHub Pages serves this project site under /portfolio/.
// Every internal link goes through src/lib/url.ts so it picks up the base.
export default defineConfig({
  output: 'static',
  site: 'https://ramprasadhsv.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
  image: {
    responsiveStyles: false,
  },
});
