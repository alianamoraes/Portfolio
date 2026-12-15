import { Link } from 'react-router-dom';
import { useContactNavigation } from '../hooks/useContactNavigation';
import { useLang } from '../hooks/useLang';

export default function Footer() {
  const year = new Date().getFullYear();
  const goToContact = useContactNavigation();
  const { t } = useLang();

  return (
    <footer className="bg-dark py-12 md:py-16" style={{ borderTop: '1px solid rgba(212,104,42,0.12)' }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 mb-12">
          <div>
            <Link to="/" className="inline-block group" aria-label="Aliana Moraes">
              <span className="font-display text-cream" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1, display: 'block' }}>Aliana</span>
              <em className="font-display transition-colors duration-500 group-hover:text-accent" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontStyle: 'italic', lineHeight: 1, display: 'block', color: 'rgba(212,104,42,0.5)' }}>Moraes</em>
            </Link>
          </div>
          <div className="flex flex-col gap-10 md:items-end">
            <nav className="flex flex-col sm:flex-row gap-x-8 gap-y-3" aria-label="Navegação">
              <Link to="/" className="label-text link-underline hover:text-accent transition-colors">{t('nav.home')}</Link>
              <Link to="/sobre" className="label-text link-underline hover:text-accent transition-colors">{t('nav.about')}</Link>
              <Link to="/projetos" className="label-text link-underline hover:text-accent transition-colors">{t('nav.projects')}</Link>
              <button type="button" onClick={goToContact} className="label-text link-underline hover:text-accent transition-colors text-left">{t('nav.contact')}</button>
            </nav>
            <div className="flex flex-col sm:flex-row gap-x-8 gap-y-3 md:items-end">
              <a href="mailto:contato.alianamoraes@gmail.com" className="label-text hover:text-accent transition-colors"><span className="link-underline">contato.alianamoraes@gmail.com</span></a>
              <a href="https://github.com/alianamoraes" target="_blank" rel="noopener noreferrer" className="label-text hover:text-accent transition-colors flex items-center gap-2"><span className="link-underline">GitHub</span><span>↗</span></a>
              <a href="https://www.linkedin.com/in/aliana-moraes/" target="_blank" rel="noopener noreferrer" className="label-text hover:text-accent transition-colors flex items-center gap-2"><span className="link-underline">LinkedIn</span><span>↗</span></a>
              <a href="https://www.instagram.com/alianahuh" target="_blank" rel="noopener noreferrer" className="label-text hover:text-accent transition-colors flex items-center gap-2"><span className="link-underline">Instagram</span><span>↗</span></a>
            </div>
          </div>
        </div>
        <div className="line-accent mb-8" style={{ opacity: 0.3 }} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.08em', color: 'rgba(240,237,232,0.25)' }}>© {year} Aliana Moraes. {t('footer.rights')}</p>
          <div className="flex items-center gap-3">
            <span className="dot-accent" aria-hidden="true" style={{ opacity: 0.4 }}></span>
            <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.08em', color: 'rgba(240,237,232,0.15)' }}>{t('footer.cs')} · {t('hero.location')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
