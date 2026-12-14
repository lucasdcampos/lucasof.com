import fm from 'front-matter';

interface PostAttributes {
  title: string;
  date: string | Date;
  description?: string;
  /** Language of the post when it isn't English, e.g. "pt". */
  lang?: string;
}

export interface Post {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  description?: string;
  lang: string;
  body: string;
}

const files = import.meta.glob<string>('../assets/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

function toPost(path: string, raw: string): Post {
  const { attributes, body } = fm<PostAttributes>(raw);
  const { title, date, description, lang = 'en' } = attributes;

  return {
    slug: path.split('/').pop()!.replace('.md', ''),
    title,
    date: date instanceof Date ? date.toISOString().split('T')[0] : String(date),
    description,
    lang,
    body,
  };
}

const allPosts = Object.entries(files)
  .map(([path, raw]) => toPost(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date));

/** Newest first. Files that start with "_" are unlisted, but open by URL. */
export const posts = allPosts.filter(post => !post.slug.startsWith('_'));

export function findPost(slug?: string): Post | undefined {
  return allPosts.find(post => post.slug === slug);
}

export function formatDate(
  date: string,
  options: Intl.DateTimeFormatOptions,
  locale = 'en-US'
): string {
  return new Date(date).toLocaleDateString(locale, { ...options, timeZone: 'UTC' });
}
