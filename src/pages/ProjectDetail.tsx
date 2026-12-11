import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { projects } from '../data/projects';
import { useInView } from '../hooks/useInView';
import { useLang } from '../hooks/useLang';

function ProjectHeroImage({ project }: { project: typeof projects[0] }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="w-full relative overflow-hidden bg-[#111] corner-brackets" style={{ height: '65vh', border: '1px solid rgba(212,104,42,0.1)' }}>
      <img src={project.image} alt={`Captura: ${project.name}`} className={`w-full h-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`} onLoad={() => setLoaded(true)} />
      {!loaded && <div className="absolute inset-0 flex items-center justify-center"><span className="font-display text-3xl italic text-[rgba(240,237,232,0.2)]">{project.name}</span></div>}
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [ref, inView] = useInView();
  const { t } = useLang();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) return <Navigate to="/projetos" replace />;
  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <div className="pt-24 pb-24 md:pb-36 bg-dark min-h-screen text-cream">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 mb-8 mt-4">
        <Link to="/projetos" className="inline-flex items-center gap-2 label-text text-muted hover:text-accent transition-colors group">
          <span className="group-hover:-translate-x-1 transition-transform" style={{ color: '#d4682a' }}>←</span>
          <span>{t('projects.back')}</span>
        </Link>
      </div>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16" ref={ref}>
        <div className="mb-16" style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'opacity 0.9s ease, transform 0.9s ease' }}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div>
              <div className="flex items-center gap-2 mb-4"><span className="dot-accent" aria-hidden="true"></span><span className="label-text text-muted">{project.category}</span></div>
              <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', lineHeight: 1.05, fontWeight: 300, letterSpacing: '-0.02em' }}>{project.name}</h1>
            </div>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-4 border border-[rgba(212,104,42,0.3)] hover:bg-[#d4682a] hover:text-[#0a0a0a] transition-all self-start md:self-auto label-text">
              <span>{t('projects.openSite')}</span><span>↗</span>
            </a>
          </div>
        </div>
        <div className="mb-20 md:mb-32 w-full" style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s' }}>
          <ProjectHeroImage project={project} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-32">
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-10">
            <div>
              <span className="label-text text-muted block mb-4">{t('projects.tech')}</span>
              <div className="line-accent w-full mb-4" style={{ opacity: 0.3 }} />
              <ul className="flex flex-col gap-2">{project.tech.map(tc => <li key={tc} className="text-cream" style={{ fontSize: '0.85rem', fontWeight: 300 }}>{tc}</li>)}</ul>
            </div>
            <div>
              <span className="label-text text-muted block mb-4">{t('projects.status')}</span>
              <div className="line-accent w-full mb-4" style={{ opacity: 0.3 }} />
              <p className="text-cream flex items-center gap-2" style={{ fontSize: '0.85rem', fontWeight: 300 }}><span className="dot-accent"></span> {t('projects.statusOnline')}</p>
            </div>
          </div>
          <div className="md:col-span-8 lg:col-span-7 lg:col-start-6">
            <h2 className="font-display text-3xl md:text-4xl text-cream mb-8 font-light italic">{t('projects.overview')}</h2>
            <div className="text-mid" style={{ fontSize: '1rem', fontWeight: 300, lineHeight: 1.8 }}><p>{project.fullDescription}</p></div>
          </div>
        </div>
        <div className="pt-16 flex flex-col items-center text-center" style={{ borderTop: '1px solid rgba(212,104,42,0.15)' }}>
          <span className="label-text text-muted mb-6">{t('projects.next')}</span>
          <Link to={`/projetos/${nextProject.slug}`} className="font-display text-cream hover:text-accent transition-colors group" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.1, fontWeight: 300 }}>
            <span className="inline-block transition-transform group-hover:-translate-x-2">{nextProject.name}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
