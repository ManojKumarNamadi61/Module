import { Link } from 'react-router-dom';
import { ArrowIcon } from './Icons';
import { Reveal } from './Reveal';

type ContactCTAProps = {
  heading?: string;
  description?: string;
  ctaLabel?: string;
  eyebrow?: string;
};

export function ContactCTA({
  heading = 'Have a Project in Mind?',
  description = "Let's explore the possibilities together.",
  ctaLabel = 'Start a Project',
  eyebrow = 'Project Enquiry',
}: ContactCTAProps) {
  return (
    <section className="contact-cta section-shell">
      <Reveal className="contact-cta-inner page-gutter">
        <div className="contact-cta-copy">
          <span className="eyebrow">
            <i className="accent-dot" aria-hidden="true" />
            {eyebrow}
          </span>
          <h2>{heading}</h2>
          <p>{description}</p>
        </div>
        <div className="contact-cta-action">
          <Link className="button button-dark" to="/contact">
            {ctaLabel} <ArrowIcon />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
