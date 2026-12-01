import { Link, useParams } from 'react-router-dom';
import { ArchitecturePlaceholder } from '../components/ArchitecturePlaceholder';
import { ContactCTA } from '../components/ContactCTA';
import { ArrowIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { projects } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) return <section className="not-found section-shell section-white"><span className="eyebrow">Project / unavailable</span><h1>This project is not in the archive.</h1><Link className="button button-outline" to="/projects">Return to projects <ArrowIcon /></Link></section>;
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <section className="detail-hero">
        <ArchitecturePlaceholder className="detail-hero-art" number={project.number} label={`${project.title} — approved project imagery pending`} variant={index} />
        <div className="detail-hero-overlay page-gutter"><span className="eyebrow light-eyebrow">Project / {project.number} · {project.category}</span><h1>{project.title}</h1></div>
      </section>
      <section className="detail-overview section-shell section-white page-gutter">
        <Reveal className="detail-overview-left"><span className="eyebrow"><i className="accent-dot" /> Overview / {project.number}</span><h2>{project.title}</h2><span className="detail-category">{project.category}</span></Reveal>
        <Reveal className="detail-overview-right" delay={100}><span className="eyebrow">Project note</span><p>{project.description}</p><p className="detail-pending">Project location, client, scope, scale and status have not been supplied. No additional project facts are assumed.</p></Reveal>
      </section>
      <section className="project-facts section-shell section-paper page-gutter">
        <span className="eyebrow"><i className="accent-dot" /> Project information</span>
        <div className="facts-grid"><div><span>Category</span><strong>{project.category}</strong></div><div><span>Project type</span><strong>Not supplied</strong></div><div><span>Location</span><strong>Not supplied</strong></div><div><span>Project status</span><strong>Not supplied</strong></div></div>
      </section>
      <section className="detail-gallery section-shell section-white">
        <div className="gallery-heading page-gutter"><span className="eyebrow"><i className="accent-dot" /> Project gallery / {project.number}</span><p>Approved photography for this project has not yet been provided.</p></div>
        <div className="gallery-grid page-gutter"><Reveal className="gallery-main"><ArchitecturePlaceholder number={`${project.number}.1`} label={`Gallery image pending for ${project.title}`} variant={index} /></Reveal><Reveal className="gallery-side"><ArchitecturePlaceholder number={`${project.number}.2`} label={`Gallery detail pending for ${project.title}`} variant={index + 1} /><span className="gallery-side-note">Gallery / detail image pending</span></Reveal></div>
      </section>
      <section className="detail-thinking section-shell section-paper page-gutter"><span className="eyebrow"><i className="accent-dot" /> Design context</span><div><h2>Considered in its context.</h2><p>This entry is named in the studio's supplied project list. A verified design narrative has not been supplied, so this space is reserved for the studio's project-specific approach.</p></div></section>
      <nav className="project-pagination page-gutter" aria-label="Project navigation">
        <Link to={`/projects/${previous.slug}`} className="pagination-card pagination-prev"><span className="eyebrow">← Previous / {previous.number}</span><h2>{previous.title}</h2><span className="pagination-link">View project <ArrowIcon /></span></Link>
        <Link to={`/projects/${next.slug}`} className="pagination-card pagination-next"><span className="eyebrow">Next / {next.number} →</span><h2>{next.title}</h2><span className="pagination-link">View project <ArrowIcon /></span></Link>
      </nav>
      <ContactCTA />
    </>
  );
}
