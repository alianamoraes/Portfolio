import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { useLang } from '../hooks/useLang';
import { projects } from '../data/projects';
import { alianaLogo } from '../data/alianaLogo';
import Tilt3D from '../components/Tilt3D';



function ArrowRight() {
  return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function ArrowUpRight() {
  return <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 9L9 3M9 3H4M9 3v5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ProjectImage({ project }: { project: typeof projects[0] }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="w-full h-full relative overflow-hidden bg-[#111]">
      <img src={project.image} alt={`Prévia: ${project.name}`} className={`w-full h-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`} onLoad={() => setLoaded(true)} loading="lazy" />
      {!loaded && <div className="absolute inset-0 flex items-center justify-center"><span className="font-display text-4xl text-[rgba(240,237,232,0.05)]">{project.id}</span></div>}
    </div>
  );
}

/* ======== HERO ======== */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  const { t } = useLang();
  useEffect(() => { const tm = setTimeout(() => setLoaded(true), 150); return () => clearTimeout(tm); }, []);

  return (
    <section className="relative min-h-screen bg-dark flex flex-col justify-center px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden">
      <div className="absolute top-10 md:top-20 left-4 sm:left-6 md:left-10 lg:left-16 w-4 h-4 md:w-6 md:h-6 border-l border-t border-[rgba(212,104,42,0.15)]" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1.5s ease 1s' }} aria-hidden="true" />
      <div className="absolute top-10 md:top-20 right-4 sm:right-6 md:right-10 lg:right-16 w-4 h-4 md:w-6 md:h-6 border-r border-t border-[rgba(212,104,42,0.15)]" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1.5s ease 1s' }} aria-hidden="true" />

      <div className="absolute top-12 md:top-24 right-4 sm:right-6 md:right-10 lg:right-16 flex items-center gap-2 md:gap-3" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1.2s ease 0.8s' }} aria-hidden="true">
        <span className="dot-accent"></span>
        <span className="label-text text-accent" style={{ fontSize: '0.5rem', letterSpacing: '0.2em' }}>{t('hero.online')}</span>
      </div>

      <div className="flex flex-col items-center justify-center w-full" style={{ marginTop: '2vh' }}>
        <div
          className="w-full flex justify-center px-4 sm:px-0"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.98)',
            transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <img src={alianaLogo} alt="Aliana — marca tipográfica" role="img" className="w-full h-auto object-contain block" style={{ maxWidth: '1440px' }} />
          <h1 className="sr-only">Aliana Moraes — Portfólio</h1>
        </div>
      </div>

      <div className="line-accent mt-6 md:mt-8 mb-4 md:mb-6 mx-auto" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1s ease 0.4s', width: '25%', maxWidth: '200px' }} aria-hidden="true" />

      <div className="max-w-md md:max-w-xl mx-auto text-center mb-10 md:mb-14 px-4 sm:px-0" style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 1s ease 0.5s, transform 1s ease 0.5s' }}>
        <p className="text-mid" style={{ fontSize: '0.85rem', fontWeight: 300, lineHeight: 1.7 }}>{t('hero.desc')}</p>
      </div>

      <div className="absolute bottom-8 md:bottom-10 left-4 sm:left-6 md:left-10 lg:left-16 right-4 sm:right-6 md:right-10 lg:right-16 flex items-center justify-between" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1s ease 0.7s' }}>
        <div className="flex items-center gap-3 md:gap-4 label-text text-muted">
          <span className="dot-accent" aria-hidden="true"></span>
          <span>{t('hero.location')}</span>
        </div>
        <div className="flex items-center gap-3 md:gap-4 label-text text-muted">
          <span>{t('hero.portfolio')}</span>
          <div style={{ width: '15px', height: '1px', background: 'rgba(212,104,42,0.3)' }} />
        </div>
      </div>

      <div className="absolute bottom-4 md:bottom-6 left-4 sm:left-6 md:left-10 lg:left-16 w-4 h-4 md:w-6 md:h-6 border-l border-b border-[rgba(212,104,42,0.15)]" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1.5s ease 1s' }} aria-hidden="true" />
      <div className="absolute bottom-4 md:bottom-6 right-4 sm:right-6 md:right-10 lg:right-16 w-4 h-4 md:w-6 md:h-6 border-r border-b border-[rgba(212,104,42,0.15)]" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1.5s ease 1s' }} aria-hidden="true" />
    </section>
  );
}

