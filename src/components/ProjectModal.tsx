import { useLayoutEffect, useRef, type MouseEvent } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiX } from 'react-icons/fi';
import type { Project } from '../data/projects';
import { stackIcons } from '../data/stackIcons';
import { useT } from '../hooks/useLang';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { name, work, date, details, features, code, stack, image, links } = project;
  const dialog = useRef<HTMLDialogElement>(null);
  const t = useT();

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    // Closing it before it is removed gives the focus back to the card.
    return () => element.close();
  }, []);

  const closeOnBackdrop = (event: MouseEvent) => {
    // The content fills the dialog, so only the backdrop has the dialog itself as the target.
    if (event.target === dialog.current) onClose();
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-name"
      onClick={closeOnBackdrop}
      onCancel={event => {
        // Esc. The dialog goes away when the address changes.
        event.preventDefault();
        onClose();
      }}
      className="project-modal m-auto w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-lg border border-line bg-bg text-fg"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t('Close', 'Fechar')}
        className="absolute top-3 right-3 z-10 rounded-full border border-line bg-bg p-2 hover:text-accent"
      >
        <FiX size={18} />
      </button>

      <div className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain p-5 sm:max-h-[calc(100dvh-4rem)] sm:p-8">
        <header>
          <h2 id="project-name" className="text-3xl leading-tight font-bold pr-12">{name}</h2>
          {date && <p className="mt-1 text-muted">{date}</p>}
          {work && (
            <p className="mt-1 text-muted">
              {t(
                'Built as part of my job. It belongs to the company.',
                'Feito como parte do meu trabalho. Pertence à empresa.'
              )}
            </p>
          )}
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
            {stack.map(item => {
              const Icon = stackIcons[item];
              return (
                <li key={item} className="flex items-center gap-1.5">
                  {Icon && <Icon size={18} aria-hidden="true" className="text-muted" />}
                  {item}
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md border border-line px-3.5 py-1.5 font-medium hover:border-accent hover:text-accent"
              >
                {label === 'GitHub' ? <FaGithub size={16} /> : <FiExternalLink size={16} />}
                {label}
              </a>
            ))}
          </div>
        </header>

        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="mt-6 h-auto rounded-md border border-line"
        />

        <div className="mt-7 max-w-[39rem] space-y-4">
          {details.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <h3 className="mt-7 text-lg font-semibold">{t('Highlights', 'Destaques')}</h3>
        <ul className="mt-2 max-w-[39rem] list-disc space-y-1.5 pl-5 marker:text-muted">
          {features.map(feature => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        {code && (
          <>
            <p className="mt-7">{code.caption}</p>
            <pre className="code-block mt-3" tabIndex={0} aria-label={t(`${name} code sample`, `Exemplo de código de ${name}`)}>
              <code>{code.source}</code>
            </pre>
          </>
        )}
      </div>
    </dialog>
  );
}
