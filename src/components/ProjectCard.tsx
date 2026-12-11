import type { ProjectItem } from '../data/projects';
import { useLanguage } from '../i18n/useLanguage';
import { GithubIcon } from './Icons';

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: () => void;
}

export const ProjectCard = ({ project, onOpen }: ProjectCardProps) => {
  const { language, t } = useLanguage();
  const name = language === 'en' ? project.nameEn : project.name;
  const description = language === 'en' ? project.descriptionEn : project.description;

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md dark:border-gray-800 dark:bg-zinc-800/50">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${t.ui.openProject} ${name}`}
        className="absolute inset-0 z-10 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        onClick={onOpen}
      />

      <img
        src={project.img}
        alt={`${t.ui.screenshot} ${name}`}
        loading="lazy"
        className="aspect-video w-full object-cover object-top sm:h-36"
      />

      <div className="flex flex-1 flex-col p-3">
        <h2 className="mb-2 mt-0 break-words text-xl font-bold leading-snug tracking-tight text-gray-900 transition-colors group-hover:text-blue-700 group-focus-within:text-blue-700 dark:text-white dark:group-hover:text-blue-400 dark:group-focus-within:text-blue-400">
          {name}
        </h2>

        <p className="line-clamp-2 text-sm font-normal leading-6 tracking-normal text-gray-700 dark:text-gray-400">
          {description}
        </p>

        {(project.techStack.length > 0 || project.githubUrl) && (
          <div className="mt-auto flex items-center gap-2 pt-4">
            {project.techStack.length > 0 && (
              <div className="flex min-w-0 flex-1 flex-wrap gap-2">
                {project.techStack.map((stack) => (
                  <span key={stack} className="stack-pill">
                    {stack}
                  </span>
                ))}
              </div>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t.ui.githubRepo} ${name}`}
                title={`${t.ui.githubRepo} ${name}`}
                className="relative z-20 ml-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-zinc-700 dark:hover:text-white"
              >
                <GithubIcon className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
