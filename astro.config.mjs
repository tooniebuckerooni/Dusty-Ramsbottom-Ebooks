import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ─── Deployment target ───────────────────────────────────────────────
// Currently deployed to the free GitHub Pages project URL:
//   https://tooniebuckerooni.github.io/Dusty-Ramsbottom-Ebooks/
//
// When you buy a custom domain (e.g. dustyramsbottom.com), change to:
//   site: 'https://dustyramsbottom.com',
//   base: '/',
// ...and add a `public/CNAME` file containing just the domain name.
// ─────────────────────────────────────────────────────────────────────
export default defineConfig({
  site: 'https://tooniebuckerooni.github.io',
  base: '/Dusty-Ramsbottom-Ebooks',
  integrations: [sitemap()],
});
