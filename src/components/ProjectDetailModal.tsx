import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/resumeData';
import { useModal } from '../hooks/useModal';
import { GithubIcon } from './GithubIcon';
import { ProjectImage } from './ProjectImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const hasLink = (url?: string) => Boolean(url && url !== '#');

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  useModal(project !== null, onClose);

  useEffect(() => {
    if (project) closeRef.current?.focus();
  }, [project]);

  if (!project) return null;

  const hasDemo = hasLink(project.demoUrl);
  const hasRepo = hasLink(project.githubUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        onClick={(e) => e.stopPropagation()}
        className="window flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line-strong bg-elevated px-5 py-4 sm:px-6">
          <div>
            <p className="meta text-accent">{project.categoryLabel}</p>
            <h2 id="project-dialog-title" className="mt-1 text-lg font-semibold tracking-tight text-ink">
              {project.name}
            </h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="icon-btn shrink-0" aria-label="Tutup">
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="overflow-hidden rounded-sm border border-line bg-canvas">
            <ProjectImage project={project} className="mx-auto aspect-[16/10] max-h-80 w-full object-contain" />
          </div>

          <p className="text-[15px] leading-relaxed text-ink-2">{project.description}</p>

          <div>
            <h3 className="meta">Teknologi</h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <li key={tech} className="rounded-sm border border-line-strong px-2.5 py-1 font-mono text-xs text-ink-2">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t border-line-strong px-5 py-4 sm:px-6">
          {hasDemo && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary">
              Buka demo
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
          )}
          {hasRepo && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
              <GithubIcon className="h-4 w-4" />
              Lihat repositori
            </a>
          )}
          {!hasDemo && !hasRepo && (
            <p className="text-sm text-ink-3">Proyek internal / klien — demo publik tidak tersedia.</p>
          )}
        </div>
      </div>
    </div>
  );
};
