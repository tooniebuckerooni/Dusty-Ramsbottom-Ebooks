import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE, url } from '../config';

export async function GET(context) {
  const articles = (await getCollection('articles', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: `${SITE.title} — Articles`,
    description: SITE.description,
    site: new URL(url('/'), context.site),
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: url(`/articles/${article.id}/`),
    })),
  });
}
