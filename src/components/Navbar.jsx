import { useEffect, useState } from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowRightIcon, CloseIcon, MenuIcon } from './Icons';
import './Navbar.css';

export function Navbar() {
  const { socials } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner container">
          <a href="#home" className="navbar__brand" aria-label="Dhanush R Home">
            {PROFILE.brandName.toUpperCase()}
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`navbar__link ${
                  activeId === link.id ? 'navbar__link--active' : ''
                }`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="navbar__cta">
            <span className="navbar__cta-badge" aria-hidden="true">
              <ArrowRightIcon size={14} />
            </span>
            <span>Hire Me</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__header container">
          <a
            href="#home"
            className="navbar__brand"
            onClick={() => handleLinkClick('home')}
          >
            {PROFILE.brandName.toUpperCase()}
          </a>
          <button
            type="button"
            className="mobile-menu__close"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <CloseIcon size={26} />
          </button>
        </div>

        <nav className="mobile-menu__nav container" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="mobile-menu__link"
              onClick={() => handleLinkClick(link.id)}
              style={{ transitionDelay: `${idx * 45}ms` }}
            >
              <span className="mobile-menu__index">0{idx + 1}</span>
              <span className="mobile-menu__label">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-menu__footer container">
          <a href={`mailto:${PROFILE.email}`} className="mobile-menu__email">
            {PROFILE.email}
          </a>
          <div className="mobile-menu__socials">
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="mobile-menu__social"
            >
              GitHub
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mobile-menu__social"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
