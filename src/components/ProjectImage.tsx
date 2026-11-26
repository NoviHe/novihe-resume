import React, { useState } from 'react';
import type { ProjectItem } from '../data/resumeData';

interface ProjectImageProps {
  project: ProjectItem;
  className?: string;
  eager?: boolean;
}

/** Project screenshot with a neutral monogram fallback when the file is missing. */
export const ProjectImage: React.FC<ProjectImageProps> = ({ project, className = '', eager = false }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`${className} flex items-center justify-center bg-elevated`} role="img" aria-label={project.name}>
        <span className="font-mono text-sm text-ink-3">{project.categoryLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={project.img}
      alt={`Tangkapan layar ${project.name}`}
      loading={eager ? 'eager' : 'lazy'}
      className={className}
      onError={() => setFailed(true)}
    />
  );
};
