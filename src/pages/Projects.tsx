import { useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import ContributionCalendar from '../components/ContributionCalendar';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import NotFound from './NotFound';

const mainProjects = projects.filter(project => !project.small);
const smallProjects = projects.filter(project => project.small);

/** Serves /projects and /projects/:id, which is the same page with a project open over it. */
export default function Projects() {
  const { id } = useParams();
  const project = projects.find(project => project.id === id);

  return id && !project ? <NotFound /> : <ProjectGrid openId={project?.id} />;
}

function ProjectGrid({ openId }: { openId?: string }) {
  const openProject = projects.find(project => project.id === openId);
  const { state, key } = useLocation();
  const navigate = useNavigate();
  const closedKey = useRef<string>(null);
  usePageTitle(openProject?.name ?? 'Projects');

  const close = () => {
    // Going back takes a moment. A second click meanwhile must not go back twice.
    if (closedKey.current === key) return;
    closedKey.current = key;

    if (state?.fromGrid) {
      navigate(-1);
    } else {
      // Opened by a link from elsewhere, so going back would leave the page.
      navigate('/projects', { replace: true, state: { keepScroll: true } });
    }
  };

  return (
    <>
      <PageHeader title="Projects">
        What I build at work and in my free time. Open a project to see how it works.
      </PageHeader>

      <section aria-label="Main projects">
        <ul className="grid gap-5 sm:grid-cols-2">
          {mainProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} wide={index === 0} />
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="mb-5 border-b border-line pb-2 text-lg font-semibold">Smaller projects</h2>
        <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {smallProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </section>

      <ContributionCalendar />

      {openProject && <ProjectModal key={openProject.id} project={openProject} onClose={close} />}
    </>
  );
}
