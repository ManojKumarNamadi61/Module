import { useState, type FormEvent } from 'react';
import { ArrowIcon } from '../components/Icons';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { studioContact, studioMedia } from '../data/studio';

type FormErrors = Partial<
  Record<'fullName' | 'email' | 'projectType' | 'location' | 'message', string>
>;

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<{
    referenceId: string;
    mailtoHref: string;
    summary: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!projectType.trim()) next.projectType = 'Please select a project type.';
    if (!location.trim()) next.location = 'Please provide the project location.';
    if (message.trim().length < 15) {
      next.message = 'Please share a brief overview of at least 15 characters.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanName = fullName.trim();
    const subject = `Project Enquiry — ${cleanName} (${projectType})`;
    const body = [
      `Full Name: ${cleanName}`,
      `Email Address: ${email.trim()}`,
      `Phone Number: ${phone.trim() || 'Not provided'}`,
      `Project Type: ${projectType}`,
      `Project Location: ${location.trim()}`,
      '',
      'Message:',
      message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${studioContact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const referenceId = `MSA-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    setSubmittedBrief({
      referenceId,
      mailtoHref,
      summary: `${projectType} in ${location.trim()}`,
    });

    setFullName('');
    setEmail('');
    setPhone('');
    setProjectType('');
    setLocation('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="contact-page">
      {/* SECTION 01 — CONTACT HERO (EXISTING) */}
      <section className="contact-hero" aria-label="Contact Module Space Architects">
        <div className="contact-hero-backdrop" aria-hidden="true">
          <MediaFrame
            src={studioMedia.homeAbout}
            alt="Module Space Architects illuminated pavilion at dusk"
            archetype="stadium"
            tone="dark"
            loading="eager"
            className="detail-hero-media"
          />
          <div className="detail-hero-scrim" />
        </div>

        <div className="contact-hero-inner page-gutter">
          <span className="section-label section-label-light hero-animate-heading">Enquiries</span>
          <h1 className="hero-animate-subtitle">Contact</h1>
          <p className="hero-animate-cta-1">
            Tell us about your site, program and architectural ambitions.
          </p>
        </div>
      </section>

      {/* SECTION 02 — CONTACT INTRODUCTION */}
      <section className="contact-intro-section">
        <div className="page-gutter contact-intro-grid">
          <Reveal className="contact-intro-copy">
            <span className="section-label">Begin a Dialogue</span>
            <h2>Let&apos;s Start a Conversation.</h2>
            <p>
              Every meaningful architectural project begins with an understanding of the people, place and vision behind it.
            </p>
          </Reveal>

          <Reveal className="contact-intro-media" delay={90}>
            <div className="contact-intro-frame">
              <MediaFrame
                src={studioMedia.aboutHero}
                alt="Monumental stone colonnade illuminated at sunset"
                archetype="yadadri"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03 — CONTACT INFORMATION */}
      <section className="contact-info-section">
        <div className="page-gutter">
          <dl className="contact-numbered-info">
            <Reveal className="contact-info-item">
              <dt>01 — Email</dt>
              <dd>
                <a href={`mailto:${studioContact.email}`}>{studioContact.email}</a>
              </dd>
            </Reveal>

            <Reveal className="contact-info-item" delay={70}>
              <dt>02 — Phone</dt>
              <dd className="muted-detail">Direct telephone shared upon consultation scheduling</dd>
            </Reveal>

            <Reveal className="contact-info-item" delay={140}>
              <dt>03 — Studio</dt>
              <dd>{studioContact.location}</dd>
            </Reveal>
          </dl>
        </div>
      </section>

      {/* SECTION 04 — DARK PROJECT ENQUIRY FORM */}
      <section className="contact-dark-enquiry">
        <div className="page-gutter contact-dark-grid">
          <Reveal className="contact-dark-aside">
            <span className="section-label section-label-light">Project Enquiry</span>
            <h2>Share Your Project Brief.</h2>
            <p>
              Outline the nature of your commission, site location and key spatial goals. Our architectural team in Hyderabad reviews every enquiry directly.
            </p>

            <div className="contact-dark-meta">
              <div>
                <span className="contact-dark-meta-label">Email</span>
                <a href={`mailto:${studioContact.email}`}>{studioContact.email}</a>
              </div>
              <div>
                <span className="contact-dark-meta-label">Studio</span>
                <span>{studioContact.location}</span>
              </div>
              <div>
                <span className="contact-dark-meta-label">Consultations</span>
                <span className="contact-dark-meta-muted">
                  Direct telephone and studio meeting details shared upon scheduling
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-dark-form-wrap" delay={90}>
            <form className="dark-enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="dark-field">
                <label htmlFor="fullName">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName && <span className="dark-field-error">{errors.fullName}</span>}
              </div>

              <div className="dark-field">
                <label htmlFor="email">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="dark-field-error">{errors.email}</span>}
              </div>

              <div className="dark-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Optional"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </div>

              <div className="dark-field">
                <label htmlFor="projectType">
                  Project Type <span aria-hidden="true">*</span>
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={projectType}
                  onChange={(event) => {
                    setProjectType(event.target.value);
                    if (errors.projectType) setErrors((prev) => ({ ...prev, projectType: undefined }));
                  }}
                  aria-invalid={Boolean(errors.projectType)}
                >
                  <option value="" disabled>
                    Select a project type
                  </option>
                  <option value="Religious & Spiritual">Religious &amp; Spiritual</option>
                  <option value="Residential">Residential</option>
                  <option value="Educational">Educational</option>
                  <option value="Institutional">Institutional</option>
                  <option value="Sports & Recreation">Sports &amp; Recreation</option>
                  <option value="Interior Architecture">Interior Architecture</option>
                </select>
                {errors.projectType && <span className="dark-field-error">{errors.projectType}</span>}
              </div>

              <div className="dark-field dark-field-wide">
                <label htmlFor="location">
                  Project Location <span aria-hidden="true">*</span>
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="City, state or region"
                  value={location}
                  onChange={(event) => {
                    setLocation(event.target.value);
                    if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                  }}
                  aria-invalid={Boolean(errors.location)}
                />
                {errors.location && <span className="dark-field-error">{errors.location}</span>}
              </div>

              <div className="dark-field dark-field-wide">
                <label htmlFor="message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your site, scope and architectural ambitions."
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="dark-field-error">{errors.message}</span>}
              </div>

              <div className="form-submit-row">
                <button className="button button-light" type="submit">
                  Submit Enquiry <ArrowIcon size={15} />
                </button>
              </div>
            </form>

            {submittedBrief && (
              <div className="dark-form-confirmation" role="status" aria-live="polite">
                <div>
                  <span className="section-label section-label-light">
                    Enquiry Prepared · {submittedBrief.referenceId}
                  </span>
                  <p>
                    Thank you. Your enquiry for <strong>{submittedBrief.summary}</strong> is validated and ready to send directly to {studioContact.email}.
                  </p>
                </div>
                <a className="text-link text-link-light" href={submittedBrief.mailtoHref}>
                  Open in Email Client <ArrowIcon size={15} />
                </a>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* SECTION 05 — EDGE-TO-EDGE ARCHITECTURAL IMAGE TRANSITION */}
      <section className="contact-edge-media" aria-label="Module Space Architects architectural landscape">
        <Reveal className="contact-edge-frame">
          <MediaFrame
            src={studioMedia.footerBackdrop}
            alt="Aerial view of terraced stone architecture in landscape"
            archetype="yadadri"
            tone="dark"
          />
        </Reveal>
      </section>
    </div>
  );
}
