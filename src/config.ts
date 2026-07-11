// ─── Site-wide settings ──────────────────────────────────────────────
// Everything you'll want to tweak lives here.

export const SITE = {
  title: 'Dusty Ramsbottom',
  tagline: 'Books for DIY entertainers — and readers who like their fiction far from home.',
  description:
    'Official site of author Dusty Ramsbottom: practical handbooks for trivia and music bingo hosts, plus the sci-fi novel Rogue Planet. Guides, free resources, and articles for DIY entertainers.',
  author: 'Dusty Ramsbottom',
  // Shown on the contact page and in the footer.
  contactEmail: 'dustinramsbottom@gmail.com',
};

// ─── Newsletter ──────────────────────────────────────────────────────
// PLACEHOLDER: no email provider is wired up yet.
// When you pick one (Kit, MailerLite, and Buttondown all have free tiers),
// paste the form's POST action URL here and the signup forms across the
// site will start submitting to it. Until then, forms show a friendly
// "launching soon" message and still hand visitors the free download.
//
// Examples:
//   Kit (ConvertKit): 'https://app.kit.com/forms/YOUR_FORM_ID/subscriptions'
//   Buttondown:       'https://buttondown.com/api/emails/embed-subscribe/YOUR_USERNAME'
export const NEWSLETTER_ACTION = '';

// ─── Analytics ───────────────────────────────────────────────────────
// PLACEHOLDER: paste a GA4 measurement ID (e.g. 'G-XXXXXXXXXX') to enable
// Google Analytics, or leave empty for none. Prefer Plausible/Fathom?
// Drop their <script> tag into src/layouts/BaseLayout.astro instead.
export const GA_MEASUREMENT_ID = '';

// ─── Helpers ─────────────────────────────────────────────────────────
// Prefixes internal links with the deployment base path so the site works
// both at the GitHub Pages project URL and, later, on a custom domain.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
