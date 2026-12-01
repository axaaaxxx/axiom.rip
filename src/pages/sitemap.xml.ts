import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublished } from '../utils/published';

const site = 'https://axiom.rip';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data }) => isPublished(data));
  const tags = [...new Set(posts.flatMap((post) => post.data.tags))];

  const urls = [
    site,
    `${site}/blog/`,
    ...posts.map((post) => `${site}/blog/${post.slug}/`),
    ...tags.map((tag) => `${site}/tags/${tag}/`),
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
      },
    },
  );
};
