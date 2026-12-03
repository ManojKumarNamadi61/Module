import { Link } from 'react-router-dom';
import { CapabilitiesShowcase } from '../components/CapabilitiesShowcase';
import { ArrowIcon } from '../components/Icons';
import { MediaFrame } from '../components/MediaFrame';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { projects } from '../data/projects';
import { studioMedia } from '../data/studio';

export function HomePage() {
  const featuredProject = projects.find((project) => project.slug === 'hare-krishna-gokula-kshetram') ?? projects[2];
  const showcaseSlugs = ['srihari-raju-farm-house', 'mgu-engineering-colleges', 'bheemavaram-farm-house'];
  const showcaseProjects = showcaseSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      {/* 01 — MONUMENTAL FULL-BLEED ARCHITECTURAL HERO (UNMODIFIED) */}
      <section className="home-hero" aria-label="Module Space Architects introduction">
        <div className="home-hero-backdrop" aria-hidden="true">
          <img
            src={studioMedia.homeHero}
            alt="Module Space Architects illuminated architectural complex and manicured gardens at dusk"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="home-hero-image"
          />
          <div className="home-hero-overlay" />
        </div>

        <div className="home-hero-content page-gutter">
          <h1 className="hero-animate-heading">
            Architecture
            <br />
            Beyond Boundaries.
          </h1>
          <p className="hero-animate-subtitle">
            Creating thoughtful spaces through architectural vision, spatial intelligence and design precision.
          </p>
          <div className="home-hero-actions">
            <Link className="hero-btn hero-btn-primary hero-animate-cta-1" to="/projects">
              <span>Explore Projects</span>
              <ArrowIcon size={15} className="hero-btn-arrow" />
            </Link>
            <Link className="hero-btn hero-btn-secondary hero-animate-cta-2" to="/contact">
              <span>Start a Project</span>
              <ArrowIcon size={15} className="hero-btn-arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* 02 — ARCHITECTURAL STUDIO INTRODUCTION */}
      <section id="studio" className="editorial-intro-section">
        <div className="page-gutter editorial-intro-grid">
          <Reveal className="editorial-intro-copy">
            <span className="section-label">The Studio</span>
            <h2>Architecture Designed Around Life.</h2>
            <p>
              Module Space Architects creates thoughtful architectural environments through design vision, spatial understanding and technical precision.
            </p>
            <Link className="text-link" to="/about">
              Explore the Studio <ArrowIcon size={15} />
            </Link>
          </Reveal>

          <Reveal className="editorial-intro-media" delay={90}>
            <figure className="editorial-vertical-figure">
              <div className="editorial-vertical-frame">
                <MediaFrame
                  src={studioMedia.homeAbout}
                  alt="Illuminated architectural pavilion framed within landscape grounds at dusk"
                  archetype="stadium"
                  loading="eager"
                  sizes="(max-width: 900px) 96vw, 44vw"
                />
              </div>
              <figcaption className="editorial-media-caption">
                <span>Module Space Architects</span>
                <span>Hyderabad, India</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 03 — FEATURED ARCHITECTURAL EXPERIENCE */}
      <section className="featured-experience-section" aria-label="Featured architectural project">
        <div className="featured-experience-backdrop" aria-hidden="true">
          <MediaFrame
            src={studioMedia.footerBackdrop}
            alt="Aerial view of terraced stone architecture in landscape"
            archetype="yadadri"
            tone="dark"
          />
          <div className="featured-experience-scrim" />
        </div>

        <div className="page-gutter featured-experience-inner">
          <Reveal className="featured-experience-panel">
            <div className="featured-panel-col featured-panel-title">
              <span className="section-label">Featured Work · {featuredProject.number}</span>
              <h3>{featuredProject.title}</h3>
              <span className="featured-panel-category">{featuredProject.category}</span>
            </div>

            <div className="featured-panel-col featured-panel-thumb">
              <div className="featured-panel-frame">
                <MediaFrame
                  src={featuredProject.coverImage}
                  alt={featuredProject.coverAlt}
                  archetype={featuredProject.archetype}
                />
              </div>
            </div>

            <div className="featured-panel-col featured-panel-summary">
              <p>{featuredProject.overview}</p>
              <Link className="text-link" to={`/projects/${featuredProject.slug}`}>
                View Project <ArrowIcon size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 — SELECTED WORKS (THREE-COLUMN EDITORIAL GALLERY) */}
      <section className="editorial-three-section">
        <div className="page-gutter">
          <Reveal className="editorial-section-top">
            <div>
              <span className="section-label">Portfolio</span>
              <h2>Selected Works</h2>
            </div>
            <Link className="text-link" to="/projects">
              View All Projects <ArrowIcon size={15} />
            </Link>
          </Reveal>

          <div className="editorial-three-grid">
            {showcaseProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 70}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — STUDIO PHILOSOPHY */}
      <section className="editorial-philosophy-section">
        <div className="page-gutter editorial-philosophy-grid">
          <Reveal className="editorial-philosophy-left">
            <span className="section-label">Studio Philosophy</span>
            <div className="editorial-philosophy-frame">
              <MediaFrame
                src={studioMedia.aboutHero}
                alt="Carved stone temple colonnade bathed in warm golden light"
                archetype="yadadri"
              />
            </div>
            <span className="editorial-philosophy-note">Module Space Architects · Hyderabad</span>
          </Reveal>

          <Reveal className="editorial-philosophy-quote" delay={90}>
            <blockquote>
              &ldquo;Architecture is not only about creating structures. It is about understanding people, responding to context and shaping spaces that have purpose.&rdquo;
            </blockquote>
            <p>
              Guided by daylight, honest materiality and structural discipline across spiritual, residential, educational, institutional and recreational work.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 06 & 07 — CAPABILITIES LIST & INTERACTIVE 3D ARCHITECTURAL ICON PREVIEW */}
      <CapabilitiesShowcase
        eyebrow="Capabilities"
        headingTop="What We Design."
        headingBottom="How We Design It."
      />

      {/* 08 — DARK CONTACT TRANSITION */}
      <section className="editorial-dark-closing">
        <div className="page-gutter editorial-dark-closing-inner">
          <Reveal className="editorial-dark-closing-copy">
            <span className="section-label section-label-light">New Commissions</span>
            <h2>Let&apos;s Create Something Meaningful.</h2>
            <p>
              Tell us about your site, program and architectural ambitions. Every commission begins with a thoughtful conversation.
            </p>
          </Reveal>

          <Reveal delay={90} className="editorial-dark-closing-action">
            <Link className="button button-light" to="/contact">
              Contact Us <ArrowIcon size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
