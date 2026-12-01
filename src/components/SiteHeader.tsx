import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CloseIcon, MenuIcon } from './Icons';

const nav = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const trigger = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLink.current?.focus();
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = prior;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#full-menu a'));
    if (!links.length) return;
    const first = links[0];
    const last = links[links.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' site-header-scrolled' : ''}`}>
        <div className="header-inner">
          <Link className="brand-label" to="/" aria-label="Module Space Architects home">
            <img src="/images/logo-single.png" alt="" width="49" height="49" />
            <span><span>Module Space</span><span className="brand-sub">Architects</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'}>{item.label}</NavLink>)}
          </nav>
          <Link className="header-cta" to="/contact">Start a project <span aria-hidden="true">↗</span></Link>
          <button ref={trigger} className="menu-trigger" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="full-menu" onClick={() => setOpen((value) => !value)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>
      <div id="full-menu" className={`menu-overlay${open ? ' menu-overlay-open' : ''}`} role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden={!open} onKeyDown={handleMenuKeyDown}>
        <div className="menu-overlay-inner">
          <div className="menu-topline"><span>Module Space Architects</span><span>Navigation / 01</span></div>
          <nav className="menu-links" aria-label="Full-screen navigation">
            {nav.map((item, index) => (
              <NavLink ref={index === 0 ? firstLink : undefined} key={item.to} to={item.to} end={item.to === '/'} tabIndex={open ? 0 : -1} style={{ '--menu-index': index } as CSSProperties}>
                <span className="menu-link-num">0{index + 1}</span>{item.label}<span className="menu-link-arrow" aria-hidden="true">↗</span>
              </NavLink>
            ))}
          </nav>
          <div className="menu-bottom"><span>Architecture beyond boundaries.</span><span>Grid-led / Thoughtful / Enduring</span></div>
        </div>
      </div>
    </>
  );
}
