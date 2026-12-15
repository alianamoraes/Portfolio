import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useContactNavigation } from '../hooks/useContactNavigation';
import { useLang } from '../hooks/useLang';
import LangSelector from './LangSelector';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const goToContact = useContactNavigation();
  const { t } = useLang();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const isLightPage = location.pathname === '/sobre';

  const navLinks = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.about'), href: '/sobre' },
    { label: t('nav.projects'), href: '/projetos' },
    { label: t('nav.photos'), href: '/fotos' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (menuOpen) window.setTimeout(() => closeRef.current?.focus(), 40);
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;
      const controls = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      ).filter((element) => element.tabIndex !== -1);
      if (!controls.length) return;

      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleContact = () => {
    setMenuOpen(false);
    goToContact();
  };

  const headerThemeClass = (isLightPage && !scrolled && !menuOpen) ? 'header-light' : '';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[250] transition-all duration-500 ${headerThemeClass}`}
        style={{
          backgroundColor: (scrolled || menuOpen) ? 'rgba(10,10,10,0.95)' : 'transparent',
          backdropFilter: (scrolled || menuOpen) ? 'blur(12px)' : 'none',
          borderBottom: (scrolled && !menuOpen) ? '1px solid rgba(212,104,42,0.1)' : '1px solid transparent',
          pointerEvents: menuOpen ? 'none' : 'auto',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 h-16 md:h-20 flex items-center justify-between relative">
          
          <div className="flex-1 flex justify-start z-[130] pointer-events-auto">
            <Link
              to="/"
              className="flex items-center gap-2 label-text text-cream hover:text-accent transition-colors tracking-widest"
              aria-label="Aliana Moraes — página inicial"
              onClick={() => setMenuOpen(false)}
            >
              <span className="dot-accent" aria-hidden="true"></span>
              Aliana Moraes
            </Link>
          </div>

          {/* Desktop: Centralized Menu Trigger */}
          <div className="hidden md:flex flex-1 justify-center z-[130] pointer-events-auto">
            <button
              ref={triggerRef}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? t('menu.close') : t('menu.open')}
              aria-expanded={menuOpen}
              aria-controls="portfolio-menu"
              className="label-text text-cream hover:text-accent transition-all duration-300 px-6 py-2 relative group uppercase flex items-center justify-center"
            >
              {menuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="relative z-10">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <span className="relative z-10 tracking-[0.2em]">Menu</span>
              )}
              <span className="absolute inset-0 bg-[rgba(212,104,42,0.08)] rounded-sm scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300"></span>
            </button>
          </div>

          <div className="flex-1 flex justify-end items-center gap-3 md:gap-5 z-[130] pointer-events-auto">
            <LangSelector />
            {/* Mobile only: hamburger / X */}
            <button
              className={`z-burger md:hidden ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? t('menu.close') : t('menu.open')}
              aria-expanded={menuOpen}
              aria-controls="portfolio-menu"
              type="button"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`menu-full-overlay ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
      >
        <section
          ref={panelRef}
          id="portfolio-menu"
          className="menu-panel"
          role="dialog"
          aria-modal={menuOpen}
          aria-label={t('menu.navigation')}
          onClick={(event) => event.stopPropagation()}
        >
          {/* Top spacer replaces the old close button to keep layout consistent */}
          <div className="menu-panel-top"></div>

          <nav className="menu-panel-nav" aria-label={t('menu.navigation')}>
            {navLinks.map((link, index) => (
              <div
                key={link.href}
                className="menu-item-wrap"
                style={{ '--menu-order': index } as React.CSSProperties}
              >
                <Link
                  to={link.href}
                  className="menu-link-zayla"
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  style={{ transitionDelay: menuOpen ? `${100 + index * 55}ms` : '0ms' }}
                >
                  {link.label}
                </Link>
              </div>
            ))}
            <div className="menu-item-wrap" style={{ '--menu-order': navLinks.length } as React.CSSProperties}>
              <button
                type="button"
                onClick={handleContact}
                className="menu-link-zayla"
                tabIndex={menuOpen ? 0 : -1}
                style={{ transitionDelay: menuOpen ? `${100 + navLinks.length * 55}ms` : '0ms' }}
              >
                {t('nav.contact')}
              </button>
            </div>
          </nav>

          <div className="menu-panel-footer">
            <div className="menu-socials">
              <a href="https://github.com/alianamoraes" target="_blank" rel="noopener noreferrer" className="menu-social-link" tabIndex={menuOpen ? 0 : -1}>GitHub ↗</a>
              <a href="https://www.linkedin.com/in/aliana-moraes/" target="_blank" rel="noopener noreferrer" className="menu-social-link" tabIndex={menuOpen ? 0 : -1}>LinkedIn ↗</a>
              <a href="https://instagram.com/alianahuh" target="_blank" rel="noopener noreferrer" className="menu-social-link" tabIndex={menuOpen ? 0 : -1}>Instagram ↗</a>
            </div>
            <span className="menu-copyright">© 2026 Aliana Moraes</span>
          </div>
        </section>
      </div>
    </>
  );
}
