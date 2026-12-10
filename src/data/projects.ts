interface ProjectContent {
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  img: string;
  demoUrl?: string;
  githubUrl?: string;
  techStack?: string[];
  order?: number;
}

export interface ProjectItem extends ProjectContent {
  id: string;
  techStack: string[];
}

const projectFiles = import.meta.glob<ProjectContent>('./projects/*.json', {
  eager: true,
  import: 'default',
});

export const projects: ProjectItem[] = Object.entries(projectFiles)
  .map(([path, project]) => ({
    ...project,
    id: path.slice('./projects/'.length, -'.json'.length),
    img: project.img.startsWith('/') ? `${import.meta.env.BASE_URL}${project.img.slice(1)}` : project.img,
    techStack: project.techStack ?? [],
  }))
  .sort((first, second) => (first.order ?? 1000) - (second.order ?? 1000) || first.name.localeCompare(second.name));
