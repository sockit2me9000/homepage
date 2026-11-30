import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { withBase } from '../lib/paths';
import { getPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((post) => !post.data.draft);
  const origin = context.site ?? new URL('https://sockit2me9000.github.io');
  const site = new URL(import.meta.env.BASE_URL, origin);

  return rss({
    title: 'Justin Toomey',
    description:
      'Essays and linked blurbs from Justin Toomey. Sample entries are marked in the title.',
    site,
    trailingSlash: true,
    customData: '<language>en-us</language>',
    items: posts.map((post) => ({
      title: post.data.sample ? `${post.data.title} (sample)` : post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: withBase(`/blog/${post.id}/`),
    })),
  });
}
