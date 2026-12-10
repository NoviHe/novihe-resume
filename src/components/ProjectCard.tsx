import type { ProjectItem } from '../data/projects';
import { GithubIcon } from './Icons';
import { useLanguage } from '../i18n/useLanguage';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { language, t } = useLanguage();
  const name = language === 'en' ? project.nameEn : project.name;
  const description = language === 'en' ? project.descriptionEn : project.description;
  const primaryLink = project.demoUrl || project.githubUrl;
  const hasGithub = Boolean(project.githubUrl);

  const image = (
    <img
      src={project.img}
      alt={`${t.ui.screenshot} ${name}`}
      loading="lazy"
      className="aspect-video w-full object-cover object-top sm:h-36"
    />
  );

  const title = <span className="transition-colors duration-200 group-hover:text-blue-600">{name}</span>;

  return (
    <article className="relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md dark:border-gray-800 dark:bg-zinc-800/50">
      {primaryLink ? (
        <a
          href={primaryLink}
          target="_blank"
          rel="noreferrer"
          className="block overflow-hidden no-underline"
          aria-label={`${t.ui.openProject} ${name}`}
        >
          {image}
        </a>
      ) : (
        <div className="block overflow-hidden">{image}</div>
      )}

      <div className="flex flex-1 flex-col p-3">
        <h2 className="mb-2 mt-0 text-xl font-bold leading-snug tracking-tight text-gray-900 dark:text-white">
          {primaryLink ? (
            <a
              href={primaryLink}
              target="_blank"
              rel="noreferrer"
              className="group text-gray-900 no-underline hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h2>

        <p className="line-clamp-2 text-sm font-normal leading-6 tracking-normal text-gray-700 dark:text-gray-400">
          {description}
        </p>

        <div className="mt-auto flex items-end gap-3 pt-4">
          <div className="flex flex-1 flex-wrap gap-2">
            {project.techStack.map((stack) => (
              <span key={stack} className="stack-pill">
                {stack}
              </span>
            ))}
          </div>

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              title={`${t.ui.githubRepo} ${name}`}
              aria-label={`${t.ui.githubRepo} ${name}`}
              className="mb-0.5 shrink-0 text-gray-400 no-underline transition-colors duration-200 hover:text-gray-900 dark:text-gray-500 dark:hover:text-gray-100"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
