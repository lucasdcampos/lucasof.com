import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { usePageTitle } from '../hooks/usePageTitle';
import { findPost, formatDate, type Post as PostData } from '../lib/posts';
import NotFound from './NotFound';

export default function Post() {
  const { slug } = useParams();
  const post = findPost(slug);

  return post ? <PostArticle post={post} /> : <NotFound />;
}

function PostArticle({ post }: { post: PostData }) {
  usePageTitle(post.title);

  return (
    // Narrower than the rest of the site, to keep lines comfortable to read.
    <div className="max-w-[39rem]">
      <article lang={post.lang}>
        <header className="mb-10">
          <h1 className="text-3xl leading-tight font-bold sm:text-4xl">{post.title}</h1>
          <time lang="en" dateTime={post.date} className="mt-3 block text-muted">
            {formatDate(post.date, { month: 'long', day: 'numeric', year: 'numeric' })}
          </time>
        </header>

        <div className="post-body">
          {/* The post title is the h1 of the page, so a "#" in the text becomes an h2. */}
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{ h1: ({ children }) => <h2>{children}</h2> }}
          >
            {post.body}
          </ReactMarkdown>
        </div>
      </article>

      <p className="mt-16 border-t border-line pt-6 text-muted">
        Thanks for reading! If you found this interesting, feel free to{' '}
        <Link to="/contact" className="link">reach out</Link>, or see{' '}
        <Link to="/blog" className="link">all posts</Link>.
      </p>
    </div>
  );
}
