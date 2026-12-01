import { Link } from 'react-router-dom';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-gutter">
        <div className="footer-intro">
          <Link to="/" className="footer-brand-lockup" aria-label="Module Space Architects home">
            <img src="/images/logo-single.png" alt="" width="74" height="74" loading="lazy" />
            <span className="footer-brand">Module Space<br /><span>Architects</span></span>
          </Link>
          <p>Creating thoughtful spaces through architectural vision, spatial intelligence and design precision.</p>
        </div>
        <div className="footer-group">
          <span className="footer-label">Explore</span>
          <Link to="/projects">Projects</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link>
        </div>
        <div className="footer-group">
          <span className="footer-label">Studio</span>
          <span>Verified contact details<br />to be supplied</span>
          <Link className="footer-contact-link" to="/contact">Start a conversation ↗</Link>
        </div>
      </div>
      <div className="footer-bottom page-gutter"><span>© {new Date().getFullYear()} Module Space Architects</span><span>Architecture / Spatial Design</span><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a></div>
    </footer>
  );
}
