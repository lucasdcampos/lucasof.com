import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import PostList from '../components/PostList';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import { posts } from '../lib/posts';

const RECENT_POSTS = 3;
const TOP_PROJECTS = 4;

interface SectionProps {
  title: string;
  moreLabel: string;
  moreHref: string;
  children: React.ReactNode;
}

function Section({ title, moreLabel, moreHref, children }: SectionProps) {
  return (
    <section className="mt-16">
      <div className="mb-5 flex items-baseline justify-between border-b border-line pb-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        <Link to={moreHref} className="link text-sm">
          {moreLabel}
        </Link>
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  usePageTitle();

  return (
    <>
      <section className="flex flex-col gap-6 sm:flex-row sm:gap-8">
        <Avatar className="size-32 shrink-0 rounded-md sm:size-44" />
        <div>
          <h1 className="text-3xl leading-tight font-bold">Lucas Maciel de Campos</h1>
          <p className="mt-1 text-muted">Fullstack developer in São Paulo, Brazil</p>
          <p className="mt-4">
            I like to create random stuff: a programming language, a game engine, a Remote Play
            client for the PS5. At work, I build crypto payments. This is my home base on the
            internet, where I keep my projects and sometimes write.
          </p>
          <p className="mt-3">
            <Link to="/about" className="link">Read my story</Link>
          </p>
        </div>
      </section>

      <Section title="Blog" moreLabel="All posts" moreHref="/blog">
        <PostList posts={posts.slice(0, RECENT_POSTS)} showYear />
      </Section>

      <Section title="Projects" moreLabel="All projects" moreHref="/projects">
        <ul className="space-y-3">
          {projects.slice(0, TOP_PROJECTS).map(project => (
            <li key={project.id}>
              <Link
                to={`/projects/${project.id}`}
                className="group block sm:grid sm:grid-cols-[8rem_1fr] sm:gap-4"
              >
                <span className="font-medium underline-offset-4 group-hover:text-accent group-hover:underline">
                  {project.name}
                </span>
                <span className="block text-muted">
                  {project.summary}
                  {project.work && ' (work)'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
