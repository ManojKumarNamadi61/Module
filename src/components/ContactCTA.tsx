import { Link } from 'react-router-dom';
import { ArrowIcon } from './Icons';
import { Reveal } from './Reveal';

export function ContactCTA() {
  return (
    <section className="contact-cta section-shell">
      <Reveal className="contact-cta-inner">
        <div className="contact-cta-grid">
          <span className="eyebrow light-eyebrow">A project begins with a conversation</span>
          <h2>Let's create something meaningful.</h2>
          <p>Have a project in mind? Let's explore the possibilities together.</p>
          <Link className="button button-light" to="/contact">Start a project <ArrowIcon /></Link>
        </div>
        <span className="cta-index" aria-hidden="true">M / S</span>
      </Reveal>
    </section>
  );
}
