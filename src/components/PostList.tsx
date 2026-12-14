import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { formatDate, type Post } from '../lib/posts';

interface PostListProps {
  posts: Post[];
  /** Leave out where a heading already gives the year. */
  showYear?: boolean;
}

export default function PostList({ posts, showYear = false }: PostListProps) {
  const { lang } = useLang();

  return (
    <ul className="space-y-5">
      {posts.map(post => (
        <li key={post.slug}>
          <Link to={`/post/${post.slug}`} className="group block">
            <span className="flex items-baseline justify-between gap-6">
              <span className="font-medium underline-offset-4 group-hover:text-accent group-hover:underline">
                <span lang={post.lang}>{post.title}</span>
              </span>
              <time dateTime={post.date} className="shrink-0 text-sm text-muted">
                {formatDate(post.date, {
                  month: 'short',
                  day: 'numeric',
                  year: showYear ? 'numeric' : undefined,
                })}
              </time>
            </span>
            <span className="block text-muted">
              <span lang={post.lang}>{post.description}</span>
              {lang === 'en' && post.lang === 'pt' && ' (in Portuguese)'}
              {lang === 'pt' && post.lang !== 'pt' && ' (em inglês)'}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
