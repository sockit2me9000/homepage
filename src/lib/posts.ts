import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => {
    if (data.draft && import.meta.env.PROD) {
      return false;
    }
    return true;
  });

  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatIndexDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

export function entryHref(post: Post): string {
  if (post.data.kind === 'link' && post.data.link) {
    return post.data.link;
  }
  return `/blog/${post.id}/`;
}

export function isCurrent(pathname: string, href: string): boolean {
  if (href === '/rss.xml') {
    return pathname === '/rss.xml';
  }

  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (href === '/') {
    return path === '/';
  }

  return path.startsWith(href);
}
