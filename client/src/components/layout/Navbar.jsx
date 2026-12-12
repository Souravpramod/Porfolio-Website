import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext.jsx';
import { ThemeToggleIcon } from '../common/ProjectArrows.jsx';

const NAV_LINKS = [
  { to: '/#work', label: 'Work' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#expertise', label: 'Expertise' },
  { to: '/#about', label: 'About' },
  { to: '/#resume', label: 'Resume' },
  { to: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <Link to="/" className="nav__logo mono" onClick={close} aria-label="Sourav Pramod — home">
          <span className="nav__logo-mark" aria-hidden="true">SP</span>
          <span className="nav__logo-name">sourav.pramod</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {NAV_LINKS.map(({ to, label }) => (
            <a key={to} href={to} className="nav__link">
              {label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__theme"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <ThemeToggleIcon theme={theme} />
          </button>
          <a href="/resume/resume_sourav-pramod.pdf" className="btn btn--primary btn--sm nav__cta" target="_blank" rel="noreferrer">
            Resume
          </a>
          <button
            type="button"
            className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`nav__drawer ${open ? 'is-open' : ''}`} onClick={close}>
        <nav className="nav__drawer-links" aria-label="Mobile" onClick={(e) => e.stopPropagation()}>
          {NAV_LINKS.map(({ to, label }, i) => (
            <a key={to} href={to} className="nav__drawer-link" style={{ transitionDelay: `${i * 40}ms` }} onClick={close}>
              <span className="mono faint">0{i + 1}</span> {label}
            </a>
          ))}
          <a href="/resume/resume_sourav-pramod.pdf" className="btn btn--primary nav__drawer-cta" target="_blank" rel="noreferrer">
            Download Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
