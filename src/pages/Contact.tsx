import { useState, type FormEvent } from 'react';
import { PageHero } from '../components/PageHero';
import { ArrowIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

// Set this only to a verified studio address when one is supplied.
const STUDIO_EMAIL = '';

export function ContactPage() {
  const [status, setStatus] = useState('');
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `Project enquiry — ${String(data.get('name') ?? '').trim()}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || 'Not provided'}`,
      `Project type: ${data.get('projectType')}`,
      `Project location: ${data.get('location')}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\n');
    if (!STUDIO_EMAIL) {
      setStatus('Your details are valid, but no verified studio recipient is configured. Nothing has been sent. Please contact the studio using its verified details when available.');
      return;
    }
    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('Your email application should open with the enquiry prepared. The message is sent only if you choose to send it there.');
  };

  return (
    <>
      <PageHero eyebrow="Get in touch / 01" title="Contact" description="Every meaningful project begins with a conversation." variant={1} />
      <section className="contact-intro section-shell section-white page-gutter"><Reveal><span className="eyebrow"><i className="accent-dot" /> Begin a conversation / 01</span><h2>Let's start a conversation.</h2><p>Every meaningful project begins with a conversation. Tell us about your vision.</p></Reveal></section>
      <section className="contact-content section-shell section-paper">
        <div className="contact-info page-gutter"><Reveal><span className="eyebrow"><i className="accent-dot" /> Studio details / 02</span><h2>Tell us a little<br />about your project.</h2><p>Verified studio contact information was not part of the supplied materials. Add it here when available.</p></Reveal>
          <div className="contact-info-grid"><Reveal><span className="eyebrow">Email</span><strong>Not provided</strong><small>Verified studio address pending</small></Reveal><Reveal delay={70}><span className="eyebrow">Phone</span><strong>Not provided</strong><small>Verified studio number pending</small></Reveal><Reveal delay={140}><span className="eyebrow">Location</span><strong>Not provided</strong><small>Verified studio address pending</small></Reveal></div>
        </div>
        <div className="form-column page-gutter"><Reveal className="enquiry-form-wrap"><div className="form-heading"><span className="eyebrow"><i className="accent-dot" /> Project enquiry / 03</span><p>All fields marked with * are required.</p></div>
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <label className="form-field"><span>Full name <i>*</i></span><input autoComplete="name" name="name" required maxLength={100} placeholder="Your name" /></label>
            <label className="form-field"><span>Email address <i>*</i></span><input autoComplete="email" name="email" type="email" required maxLength={180} placeholder="you@example.com" /></label>
            <label className="form-field"><span>Phone number</span><input autoComplete="tel" name="phone" type="tel" maxLength={40} placeholder="Optional" /></label>
            <label className="form-field"><span>Project type <i>*</i></span><select name="projectType" required defaultValue=""><option value="" disabled>Select a project type</option><option>Architecture</option><option>Interior architecture</option><option>Institutional</option><option>Residential</option><option>Commercial</option><option>Other</option></select></label>
            <label className="form-field"><span>Project location <i>*</i></span><input name="location" required maxLength={120} placeholder="City / region" /></label>
            <label className="form-field form-field-wide"><span>Message <i>*</i></span><textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="Tell us a little about your project." /></label>
            <div className="form-submit-row"><button className="button button-dark" type="submit">Prepare enquiry <ArrowIcon /></button><p>Delivery will be enabled when a verified studio recipient is added.</p></div>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </form>
        </Reveal></div>
      </section>
    </>
  );
}
