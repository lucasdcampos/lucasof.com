import PageHeader from '../components/PageHeader';
import PostList from '../components/PostList';
import { usePageTitle } from '../hooks/usePageTitle';
import { posts } from '../lib/posts';

const years = [...new Set(posts.map(post => post.date.slice(0, 4)))];

export default function Blog() {
  usePageTitle('Blog');

  return (
    <>
      <PageHeader title="Blog">Thoughts on software, technology and other stuff.</PageHeader>

      <div className="space-y-12">
        {years.map(year => (
          <section key={year}>
            <h2 className="mb-5 border-b border-line pb-2 text-lg font-semibold">{year}</h2>
            <PostList posts={posts.filter(post => post.date.startsWith(year))} />
          </section>
        ))}
      </div>
    </>
  );
}
