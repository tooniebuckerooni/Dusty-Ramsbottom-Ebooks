import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One markdown file per book in src/content/books/.
// The file's body is extra long-form description shown on the book page.
const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.enum(['nonfiction', 'fiction']),
    series: z.string().optional(),          // e.g. 'Rogue Planet'
    seriesOrder: z.number().optional(),     // book number within the series
    order: z.number(),                      // sort order in catalog listings
    coverImage: z.string(),                 // path under /public
    coverAlt: z.string(),
    accentColor: z.string(),                // per-book accent, any CSS color
    hook: z.string(),                       // one-liner: why read this
    description: z.string(),                // short blurb for cards + meta tags
    benefits: z.array(z.string()),          // "what you'll learn / what's inside"
    tocPreview: z.array(z.string()),        // chapter list preview
    sampleExcerpt: z.string(),              // a taste of the book's voice
    amazonUrl: z.string(),                  // PLACEHOLDER: swap for the real product URL
    status: z.enum(['available', 'coming-soon']).default('available'),
    testimonials: z
      .array(z.object({ quote: z.string(), name: z.string() }))
      .default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['trivia-hosting', 'music-bingo', 'fiction']),
    relatedBook: z.string().optional(), // slug of a book to cross-promote
    draft: z.boolean().default(false),
  }),
});

export const collections = { books, articles };
