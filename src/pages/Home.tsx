import { Link } from 'react-router-dom';
import { ArchitecturePlaceholder } from '../components/ArchitecturePlaceholder';
import { ContactCTA } from '../components/ContactCTA';
import { ArrowIcon } from '../components/Icons';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { capabilities, homeProcess, studioIntroduction } from '../data/studio';
import { projects, selectedProjectSlugs } from '../data/projects';

export function HomePage() {
  const selected = selectedProjectSlugs.map((slug) => projects.find((project) => project.slug === slug)!).filter(Boolean);
  return (
    <>
      <section className="home-hero">
        <ArchitecturePlaceholder className="home-hero-art" label="Studio hero image placeholder — approved photography pending" variant={1} />
        <img className="hero-logo-watermark" src="/images/logo-single.png" alt="" aria-hidden="true" />
        <div className="home-hero-tint" />
        <div className="home-hero-copy page-gutter">
          <Reveal className="home-hero-headline">
            <span className="eyebrow light-eyebrow">Architecture / Spatial design</span>
            <h1>Architecture<br /><em>Beyond</em> Boundaries.</h1>
            <p>Creating thoughtful spaces through architectural vision, spatial intelligence and design precision.</p>
            <div className="hero-actions">
              <Link className="button button-light" to="/projects">Explore projects <ArrowIcon /></Link>
              <Link className="text-link text-link-light" to="/contact">Start a project <span aria-hidden="true">↗</span></Link>
            </div>
          </Reveal>
        </div>
        <div className="hero-bottom page-gutter"><span>01 / 05 — Studio introduction</span><a href="#studio" onClick={(event) => { event.preventDefault(); document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' }); }}>Scroll to explore <span aria-hidden="true">↓</span></a><span>Grid-led thinking / 2026</span></div>
      </section>

      <section id="studio" className="studio-intro section-shell section-white">
        <Reveal className="studio-intro-inner">
          <span className="eyebrow"><i className="accent-dot" /> The studio / 001</span>
          <h2>{studioIntroduction}</h2>
          <div className="studio-intro-foot"><span className="brand-text-mark">Module Space<br />Architects</span><span>Thoughtful environments.<br />Spatial clarity. Lasting purpose.</span></div>
        </Reveal>
      </section>

      <section className="philosophy section-shell section-paper">
        <div className="section-heading page-gutter">
          <Reveal><span className="eyebrow"><i className="accent-dot" /> Philosophy / 002</span><h2>Designing spaces.<br /><em>Shaping experiences.</em></h2></Reveal>
          <Reveal delay={100}><p>We consider the way space, light, materials and context come together to support everyday life. Function, clarity and human experience guide each design decision.</p></Reveal>
        </div>
        <div className="philosophy-grid page-gutter">
          <Reveal className="philosophy-visual"><ArchitecturePlaceholder label="Studio philosophy image placeholder — approved photography pending" variant={2} /><span className="image-caption">Space / Light / Material</span></Reveal>
          <Reveal className="philosophy-note" delay={130}><span className="note-index">02.1</span><div><span className="eyebrow">A considered process</span><p>Every place begins with its context. We bring design exploration and spatial intelligence together to shape meaningful environments with purpose.</p><Link className="text-link" to="/about">Discover our approach <ArrowIcon /></Link></div></Reveal>
        </div>
      </section>

      <section className="selected-work section-shell section-white">
        <div className="section-heading page-gutter section-heading-inline">
          <Reveal><span className="eyebrow"><i className="accent-dot" /> Portfolio / 003</span><h2>Selected works</h2></Reveal>
          <Reveal delay={100}><p>A collection of architectural environments shaped by purpose, context and design.</p></Reveal>
        </div>
        <div className="project-grid home-project-grid page-gutter">{selected.map((project, index) => <Reveal key={project.slug} delay={(index % 3) * 80}><ProjectCard project={project} index={index} /></Reveal>)}</div>
        <div className="section-action page-gutter"><Link className="button button-outline" to="/projects">View all projects <ArrowIcon /></Link><span className="eyebrow">10 projects / 05 disciplines</span></div>
      </section>

      <section className="studio-feature section-shell section-paper">
        <div className="studio-feature-grid page-gutter">
          <Reveal className="studio-feature-art"><ArchitecturePlaceholder label="Studio image placeholder — approved photography pending" variant={0} /><span className="image-caption">An architecture studio shaped by curiosity</span></Reveal>
          <Reveal className="studio-feature-copy" delay={110}><span className="eyebrow"><i className="accent-dot" /> About / 004</span><h2>Space holds more than form.</h2><p>It shapes how we gather, move and feel. Our studio looks beyond the object to the experience architecture makes possible.</p><Link className="text-link" to="/about">About the studio <ArrowIcon /></Link><span className="studio-vertical-note">MODULE SPACE / STUDIO STATEMENT</span></Reveal>
        </div>
      </section>

      <section className="capabilities section-shell section-white">
        <div className="section-heading page-gutter section-heading-inline"><Reveal><span className="eyebrow"><i className="accent-dot" /> Expertise / 005</span><h2>Integrated design<br />expertise.</h2></Reveal><Reveal delay={100}><p>Connected disciplines, considered at every scale of the built environment.</p></Reveal></div>
        <div className="capability-grid page-gutter">{capabilities.map((item, index) => <Reveal key={item.number} delay={(index % 3) * 60}><article className="capability-cell"><span className="capability-number">{item.number}<i /></span><h3>{item.title}</h3><p>{item.description}</p></article></Reveal>)}</div>
      </section>

      <section className="process-section section-shell section-paper">
        <div className="section-heading page-gutter section-heading-inline"><Reveal><span className="eyebrow"><i className="accent-dot" /> Method / 006</span><h2>From vision<br />to realisation.</h2></Reveal><Reveal delay={100}><p>A clear and collaborative path from the first question to considered delivery.</p></Reveal></div>
        <div className="process-grid page-gutter">{homeProcess.map((step, index) => <Reveal key={step.number} delay={index * 70}><article className="process-cell"><span className="process-num">{step.number}</span><div className="process-rule"><span style={{ '--progress-delay': `${index * 90}ms` } as React.CSSProperties} /></div><h3>{step.title}</h3><p>{step.description}</p></article></Reveal>)}</div>
      </section>
      <ContactCTA />
    </>
  );
}
