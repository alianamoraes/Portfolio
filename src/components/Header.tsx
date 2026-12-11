import { useState, useEffect } from 'react';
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

  const navLinks = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.about'), href: '/sobre' },
    { label: t('nav.projects'), href: '/projetos' },
  ];

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const isActive = (href: string) => href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,104,42,0.1)' : '1px solid transparent',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 label-text text-cream hover:text-accent transition-colors tracking-widest" aria-label="Aliana Moraes — página inicial">
            <span className="dot-accent" aria-hidden="true"></span>
            Aliana Moraes
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} className="label-text link-underline hover:text-accent transition-colors duration-300" style={{ color: isActive(link.href) ? '#d4682a' : 'rgba(240,237,232,0.5)' }}>
                {link.label}
              </Link>
            ))}
            <button type="button" onClick={() => { setMenuOpen(false); goToContact(); }} className="label-text link-underline text-muted hover:text-accent transition-colors duration-300">
              {t('nav.contact')}
            </button>
            <a href="https://github.com/alianamoraes" target="_blank" rel="noopener noreferrer" className="label-text border border-[rgba(212,104,42,0.3)] text-cream px-4 py-2 hover:bg-[#d4682a] hover:text-[#0a0a0a] transition-all duration-300 ml-2">
              GitHub ↗
            </a>
            <LangSelector />
          </nav>

          {/* Mobile: lang + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <LangSelector />
            <button className="flex flex-col gap-[6px] p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} type="button">
              <span className="block w-6 h-[1px] transition-all duration-300" style={{ background: menuOpen ? '#d4682a' : '#f0ede8', transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
              <span className="block w-4 h-[1px] bg-cream transition-all duration-300 ml-auto" style={{ opacity: menuOpen ? 0 : 1 }} />
              <span className="block w-6 h-[1px] transition-all duration-300" style={{ background: menuOpen ? '#d4682a' : '#f0ede8', transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`} role="dialog" aria-modal={menuOpen} aria-label="Menu" aria-hidden={!menuOpen}>
        <div className="line-accent w-full mb-10" />
        <nav className="flex flex-col gap-6 w-full">
          {navLinks.map((link, i) => (
            <Link key={link.href} to={link.href} className="font-display text-5xl font-light text-cream hover:text-accent transition-colors w-fit" tabIndex={menuOpen ? 0 : -1} style={{ transitionDelay: menuOpen ? `${i * 60}ms` : '0ms' }}>
              {link.label}
            </Link>
          ))}
          <button type="button" onClick={() => { setMenuOpen(false); goToContact(); }} className="font-display text-5xl font-light text-cream hover:text-accent transition-colors w-fit text-left" tabIndex={menuOpen ? 0 : -1}>
            {t('nav.contact')}
          </button>
        </nav>
        <div className="mt-auto pt-10 w-full">
          <div className="line-accent w-full mb-6" />
          <a href="https://github.com/alianamoraes" target="_blank" rel="noopener noreferrer" className="label-text text-accent" tabIndex={menuOpen ? 0 : -1}>GitHub ↗</a>
        </div>
      </div>
    </>
  );
}
