import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((post) => !post.data.draft);

  return rss({
    title: 'Justin Toomey',
    description:
      'Essays on making websites, and notes from a personal site. Sample posts are marked in the title.',
    site: context.site ?? 'https://example.com',
    trailingSlash: true,
    customData: '<language>en-us</language>',
    items: posts.map((post) => ({
      title: post.data.sample ? `${post.data.title} (sample)` : post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id}/`,
    })),
  });
}
