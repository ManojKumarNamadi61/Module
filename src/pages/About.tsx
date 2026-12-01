import { PageHero } from '../components/PageHero';
import { ContactCTA } from '../components/ContactCTA';
import { ArchitecturePlaceholder } from '../components/ArchitecturePlaceholder';
import { Reveal } from '../components/Reveal';
import { aboutProcess, capabilities, studioIntroduction } from '../data/studio';
import { ArrowIcon } from '../components/Icons';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="The studio / 01" title="About us" description="Thoughtful places begin with a thoughtful approach." variant={0} />
      <section className="about-intro section-shell section-white page-gutter">
        <Reveal className="about-intro-statement"><span className="eyebrow"><i className="accent-dot" /> Module Space Architects</span><h2>{studioIntroduction}</h2></Reveal>
        <Reveal className="about-intro-art" delay={100}><ArchitecturePlaceholder label="About page studio image placeholder — approved photography pending" variant={1} /><span className="image-caption">Studio / image pending</span></Reveal>
      </section>
      <section className="vision section-shell section-paper page-gutter"><Reveal><span className="eyebrow"><i className="accent-dot" /> Our vision / 02</span><h2>Architecture with purpose.<br /><em>Spaces with meaning.</em></h2><p>We aspire to create thoughtful, functional and enduring environments. Each project is an opportunity to respond carefully to its context and purpose.</p></Reveal></section>
      <section className="about-approach section-shell section-white">
        <div className="section-heading page-gutter section-heading-inline"><Reveal><span className="eyebrow"><i className="accent-dot" /> Our approach / 03</span><h2>Ideas into<br />environments.</h2></Reveal><Reveal delay={100}><p>A clear sequence of inquiry, exploration, coordination and delivery.</p></Reveal></div>
        <div className="approach-list page-gutter">{aboutProcess.map((step, index) => <Reveal key={step}><div className="approach-row"><span className="approach-number">0{index + 1}</span><h3>{step}</h3><span className="approach-line" /><span className="approach-arrow">↗</span></div></Reveal>)}</div>
      </section>
      <section className="capabilities section-shell section-paper">
        <div className="section-heading page-gutter section-heading-inline"><Reveal><span className="eyebrow"><i className="accent-dot" /> Capabilities / 04</span><h2>Integrated design<br />expertise.</h2></Reveal><Reveal delay={100}><p>Six complementary disciplines, brought together around the requirements of each project.</p></Reveal></div>
        <div className="capability-grid page-gutter">{capabilities.map((item, index) => <Reveal key={item.number} delay={(index % 3) * 60}><article className="capability-cell"><span className="capability-number">{item.number}<i /></span><h3>{item.title}</h3><p>{item.description}</p></article></Reveal>)}</div>
      </section>
      <section className="team-note section-shell section-white page-gutter"><Reveal className="team-note-inner"><span className="eyebrow"><i className="accent-dot" /> The people</span><h2>Thoughtful work is a shared effort.</h2><p>Team profiles and portraits will be added when verified studio information is provided.</p><Link className="text-link" to="/contact">Start a conversation <ArrowIcon /></Link></Reveal></section>
      <ContactCTA />
    </>
  );
}
