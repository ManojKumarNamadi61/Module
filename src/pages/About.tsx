import { Link } from 'react-router-dom';
import { CapabilitiesShowcase } from '../components/CapabilitiesShowcase';
import { ArrowIcon } from '../components/Icons';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { projects } from '../data/projects';
import { studioMedia } from '../data/studio';

const heroPillars = [
  {
    number: '01',
    title: 'Spatial Clarity',
    label: 'Ordered plans anchored in daylight and circulation',
  },
  {
    number: '02',
    title: 'Material Honesty',
    label: 'Stone, concrete, timber and earth used directly',
  },
  {
    number: '03',
    title: 'Site Context',
    label: 'Form tuned to topography, climate and culture',
  },
  {
    number: '04',
    title: 'Technical Precision',
    label: 'Coordinated engineering and build documentation',
  },
];

const journalThemes = [
  {
    number: '01',
    title: 'Designing Spaces Through Context',
    description:
      'Reading topography, climate and cultural fabric so every building settles naturally into its surrounding environment.',
    slug: 'hare-krishna-gokula-kshetram',
  },
  {
    number: '02',
    title: 'Architecture, Material and Light',
    description:
      'Allowing natural stone, cast concrete, timber louvers and shifting daylight to define quiet spatial character.',
    slug: 'srihari-raju-farm-house',
  },
  {
    number: '03',
    title: 'Creating Functional and Meaningful Environments',
    description:
      'Uniting clear circulation, structural order and human comfort across residential, academic and civic scales.',
    slug: 'mgu-engineering-colleges',
  },
];

export function AboutPage() {
  const featuredProject = projects.find((project) => project.slug === 'bheemavaram-farm-house') ?? projects[9];

  return (
    <div className="about-page">
      {/* SECTION 01 — DARK EDITORIAL HERO (EXISTING) */}
      <section className="about-hero-dark">
        <div className="page-gutter about-hero-grid">
          <Reveal className="about-hero-left">
            <span className="section-label section-label-light">About the Studio</span>
            <h1>
              Thoughtful architecture shaped by clarity, proportion and craft.
            </h1>
            <p>
              Module Space Architects is an architectural practice in Hyderabad creating enduring spiritual, residential, educational, institutional and recreational environments.
            </p>
          </Reveal>

          <Reveal className="about-dark-cells" delay={90}>
            {heroPillars.map((item) => (
              <div key={item.number} className="dark-info-cell">
                <span className="dark-cell-num">{item.number}</span>
                <strong>{item.title}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SECTION 02 — ARCHITECTURAL STUDIO INTRODUCTION */}
      <section className="editorial-intro-section">
        <div className="page-gutter editorial-intro-grid">
          <Reveal className="editorial-intro-copy">
            <span className="section-label">Module Space Architects</span>
            <h2>Architecture Designed Around Life.</h2>
            <p>
              Module Space Architects creates thoughtful architectural environments through design vision, spatial understanding and technical precision.
            </p>
          </Reveal>

          <Reveal className="editorial-intro-media" delay={90}>
            <figure className="editorial-vertical-figure">
              <div className="editorial-vertical-frame">
                <MediaFrame
                  src={studioMedia.aboutHero}
                  alt="Monumental carved stone colonnade illuminated at sunset"
                  archetype="yadadri"
                  loading="eager"
                />
              </div>
              <figcaption className="editorial-media-caption">
                <span>Architectural Study</span>
                <span>Hyderabad Practice</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03 — FEATURED ARCHITECTURAL EXPERIENCE */}
      <section className="featured-experience-section" aria-label="Featured architectural experience">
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
              <span className="section-label">Selected Work · {featuredProject.number}</span>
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

      {/* SECTION 04 — ARCHITECTURAL JOURNAL / STUDIO INSIGHTS */}
      <section className="editorial-three-section">
        <div className="page-gutter">
          <Reveal className="editorial-section-top">
            <div>
              <span className="section-label">Studio Insights</span>
              <h2>Architectural Perspectives</h2>
            </div>
            <Link className="text-link" to="/projects">
              Explore Archive <ArrowIcon size={15} />
            </Link>
          </Reveal>

          <div className="editorial-three-grid">
            {journalThemes.map((entry, index) => {
              const linked = projects.find((project) => project.slug === entry.slug);
              return (
                <Reveal key={entry.number} delay={index * 70}>
                  <article className="journal-column">
                    <div className="journal-frame">
                      <MediaFrame
                        src={linked?.coverImage}
                        alt={linked?.coverAlt ?? entry.title}
                        archetype={linked?.archetype ?? 'gokula'}
                      />
                    </div>
                    <div className="journal-meta">
                      <span className="journal-num">{entry.number}</span>
                      <h3>{entry.title}</h3>
                      <p>{entry.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05 — STUDIO PHILOSOPHY */}
      <section id="approach" className="editorial-philosophy-section">
        <div className="page-gutter editorial-philosophy-grid">
          <Reveal className="editorial-philosophy-left">
            <span className="section-label">Studio Philosophy</span>
            <div className="editorial-philosophy-frame">
              <MediaFrame
                src={studioMedia.homeAbout}
                alt="Module Space Architects architectural pavilion framed at dusk"
                archetype="stadium"
              />
            </div>
            <span className="editorial-philosophy-note">Module Space Architects · Hyderabad</span>
          </Reveal>

          <Reveal className="editorial-philosophy-quote" delay={90}>
            <blockquote>
              &ldquo;Architecture is not only about creating structures. It is about understanding people, responding to context and shaping spaces that have purpose.&rdquo;
            </blockquote>
            <p>
              Every project is realized through sustained collaboration between architects, technical engineers, craftspeople and clients—keeping spatial clarity and enduring build quality at the center of our practice.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 06 & SECTION 07 — CAPABILITIES LIST & INTERACTIVE 3D ARCHITECTURAL ICON PREVIEW */}
      <CapabilitiesShowcase
        id="capabilities"
        eyebrow="Our Disciplines"
        headingTop="What We Design."
        headingBottom="How We Design It."
      />

      {/* SECTION 08 — CONTACT TRANSITION */}
      <section className="editorial-dark-closing">
        <div className="page-gutter editorial-dark-closing-inner">
          <Reveal className="editorial-dark-closing-copy">
            <span className="section-label section-label-light">Start a Conversation</span>
            <h2>Let&apos;s Create Something Meaningful.</h2>
            <p>
              Whether initiating a private residence, spiritual complex, educational campus or institutional facility, we welcome thoughtful project enquiries.
            </p>
          </Reveal>

          <Reveal delay={90} className="editorial-dark-closing-action">
            <Link className="button button-light" to="/contact">
              Contact Us <ArrowIcon size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
