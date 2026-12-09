import { resumeData } from '../data/resumeData';
import { ProjectCard } from '../components/ProjectCard';
import { useLanguage } from '../i18n/useLanguage';

export const ProjectsPage = () => {
  const { t } = useLanguage();

  return (
    <section className="content">
      <div className="mx-auto w-full max-w-[75ch] px-3">
        <h1 className="mb-10 text-center text-3xl font-bold sm:text-[2rem]">{t.projects.title}</h1>

        <div className="grid grid-cols-1 gap-5 py-5 sm:grid-cols-2 md:grid-cols-3">
          {resumeData.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
