import { useRef } from 'react';
import { FiMaximize2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { stackIcons } from '../data/stackIcons';
import { useT } from '../hooks/useLang';

interface ProjectCardProps {
  project: Project;
  /** Takes a whole row. */
  wide?: boolean;
}

export default function ProjectCard({ project, wide = false }: ProjectCardProps) {
  const { id, name, small, work, date, description, stack, image } = project;
  const link = useRef<HTMLAnchorElement>(null);
  const t = useT();

  return (
    <li
      className={`group relative flex flex-col rounded-xl border border-line bg-bg p-2 transition-colors hover:border-accent has-focus-visible:border-accent ${
        wide ? 'sm:col-span-full' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-t-lg ${wide ? 'aspect-8/5 sm:aspect-9/4' : 'aspect-8/5'}`}
      >
        <div className="size-full origin-top transition-transform duration-300 motion-safe:group-hover:scale-[1.03]">
          <img
            src={image.src}
            alt=""
            loading={small ? 'lazy' : undefined}
            className="size-full origin-top-left object-cover"
            style={{ objectPosition: image.cardPosition ?? 'top', transform: image.cardTransform }}
          />
        </div>
        <div className={`image-fade absolute -inset-x-1 -bottom-px ${small ? 'h-3/5' : 'h-1/2'}`} />
      </div>

      {/* Pulled up, so that the name sits on the blurred part of the image. */}
      <div className={`z-1 flex flex-1 flex-col px-2.5 pb-2 ${small ? '-mt-8' : '-mt-10 sm:px-3'}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h3 className={`leading-snug font-semibold ${small ? 'text-lg' : 'text-2xl'}`}>
            {/* Covers the whole card. The state tells the page to open the details in place. */}
            <Link
              ref={link}
              to={`/projects/${id}`}
              state={{ fromGrid: true, keepScroll: true }}
              className="after:absolute after:inset-0"
            >
              {name}
            </Link>
          </h3>
          {work && <span className="mr-auto rounded-sm bg-fg px-1.5 text-sm font-medium text-bg">{t('Work', 'Trabalho')}</span>}
          {date && <span className="text-sm text-muted">{date}</span>}
        </div>

        <p className={`mt-1.5 ${small ? 'text-sm' : 'text-base'}`}>{description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {/* Above the link, to show each name on hover, so a click has to be passed on to it. */}
          <ul
            className="relative z-10 flex cursor-pointer items-center gap-2.5 text-muted"
            onClick={() => link.current?.click()}
          >
            {stack.map(item => {
              const Icon = stackIcons[item];
              return Icon ? (
                <li key={item} title={item}>
                  <Icon size={18} aria-hidden="true" />
                  <span className="sr-only">{item}</span>
                </li>
              ) : null;
            })}
          </ul>
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 group-hover:underline"
          >
            {t('Details', 'Detalhes')}
            <FiMaximize2 size={13} />
          </span>
        </div>
      </div>
    </li>
  );
}
