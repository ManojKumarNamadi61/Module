import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { ArrowIcon } from './Icons';
import { ArchitecturePlaceholder } from './ArchitecturePlaceholder';

type ProjectCardProps = { project: Project; index?: number; featured?: boolean };

export function ProjectCard({ project, index = 0, featured = false }: ProjectCardProps) {
  return (
    <article className={`project-card${featured ? ' project-card-featured' : ''}`}>
      <Link className="project-card-link" to={`/projects/${project.slug}`} aria-label={`View project ${project.number}: ${project.title}`}>
        <div className="project-card-media">
          <ArchitecturePlaceholder number={project.number} label="Approved project image pending" variant={index} />
          <span className="project-card-arrow"><ArrowIcon /></span>
        </div>
        <div className="project-card-meta">
          <span className="project-number">{project.number} <i aria-hidden="true">/</i> {project.category}</span>
          <h3>{project.title}</h3>
        </div>
      </Link>
    </article>
  );
}