function ShortAbout() {
  const [ref, inView] = useInView();
  const { t } = useLang();
  return (
    <section className="bg-light py-16 md:py-24 lg:py-32 text-[#0a0a0a]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16" ref={ref}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-4 flex flex-col justify-between">
            <div className="flex items-center gap-3"><span className="dot-accent" aria-hidden="true"></span><span className="label-text text-[#0a0a0a] opacity-40">{t('about.label')}</span></div>
            <div className="hidden md:block w-8 h-[1px] bg-[#d4682a] opacity-30 mt-8" />
          </div>
          <div className="md:col-span-8 lg:col-span-7" style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.9s ease, transform 0.9s ease' }}>
            <h2 className="font-display mb-6 md:mb-8" style={{ fontSize: 'clamp(2rem, 8vw, 4.5rem)', lineHeight: 1.05, fontWeight: 300, letterSpacing: '-0.02em' }}>
              {t('about.heading1')}<br /><em style={{ fontStyle: 'italic', color: '#d4682a' }}>{t('about.heading2')}</em>
            </h2>
            <p className="text-[#3a3a3a] mb-8 md:mb-10" style={{ fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.65, maxWidth: '50ch' }}>{t('about.text')}</p>
            <div className="mt-2 md:mt-0">
               <Link to="/sobre" className="arrow-link label-text text-[#0a0a0a]"><span className="link-underline">{t('about.cta')}</span><span className="arrow-icon"><ArrowRight /></span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SelectedProjects() {
  const [ref, inView] = useInView();
  const { t } = useLang();
  const selected = projects.slice(0, 3);
  return (
    <section className="bg-dark py-16 md:py-24 lg:py-36">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16" ref={ref}>
        <div className="flex items-center gap-3 md:gap-4 mb-12 md:mb-16"><span className="dot-accent" aria-hidden="true"></span><span className="label-text">{t('projects.label')}</span><div className="line-accent w-8 md:w-12" /></div>
        <div className="space-y-12 md:space-y-24">
          {selected.map((project, index) => (
            <div key={project.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12" style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(32px)', transition: `opacity 0.9s ease ${index * 0.15}s, transform 0.9s ease ${index * 0.15}s` }}>
              <Tilt3D className="md:col-span-7 lg:col-span-8 h-[40vh] sm:h-[50vh] md:h-[70vh] relative group overflow-hidden corner-brackets">
                <Link to={`/projetos/${project.slug}`} className="block w-full h-full" aria-label={`${t('projects.details')} — ${project.name}`}>
                  <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.02]"><ProjectImage project={project} /></div>
                  <div className="project-hover-overlay"><div className="crosshair"><div className="crosshair-dot"></div></div></div>
                </Link>
              </Tilt3D>
              <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3 md:mb-4"><span className="dot-accent" aria-hidden="true"></span><span className="label-text text-muted">{project.category}</span></div>
                <h3 className="font-display text-cream mb-3 md:mb-4" style={{ fontSize: 'clamp(1.75rem, 6vw, 2.5rem)', lineHeight: 1.1 }}>{project.name}</h3>
                <p className="text-mid mb-6 md:mb-8" style={{ fontSize: '0.85rem', fontWeight: 300, lineHeight: 1.65 }}>
                   {project.i18nKey ? t(project.i18nKey) : project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8 md:mb-10">{project.tech.map(tc => <span key={tc} className="label-text border border-[rgba(212,104,42,0.2)] px-2 md:px-3 py-1 text-[0.55rem] text-muted">{tc}</span>)}</div>
                <Link to={`/projetos/${project.slug}`} className="arrow-link label-text text-cream w-fit"><span className="link-underline">{t('projects.details')}</span><span className="arrow-icon"><ArrowUpRight /></span></Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 md:mt-24 pt-8 md:pt-12 border-t border-[rgba(212,104,42,0.15)] flex justify-end">
          <Link to="/projetos" className="arrow-link font-display text-xl md:text-3xl text-cream italic"><span className="link-underline">{t('projects.all')}</span><span className="arrow-icon" style={{ width: '28px', height: '28px' }}><ArrowRight /></span></Link>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const [ref, inView] = useInView();
  const { t } = useLang();
  const areas = [t('areas.1'), t('areas.2'), t('areas.3'), t('areas.4')];
  const steps = [
    { n: '01', title: t('process.s1.title'), desc: t('process.s1.desc') },
    { n: '02', title: t('process.s2.title'), desc: t('process.s2.desc') },
    { n: '03', title: t('process.s3.title'), desc: t('process.s3.desc') },
    { n: '04', title: t('process.s4.title'), desc: t('process.s4.desc') },
  ];
  return (
    <section className="bg-light py-16 md:py-24 lg:py-36 text-[#0a0a0a]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}>
            <div className="flex items-center gap-3 mb-8 md:mb-10"><span className="dot-accent" aria-hidden="true"></span><span className="label-text text-[#0a0a0a] opacity-40">{t('areas.label')}</span></div>
            <div className="flex flex-col gap-4 md:gap-6">
              {areas.map(area => <div key={area} className="group"><div className="w-full h-[1px] bg-[#0a0a0a] opacity-10 mb-4 md:mb-6" /><div className="flex items-center justify-between"><h3 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#0a0a0a] font-light transition-colors group-hover:text-[#d4682a]">{area}</h3><span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#d4682a]" aria-hidden="true"><ArrowRight /></span></div></div>)}
            </div>
          </div>
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s' }}>
            <div className="flex items-center gap-3 mb-8 md:mb-10"><span className="dot-accent" aria-hidden="true"></span><span className="label-text text-[#0a0a0a] opacity-40">{t('process.label')}</span></div>
            <div className="flex flex-col gap-8 md:gap-10">
              {steps.map(step => <div key={step.n} className="flex gap-4 md:gap-6 group"><span className="label-text opacity-30 mt-1 group-hover:text-[#d4682a] group-hover:opacity-100 transition-all" style={{ color: '#0a0a0a' }}>{step.n}</span><div><h4 className="font-display text-xl md:text-2xl text-[#0a0a0a] mb-1 md:mb-2 font-light group-hover:text-[#d4682a] transition-colors">{step.title}</h4><p className="text-[#3a3a3a]" style={{ fontSize: '0.85rem', fontWeight: 300, lineHeight: 1.6 }}>{step.desc}</p></div></div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const { t } = useLang();

  const contacts = [
    {
      label: 'Email',
      href: 'mailto:contato.alianamoraes@gmail.com',
      accent: true,
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
    },
    {
      label: 'GitHub',
      href: 'https://github.com/alianamoraes',
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/aliana-moraes/',
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/alianahuh',
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
    },
  ];

  return (
    <section id="contato" className="bg-dark py-24 md:py-32 lg:py-48 relative overflow-hidden">
      <div className="absolute bottom-6 md:bottom-8 left-4 md:left-10 lg:left-16 w-6 h-6 border-l border-b border-[rgba(212,104,42,0.15)]" aria-hidden="true" />
      <div className="absolute bottom-6 md:bottom-8 right-4 md:right-10 lg:right-16 w-6 h-6 border-r border-b border-[rgba(212,104,42,0.15)]" aria-hidden="true" />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 relative z-10" ref={ref}>
        <div className="flex items-center justify-center gap-3 mb-6 md:mb-8"><span className="dot-accent" aria-hidden="true"></span><span className="label-text text-muted">{t('contact.label')}</span></div>
        <h2 className="font-display text-cream mb-12 md:mb-16 text-center" style={{ fontSize: 'clamp(2.5rem, 10vw, 7rem)', lineHeight: 1, fontWeight: 300, letterSpacing: '-0.02em', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(32px)', transition: 'opacity 1s ease, transform 1s ease' }}>
          {t('contact.heading1')}<br /><em className="italic" style={{ color: '#d4682a' }}>{t('contact.heading2')}</em>
        </h2>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s',
          }}
        >
          {contacts.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="group border p-5 md:p-6 bg-[rgba(255,255,255,0.01)] hover:bg-[rgba(212,104,42,0.04)] transition-all duration-300"
              style={{ borderColor: item.accent ? 'rgba(212,104,42,0.32)' : 'rgba(240,237,232,0.12)' }}
            >
              <span className="label-text block mb-3" style={{ color: item.accent ? '#d4682a' : 'rgba(240,237,232,0.45)' }}>{item.label}</span>
              <div 
                className="transition-transform duration-300 group-hover:-translate-y-1"
                style={{ color: item.accent ? '#d4682a' : 'rgba(240, 237, 232, 0.7)' }}
              >
                {item.icon}
              </div>
              <span 
                className="label-text tracking-widest transition-colors mt-2"
                style={{ color: item.accent ? '#d4682a' : 'rgba(240, 237, 232, 0.3)' }}
              >
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (!state?.scrollTo) return;

    const timeout = window.setTimeout(() => {
      document.getElementById(state.scrollTo || '')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navigate('/', { replace: true, state: null });
    }, 120);

    return () => window.clearTimeout(timeout);
  }, [location.state, navigate]);

  return (
    <>
      <Hero />
      <ShortAbout />
      <SelectedProjects />
      <Approach />
      <ContactCTA />
    </>
  );
}
