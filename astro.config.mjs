import { readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { parse } from 'yaml';

// Your address comes from src/data/mizar.yml (site → url), so there's nothing to change here.
// On Netlify and Vercel it's filled in when url is empty. On GitHub Pages the workflow in .github/workflows/deploy.yml passes the address and the
// repository's sub-path (SITE, BASE_PATH), so a page at your-name.github.io/links works too.
const settings = parse(readFileSync(new URL('./src/data/mizar.yml', import.meta.url), 'utf8')) ?? {};
// Netlify and Vercel tell the build the site's address too, so a one-click deploy needs no setting.
const hostUrl =
  (process.env.NETLIFY && process.env.URL) ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  undefined;

export default defineConfig({
  site: process.env.SITE || settings.site?.url || hostUrl,
  // Ends in a slash, so the sitemap lists the home page once.
  base: (process.env.BASE_PATH || '/').replace(/\/?$/, '/'),
  integrations: [sitemap({ filter: (page) => !/\/(404|qr)\/?$/.test(page) })],
  // One page: all CSS goes inside it, so there's no stylesheet request at all.
  build: { inlineStylesheets: 'always' },
  // Source Serif 4 for the name and bio, self-hosted (no requests to anyone else's servers).
  // Astro builds a size-matched fallback, so the text doesn't jump when the font arrives.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Source Serif 4',
      cssVariable: '--font-serif',
      fallbacks: ['Charter', 'Bitstream Charter', 'Georgia', 'serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/source-serif-4-latin-wght.woff2'], weight: '200 900', style: 'normal', display: 'swap' },
        ],
      },
    },
  ],
});
