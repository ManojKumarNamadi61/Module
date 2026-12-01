import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { projects, categoryFilters, type ProjectCategory } from '../data/projects';
import { ArrowIcon } from '../components/Icons';

export function ProjectsPage() {
  const [active, setActive] = useState<(typeof categoryFilters)[number]>('All Projects');
  const filtered = useMemo(() => active === 'All Projects' ? projects : projects.filter((project) => project.category === active), [active]);
  const regular = active === 'All Projects' ? filtered.slice(0, 9) : filtered.filter((project) => project.number !== '10');
  const featured = active === 'All Projects' ? projects[9] : active === 'Residential' ? projects[9] : undefined;
  const visibleFeatured = featured && filtered.some((item) => item.slug === featured.slug) ? featured : undefined;

  return (
    <>
      <PageHero eyebrow="Portfolio / 01" title="Projects" description="A considered collection of work across places, purposes and scales." variant={2} />
      <section className="archive section-shell section-white">
        <div className="archive-topline page-gutter"><span className="eyebrow"><i className="accent-dot" /> Selected works / 01—10</span><span className="archive-count">{String(filtered.length).padStart(2, '0')} projects</span></div>
        <div className="filter-wrap page-gutter" role="group" aria-label="Filter projects by category">
          {categoryFilters.map((category) => <button key={category} type="button" className={`filter-pill${active === category ? ' filter-active' : ''}`} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}
        </div>
        <div className="project-grid archive-grid page-gutter" aria-live="polite" aria-relevant="additions removals">
          {regular.map((project, index) => <Reveal key={project.slug} delay={(index % 3) * 65}><ProjectCard project={project} index={index} /></Reveal>)}
        </div>
        {visibleFeatured && <Reveal className="featured-project-wrap page-gutter"><article className="featured-project"><Link to={`/projects/${visibleFeatured.slug}`} className="featured-project-link" aria-label={`View project ${visibleFeatured.number}: ${visibleFeatured.title}`}><div className="featured-project-art"><div><span className="eyebrow light-eyebrow">Featured / {visibleFeatured.number}</span><h2>{visibleFeatured.title}</h2><span className="featured-category">{visibleFeatured.category}</span><span className="featured-action">Explore project <ArrowIcon /></span></div><div className="featured-placeholder"><span>Approved imagery pending</span><span className="featured-drawing" aria-hidden="true"><i /><i /><i /><i /><i /></span></div></div></Link></article></Reveal>}
        {filtered.length === 0 && <p className="empty-state page-gutter">No projects match this category.</p>}
        <div className="archive-note page-gutter"><span>Project imagery is awaiting approved studio assets.</span><span>Index / {filtered.length.toString().padStart(2, '0')}</span></div>
      </section>
    </>
  );
}
