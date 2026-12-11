import { useState } from 'react';
import { projects, type ProjectItem } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetails } from '../components/ProjectDetails';
import { useLanguage } from '../i18n/useLanguage';

export const ProjectsPage = () => {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section className="content">
      <div className="mx-auto w-full max-w-[75ch] px-3">
        <h1 className="page-title">{t.projects.title}</h1>

        <div className="grid grid-cols-1 gap-5 pb-5 sm:grid-cols-2 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={() => setSelectedProject(project)} />
          ))}
        </div>
      </div>

      {selectedProject && <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
};
