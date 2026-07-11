# Dusty Ramsbottom — Author Website

The official site for Dusty Ramsbottom's books: practical handbooks for DIY
entertainers (**The Trivia Host Handbook**, **The Music Bingo Host Handbook**)
and fiction (**Rogue Planet**). Built with [Astro](https://astro.build) and
deployed free on GitHub Pages.

**Strategy:** the site supports Amazon KDP rather than competing with it —
articles attract readers from search, book landing pages convert them, the
newsletter keeps them, and Amazon handles checkout.

## Local development

```bash
npm install
npm run dev        # live-reload dev server at localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Going live (one-time setup)

1. Merge this branch to `main`.
2. In the repo on GitHub: **Settings → Pages → Source: "GitHub Actions"**.
3. Push anything to `main` (or run the "Deploy to GitHub Pages" workflow from
   the Actions tab). The site appears at
   `https://tooniebuckerooni.github.io/Dusty-Ramsbottom-Ebooks/`.

## The owner's to-do list (placeholders to swap)

Everything below is clearly marked `PLACEHOLDER` in the code:

| What | Where | How |
|---|---|---|
| Amazon buy links | `src/content/books/*.md` → `amazonUrl` | Replace the Amazon search URL with the real product URL (`https://www.amazon.com/dp/YOUR_ASIN`) |
| Real book covers | `public/covers/` + each book's `coverImage` | Drop in a JPG/PNG (~800×1200) and update the frontmatter path |
| Newsletter provider | `src/config.ts` → `NEWSLETTER_ACTION` | Create a free Kit / MailerLite / Buttondown account, paste the form's POST URL. Until then, forms show a friendly note and still deliver the free download |
| Analytics | `src/config.ts` → `GA_MEASUREMENT_ID` | Paste a GA4 ID, or drop a Plausible/Fathom snippet into `src/layouts/BaseLayout.astro` |
| Author bio | `src/pages/about.astro` | Draft copy is in place — personalize it, add a photo |
| Testimonials | each book's `testimonials` frontmatter | Add reader quotes as they come in (renders automatically) |

## Adding a new book (~5 minutes)

1. Create `src/content/books/your-new-book.md` — copy an existing one, the
   frontmatter schema is self-explanatory (see `src/content.config.ts`).
2. Add a cover to `public/covers/`.
3. Done. It appears in the catalog, homepage, sitemap, and gets its own
   landing page at `/books/your-new-book/`.

Adding an article works the same way in `src/content/articles/`. Set
`relatedBook` to a book's filename (without `.md`) and the article
automatically cross-sells that book.

## Custom domain (when you buy one)

1. In `astro.config.mjs`: set `site` to your domain and `base` to `/`.
2. Update the `Sitemap:` URL in `public/robots.txt`.
3. Add `public/CNAME` containing just the domain name.
4. Point the domain's DNS at GitHub Pages and set it in Settings → Pages.

## Roadmap ideas

- **v2 — interactive tools:** free bingo-card generator and trivia round
  builder (backlink magnets; teased on the Resources page).
- **More lead magnets:** Music Bingo Theme-Night Calendar (teased on the
  Resources page).
- **Direct sales** (PDF/EPUB bundles, companion worksheets) once traffic
  justifies it — Amazon stays the discovery channel.
- **Future titles that fit the brand:** The Karaoke Host Handbook, The Pub
  Quiz Question Vault (question packs), The Game Night Host Handbook,
  Rogue Planet Book 2.
