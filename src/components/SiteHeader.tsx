import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CloseIcon, MenuIcon } from './Icons';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const isHeroDarkPage =
    location.pathname === '/' ||
    location.pathname === '/about' ||
    location.pathname === '/contact' ||
    location.pathname.startsWith('/projects/');
  const isOverDarkHero = isHeroDarkPage && !pastHero;
  const useLightBrand = isOverDarkHero || open;

  useEffect(() => {
    const updateHeaderState = () => {
      if (!isHeroDarkPage) {
        setPastHero(true);
        return;
      }
      const hero = document.querySelector<HTMLElement>('.home-hero, .detail-hero, .about-hero-dark, .contact-hero');
      if (!hero) {
        setPastHero(window.scrollY > window.innerHeight * 0.75);
        return;
      }
      setPastHero(hero.getBoundingClientRect().bottom <= 76);
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHeaderState);
      window.removeEventListener('resize', updateHeaderState);
    };
  }, [isHeroDarkPage, location.pathname]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleOverlayKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const focusables = Array.from(
      document.querySelectorAll<HTMLElement>('#studio-menu-overlay a, #studio-menu-overlay button'),
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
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
      <header
        className={`site-header${isOverDarkHero ? ' site-header-over-hero' : ' site-header-on-light'}`}
      >
        <div className="header-inner">
          <Link className="brand-link" to="/" aria-label="Module Space Architects home">
            <img
              src="/images/logo-single.png"
              alt=""
              width="28"
              height="28"
              className={`brand-mark${useLightBrand ? ' brand-mark-white' : ''}`}
            />
            <span className="brand-wordmark">Module Space Architects</span>
          </Link>

          <div className="nav-right-cluster">
            <nav className="floating-nav-bar" aria-label="Main navigation">
              {navLinks.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              ref={triggerRef}
              className="nav-menu-square"
              type="button"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="studio-menu-overlay"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon size={17} /> : <MenuIcon size={17} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="studio-menu-overlay"
        className={`menu-overlay${open ? ' menu-overlay-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        onKeyDown={handleOverlayKeyDown}
      >
        <div className="menu-overlay-inner">
          <div className="menu-overlay-head">
            <Link className="brand-link" to="/" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <img src="/images/logo-single.png" alt="" width="28" height="28" className="brand-mark brand-mark-white" />
              <span className="brand-wordmark">Module Space Architects</span>
            </Link>
            <button
              className="menu-close-btn"
              type="button"
              aria-label="Close navigation menu"
              tabIndex={open ? 0 : -1}
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <nav className="menu-links" aria-label="Full-screen navigation">
            {navLinks.map((item, index) => (
              <NavLink
                ref={index === 0 ? firstLinkRef : undefined}
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                tabIndex={open ? 0 : -1}
                style={{ '--menu-index': index } as CSSProperties}
                onClick={() => setOpen(false)}
              >
                <span className="menu-link-num">0{index + 1}</span>
                <span>{item.label}</span>
                <span className="menu-link-arrow" aria-hidden="true">↗</span>
              </NavLink>
            ))}
          </nav>

          <div className="menu-overlay-foot">
            <div>
              <span className="menu-meta-label">Studio</span>
              <p>Hyderabad, Telangana, India</p>
            </div>
            <div>
              <span className="menu-meta-label">Enquiries</span>
              <a href="mailto:studio@modulespace.in" tabIndex={open ? 0 : -1}>
                studio@modulespace.in
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
