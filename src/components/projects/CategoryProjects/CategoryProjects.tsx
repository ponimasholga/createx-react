'use client';

import { ProjectCard } from '@/components/ui/kit/ProjectCard/ProjectCard';
import { ProjectPreviewType } from '@/types/strapi'
import { styles } from './CategoryProjects.styles';

interface CategoryProjectsProps {
  projects: ProjectPreviewType[] | null;
}

export default function CategoryProjects({ projects }: CategoryProjectsProps) {
  const slots = styles();

  if (!projects || projects.length === 0) {
    return (
      <div className={slots.base()}>
        <p>No projects found for this category.</p>
      </div>
    );
  }

  return (
    <div className={slots.base()}>
      <div className={slots.list()}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.documentId || index}
            item={project}
          />
        ))}
      </div>
      
    </div>
  );
}