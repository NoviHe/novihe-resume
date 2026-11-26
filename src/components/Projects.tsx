import React, { useCallback, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import type { ProjectItem } from '../data/resumeData';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ProjectImage } from './ProjectImage';
import { Section } from './Section';

type Filter = 'ALL' | ProjectItem['category'];

const INITIAL_COUNT = 4;

const countOf = (key: Filter) =>
  key === 'ALL' ? resumeData.projects.length : resumeData.projects.filter((p) => p.category === key).length;

const filters: { label: string; key: Filter }[] = [
  { label: 'Semua', key: 'ALL' },
  { label: 'Laravel', key: 'laravel' },
  { label: 'PHP', key: 'php' },
  { label: 'Android', key: 'kotlin' },
  { label: 'IoT', key: 'iot' },
];

const hasLink = (url?: string) => Boolean(url && url !== '#');

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<Filter>('ALL');
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const closeModal = useCallback(() => setModalProject(null), []);

  const filteredProjects =
    selectedFilter === 'ALL'
      ? resumeData.projects
      : resumeData.projects.filter((p) => p.category === selectedFilter);

  const displayedProjects = isExpanded ? filteredProjects : filteredProjects.slice(0, INITIAL_COUNT);

  return (
    <Section id="projects" index="03" title="Proyek">
      <div role="group" aria-label="Filter kategori proyek" className="flex flex-wrap gap-1.5">
        {filters.map((f) => {
          const active = selectedFilter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelectedFilter(f.key);
                setIsExpanded(false);
              }}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-sm border px-3 font-mono text-[13px] transition-colors duration-150 ${
                active
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-line text-ink-2 hover:border-line-strong hover:text-ink'
              }`}
            >
              {f.label}
              <span className={`text-xs ${active ? 'text-accent/70' : 'text-ink-3'}`}>{countOf(f.key)}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {displayedProjects.map((project) => (
          <li key={project.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setModalProject(project)}
              className="block overflow-hidden rounded-sm border border-line-strong bg-surface text-left transition-colors duration-150 group-hover:border-accent"
              aria-label={`Lihat detail ${project.name}`}
            >
              <ProjectImage
                project={project}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </button>

            <p className="meta mt-4">{project.categoryLabel}</p>
            <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight text-ink">
              <button
                type="button"
                onClick={() => setModalProject(project)}
                className="text-left transition-colors duration-150 hover:text-accent"
              >
                {project.name}
              </button>
            </h3>
            <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-2">{project.description}</p>
            <p className="meta mt-3">{project.techStack.join(' · ')}</p>

            {(hasLink(project.demoUrl) || hasLink(project.githubUrl)) && (
              <div className="mt-4 flex items-center gap-5">
                {hasLink(project.demoUrl) && (
                  <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-link">
                    Demo <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                )}
                {hasLink(project.githubUrl) && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-link">
                    Kode sumber <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>

      {filteredProjects.length > INITIAL_COUNT && (
        <div className="mt-12">
          <button type="button" onClick={() => setIsExpanded((v) => !v)} className="btn-secondary">
            {isExpanded
              ? 'Tampilkan lebih sedikit'
              : `Tampilkan semua proyek (${filteredProjects.length})`}
          </button>
        </div>
      )}

      <ProjectDetailModal project={modalProject} onClose={closeModal} />
    </Section>
  );
};
