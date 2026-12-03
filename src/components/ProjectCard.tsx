import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { MediaFrame } from './MediaFrame';

type ProjectCardProps = {
  project: Project;
  variant?: 'gallery' | 'editorial';
  eager?: boolean;
};

const prefetchedUrls = new Set<string>();

function prefetchImage(url?: string) {
  if (!url || prefetchedUrls.has(url)) return;
  prefetchedUrls.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
}

export function ProjectCard({ project, variant = 'editorial', eager = false }: ProjectCardProps) {
  const handlePrefetch = () => {
    prefetchImage(project.coverImage);
    const firstGallery = project.gallery[0];
    if (firstGallery?.kind === 'image') {
      prefetchImage(firstGallery.src);
    }
  };

  return (
    <article className={`project-card${variant === 'gallery' ? ' project-card-gallery' : ''}`}>
      <Link
        className="project-card-link"
        to={`/projects/${project.slug}`}
        aria-label={`View project ${project.number}: ${project.title}`}
        onMouseEnter={handlePrefetch}
        onFocus={handlePrefetch}
      >
        <div className="project-card-media">
          <MediaFrame
            src={project.coverImage}
            alt={project.coverAlt}
            archetype={project.archetype}
            plateCode={project.number}
            studyLabel={project.category}
            tone="light"
            loading={eager ? 'eager' : 'lazy'}
            priority={eager}
            sizes="(max-width: 640px) 96vw, (max-width: 1024px) 48vw, 33vw"
          />
          <span className="project-card-view" aria-hidden="true">
            View
          </span>
        </div>

        <div className="project-card-meta">
          <h3>{project.title}</h3>
          <span className="project-category">{project.category}</span>
        </div>
      </Link>
    </article>
  );
}
