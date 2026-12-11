import type { ProjectItem } from '../data/projects';
import { useLanguage } from '../i18n/useLanguage';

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

        {project.techStack.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {project.techStack.map((stack) => (
              <span key={stack} className="stack-pill">
                {stack}
              </span>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${t.ui.openProject} ${name}`}
        className="absolute inset-0 z-10 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        onClick={onOpen}
      />
    </article>
  );
};
