import { Link, useParams } from 'react-router-dom';
import { ContactCTA } from '../components/ContactCTA';
import { ArrowIcon } from '../components/Icons';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { projects, type Project, type ProjectGalleryItem } from '../data/projects';

function renderGalleryMedia(
  item: ProjectGalleryItem,
  project: Project,
  options?: { loading?: 'lazy' | 'eager'; sizes?: string },
) {
  if (item.kind === 'image') {
    return (
      <MediaFrame
        src={item.src}
        alt={item.alt}
        archetype={project.archetype}
        imgClassName={item.cropClass}
        loading={options?.loading ?? 'lazy'}
        sizes={options?.sizes}
      />
    );
  }
  return (
    <MediaFrame
      archetype={item.archetype}
      plateCode={item.plateCode}
      studyLabel={item.studyLabel}
      alt={item.caption}
    />
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];

  if (!project) {
    return (
      <section className="not-found section-offwhite page-gutter">
        <span className="eyebrow">
          <i className="accent-dot" aria-hidden="true" />
          Unavailable
        </span>
        <h1>This project is not in the archive.</h1>
        <p>Return to the portfolio index to explore all ten projects.</p>
        <div className="not-found-actions">
          <Link className="button button-dark" to="/projects">
            Return to Projects <ArrowIcon />
          </Link>
        </div>
      </section>
    );
  }

  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const infoItems = [
    { label: 'Project Type', value: project.facts.projectType },
    { label: 'Category', value: project.category },
    ...(project.facts.location && project.facts.location !== 'Not supplied'
      ? [{ label: 'Location', value: project.facts.location }]
      : []),
    { label: 'Scope of Work', value: project.facts.scope },
    { label: 'Project Status', value: project.facts.status },
  ];

  const comp01 = project.gallery[0];
  const comp02 = project.gallery.slice(1, 3);
  const comp03 = project.gallery.length === 5 ? undefined : project.gallery[3];
  const comp04 = project.gallery.length === 5 ? project.gallery.slice(3, 5) : project.gallery.slice(4, 6);
  const comp05 = project.gallery.length === 5 ? undefined : project.gallery[6];

  return (
    <div className="project-detail-page">
      {/* 01 — FULL-WIDTH ARCHITECTURAL HERO */}
      <section className="detail-hero" aria-label={project.title}>
        <div className="detail-hero-backdrop" aria-hidden="true">
          <MediaFrame
            src={project.coverImage}
            alt={project.coverAlt}
            archetype={project.archetype}
            plateCode={project.number}
            studyLabel={project.category}
            tone="dark"
            loading="eager"
            priority
            sizes="100vw"
            className="detail-hero-media"
          />
          <div className="detail-hero-scrim" />
        </div>

        <div className="detail-hero-inner page-gutter">
          <div className="detail-hero-meta hero-animate-heading">
            <span className="detail-hero-num">{project.number}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
          </div>
          <h1 className="hero-animate-subtitle">{project.title}</h1>
        </div>
      </section>

      {/* 02 — EDITORIAL TWO-COLUMN INTRODUCTION & PROJECT INFORMATION */}
      <section className="detail-intro">
        <div className="page-gutter detail-intro-grid">
          <Reveal className="detail-intro-image">
            <MediaFrame
              src={project.coverImage}
              alt={project.coverAlt}
              archetype={project.archetype}
              plateCode={project.number}
              studyLabel={project.category}
              tone="light"
              loading="eager"
              sizes="(max-width: 900px) 96vw, 48vw"
              className="detail-intro-frame"
            />
          </Reveal>

          <Reveal className="detail-intro-copy" delay={80}>
            <span className="detail-intro-category">{project.category}</span>
            <h2>{project.title}</h2>
            <p className="detail-intro-lead">{project.overview}</p>
            <p className="detail-intro-body">{project.designIntent}</p>

            <dl className="detail-info-list">
              {infoItems.map((item) => (
                <div key={item.label} className="detail-info-row">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 03 — ARCHITECTURAL IMAGE GALLERY & DESIGN DESCRIPTION */}
      <section className="detail-gallery" aria-label={`${project.title} gallery`}>
        <div className="page-gutter detail-gallery-stack">
          {comp01 && (
            <Reveal className="gallery-comp-full">
              <div className="gallery-frame-wide">
                {renderGalleryMedia(comp01, project, { loading: 'eager', sizes: '(max-width: 768px) 96vw, 96vw' })}
              </div>
            </Reveal>
          )}

          <div className="detail-design-note">
            <Reveal className="detail-design-note-grid">
              <div className="detail-design-note-label">
                <span>Design Approach</span>
              </div>
              <div className="detail-design-note-copy">
                <h3>Considered within its context.</h3>
                <p>{project.designApproach}</p>
              </div>
            </Reveal>
          </div>

          {comp02.length === 2 && (
            <div className="gallery-comp-pair">
              {comp02.map((item, idx) => (
                <Reveal key={item.caption} delay={idx * 70} className="gallery-frame-equal">
                  {renderGalleryMedia(item, project, { sizes: '(max-width: 768px) 96vw, 48vw' })}
                </Reveal>
              ))}
            </div>
          )}

          {comp02.length === 1 && (
            <Reveal className="gallery-comp-full">
              <div className="gallery-frame-wide">
                {renderGalleryMedia(comp02[0], project, { sizes: '(max-width: 768px) 96vw, 96vw' })}
              </div>
            </Reveal>
          )}

          {comp03 && (
            <Reveal className="gallery-comp-full">
              <div className="gallery-frame-wide">
                {renderGalleryMedia(comp03, project, { sizes: '(max-width: 768px) 96vw, 96vw' })}
              </div>
            </Reveal>
          )}

          {comp04.length === 2 && (
            <div className="gallery-comp-asymmetric">
              {comp04.map((item, idx) => (
                <Reveal key={item.caption} delay={idx * 70} className="gallery-frame-balanced">
                  {renderGalleryMedia(item, project, { sizes: '(max-width: 768px) 96vw, 55vw' })}
                </Reveal>
              ))}
            </div>
          )}

          {comp05 && (
            <Reveal className="gallery-comp-full">
              <div className="gallery-frame-wide">
                {renderGalleryMedia(comp05, project, { sizes: '(max-width: 768px) 96vw, 96vw' })}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 04 — PREVIOUS / NEXT PROJECT NAVIGATION */}
      <nav className="project-pagination" aria-label="Project navigation">
        <div className="page-gutter project-pagination-grid">
          <Link to={`/projects/${previous.slug}`} className="pagination-card pagination-prev">
            <div className="pagination-thumb">
              <MediaFrame
                src={previous.coverImage}
                alt={previous.coverAlt}
                archetype={previous.archetype}
                plateCode={previous.number}
                sizes="180px"
              />
            </div>
            <div className="pagination-meta">
              <span className="pagination-kicker">← Previous Project · {previous.number}</span>
              <h3>{previous.title}</h3>
            </div>
          </Link>

          <Link to={`/projects/${next.slug}`} className="pagination-card pagination-next">
            <div className="pagination-meta">
              <span className="pagination-kicker">Next Project · {next.number} →</span>
              <h3>{next.title}</h3>
            </div>
            <div className="pagination-thumb">
              <MediaFrame
                src={next.coverImage}
                alt={next.coverAlt}
                archetype={next.archetype}
                plateCode={next.number}
                sizes="180px"
              />
            </div>
          </Link>
        </div>
      </nav>

      {/* 05 — MINIMAL WARM OFF-WHITE CONTACT CTA */}
      <ContactCTA
        eyebrow="Commission Enquiry"
        heading="Have a Similar Project in Mind?"
        description="Tell us about your site, program and architectural ambitions."
        ctaLabel="Contact Us"
      />
    </div>
  );
}
