import { useEffect, useId, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { useLanguage } from '../i18n/useLanguage';
import { GithubIcon } from './Icons';

interface ProjectDetailsProps {
  project: ProjectItem;
  onClose: () => void;
}

export const ProjectDetails = ({ project, onClose }: ProjectDetailsProps) => {
  const { language, t } = useLanguage();
  const name = language === 'en' ? project.nameEn : project.name;
  const description = language === 'en' ? project.descriptionEn : project.description;
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const { style } = document.body;
    const previousOverflow = style.overflow;
    style.overflow = 'hidden';
    dialog.showModal();

    return () => {
      dialog.close();
      style.overflow = previousOverflow;
    };
  }, []);

  const dismiss = () => {
    dialogRef.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      className="m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-xl border border-gray-200 bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-zinc-950/75 dark:border-zinc-700 dark:bg-zinc-900 dark:text-gray-100"
    >
      <div className="sticky top-0 z-10 flex items-center gap-4 border-b border-gray-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900 sm:px-6">
        <h2 id={titleId} className="min-w-0 flex-1 break-words text-xl font-bold leading-tight sm:text-2xl">
          {name}
        </h2>
        <button
          type="button"
          onClick={dismiss}
          aria-label={t.projects.closeDetails}
          className="shrink-0 rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-zinc-800 dark:hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-4 p-4 sm:space-y-5 sm:p-6">
        <img
          src={project.img}
          alt={`${t.ui.screenshot} ${name}`}
          className="block max-h-[65dvh] w-full rounded-lg bg-gray-100 object-contain dark:bg-zinc-950"
        />

        <p className="whitespace-pre-line break-words text-sm leading-relaxed tracking-normal text-gray-700 dark:text-gray-200 sm:text-base">
          {description}
        </p>

        {project.techStack.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {project.techStack.map((stack) => (
              <li key={stack} className="stack-pill">
                {stack}
              </li>
            ))}
          </ul>
        )}

        {(project.demoUrl || project.githubUrl) && (
          <div className="flex flex-wrap gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md bg-blue-700 px-3 py-2 text-sm font-medium text-white no-underline hover:bg-blue-800 hover:text-white dark:text-white"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {t.projects.openDemo}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md border border-gray-300 px-3 py-2 text-sm font-medium no-underline hover:bg-gray-100 dark:border-zinc-600 dark:text-gray-200 dark:hover:bg-zinc-800"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                {t.ui.githubRepo}
              </a>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
};
