import { Link } from 'react-router-dom';
import { studioContact } from '../data/studio';

const sitemapLinks = [
  { number: '01', label: 'Home', to: '/' },
  { number: '02', label: 'Projects', to: '/projects' },
  { number: '03', label: 'About Us', to: '/about' },
  { number: '04', label: 'Our Approach', to: '/about#approach' },
  { number: '05', label: 'Contact', to: '/contact' },
];

function SocialIcon({ id }: { id: 'x' | 'instagram' | 'linkedin' }) {
  if (id === 'x') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (id === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22C14.37 8.22 13.39 9.24 12.92 9.98V8.5H9.55C9.6 9.48 9.55 19.5 9.55 19.5H12.92V13.36C12.92 13.02 12.95 12.69 13.05 12.45C13.32 11.78 13.93 11.09 14.96 11.09C16.31 11.09 16.97 12.12 16.97 13.63V19.5H20.44V13.02Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Module Space Architects footer">
      <div className="footer-container">
        <div className="footer-three-col">
          {/* COLUMN 01 — BRAND AND DESCRIPTION */}
          <div className="footer-col-brand">
            <Link to="/" className="footer-logo-link" aria-label="Module Space Architects home">
              <img
                src="/images/logo-single.png"
                alt="Module Space Architects"
                width="120"
                height="120"
                loading="lazy"
                className="footer-logo-img"
              />
            </Link>
            <p className="footer-description">
              Module Space Architects is an architecture and design studio creating thoughtful spaces through design vision, spatial understanding and technical precision.
            </p>
          </div>

          {/* COLUMN 02 — CONTACT INFORMATION */}
          <div className="footer-col-contact">
            <div className="footer-contact-group">
              <span className="footer-group-label">Email</span>
              <a className="footer-contact-value" href={`mailto:${studioContact.email}`}>
                {studioContact.email}
              </a>
            </div>

            <div className="footer-contact-group">
              <span className="footer-group-label">Phone Number</span>
              <div className="footer-phone-list">
                {studioContact.phones.map((phone) =>
                  phone.href ? (
                    <a key={phone.display} className="footer-contact-value" href={phone.href}>
                      {phone.display}
                    </a>
                  ) : (
                    <Link key={phone.display} className="footer-contact-value footer-contact-placeholder" to="/contact">
                      {phone.display}
                    </Link>
                  ),
                )}
              </div>
            </div>

            <div className="footer-contact-group">
              <span className="footer-group-label">Socials</span>
              <div className="footer-socials-row" aria-label="Module Space Architects social profiles">
                {studioContact.socials.map((social) =>
                  social.href ? (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-social-circle"
                      aria-label={`Module Space Architects on ${social.label}`}
                    >
                      <SocialIcon id={social.id} />
                    </a>
                  ) : (
                    <Link
                      key={social.id}
                      to="/contact"
                      className="footer-social-circle"
                      aria-label={`${social.label} — Contact Module Space Architects`}
                      title={`${social.label} profile link`}
                    >
                      <SocialIcon id={social.id} />
                    </Link>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* COLUMN 03 — SITEMAP */}
          <nav className="footer-col-sitemap" aria-label="Sitemap">
            <span className="footer-group-label footer-sitemap-heading">Sitemap</span>
            <ul className="footer-sitemap-list">
              {sitemapLinks.map((item) => (
                <li key={item.number} className="footer-sitemap-item">
                  <Link to={item.to} className="footer-sitemap-link">
                    <span className="footer-sitemap-num" aria-hidden="true">
                      {item.number}
                    </span>
                    <span className="footer-sitemap-title">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="footer-divider" aria-hidden="true" />
        <div className="footer-bottom">
          <span className="footer-copyright">© 2026 Module Space Architects. All rights reserved.</span>
          <span className="footer-tagline">Architecture • Design • Spaces</span>
        </div>
      </div>
    </footer>
  );
}
