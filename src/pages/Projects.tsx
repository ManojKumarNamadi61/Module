import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { categoryFilters, projects } from '../data/projects';

export function ProjectsPage() {
  const [active, setActive] = useState<(typeof categoryFilters)[number]>('All Projects');

  const filtered = useMemo(
    () => (active === 'All Projects' ? projects : projects.filter((project) => project.category === active)),
    [active],
  );

  return (
    <div className="projects-page">
      {/* 01 — CENTERED EDITORIAL INTRODUCTION */}
      <section className="projects-intro">
        <div className="page-gutter projects-intro-inner">
          <Reveal>
            <h1>Projects</h1>
            <p>
              Selected architectural works across spiritual, residential, educational, institutional and recreational environments.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 02 — MINIMAL TEXT-BASED CATEGORY FILTER */}
      <section className="projects-filter-section" aria-label="Filter projects">
        <div className="page-gutter">
          <div className="projects-filter-bar" role="group" aria-label="Filter projects by category">
            {categoryFilters.map((category) => (
              <button
                key={category}
                type="button"
                className={`projects-filter-btn${active === category ? ' projects-filter-btn-active' : ''}`}
                aria-pressed={active === category}
                onClick={() => setActive(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — UNIFORM THREE-COLUMN ARCHITECTURAL GALLERY (01–10) */}
      <section className="projects-gallery" aria-label="Project gallery">
        <div className="page-gutter">
          {filtered.length > 0 ? (
            <div className="projects-gallery-grid" aria-live="polite">
              {filtered.map((project, index) => (
                <Reveal key={project.slug} delay={(index % 3) * 45}>
                  <ProjectCard project={project} variant="gallery" eager={index < 6} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="empty-state">No projects match this category.</p>
          )}
        </div>
      </section>
    </div>
  );
}
