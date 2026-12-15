import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { useLang } from '../hooks/useLang';
import { projects } from '../data/projects';
import Tilt3D from '../components/Tilt3D';

function ProjectImage({ project }: { project: typeof projects[0] }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="w-full h-full relative overflow-hidden bg-[#111]">
      <img src={project.image} alt={`Prévia: ${project.name}`} className={`w-full h-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`} onLoad={() => setLoaded(true)} loading="lazy" />
      {!loaded && <div className="absolute inset-0 flex items-center justify-center"><span className="font-display text-4xl text-[rgba(240,237,232,0.05)]">{project.id}</span></div>}
    </div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView();
  const { t } = useLang();
  return (
    <div className="pt-32 pb-24 md:pb-36 bg-dark min-h-screen text-cream">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="mb-20 md:mb-28" ref={ref}>
          <div className="flex items-center gap-3 mb-10"><span className="dot-accent" aria-hidden="true"></span><span className="label-text text-muted">{t('projects.works')}</span><div className="line-accent w-12" /></div>
          <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)', lineHeight: 1.05, fontWeight: 300, letterSpacing: '-0.02em', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'opacity 0.9s ease, transform 0.9s ease' }}>
            {t('projects.heading1')} <br /><em className="italic" style={{ color: '#d4682a' }}>{t('projects.heading2')}</em>
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20 lg:gap-y-28">
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const { t } = useLang();
  const isEven = index % 2 === 0;
  return (
    <article ref={ref} className={`flex flex-col group ${!isEven ? 'md:mt-32' : ''}`} style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.9s ease, transform 0.9s ease' }}>
      <Tilt3D className="block w-full mb-6 overflow-hidden relative corner-brackets" style={{ aspectRatio: '4/3' }}>
        <Link to={`/projetos/${project.slug}`} className="w-full h-full block">
          <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]"><ProjectImage project={project} /></div>
          <div className="project-hover-overlay"><div className="crosshair"><div className="crosshair-dot"></div></div></div>
        </Link>
      </Tilt3D>
      <div className="flex items-center justify-between gap-4 mb-3 pb-3 border-b border-[rgba(212,104,42,0.15)]">
        <h2 className="font-display text-2xl md:text-3xl text-cream font-light">{project.name}</h2>
        <div className="flex items-center gap-2"><span className="dot-accent" aria-hidden="true" style={{ opacity: 0.5 }}></span><span className="label-text text-muted">{project.category}</span></div>
      </div>
      <p className="text-mid mb-5" style={{ fontSize: '0.85rem', fontWeight: 300, lineHeight: 1.6 }}>{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-6">{project.tech.map(tc => <span key={tc} className="label-text border border-[rgba(212,104,42,0.15)] px-2 py-1 text-[0.55rem] text-muted">{tc}</span>)}</div>
      <Link to={`/projetos/${project.slug}`} className="arrow-link label-text text-cream w-fit mt-auto"><span className="link-underline">{t('projects.details')}</span></Link>
    </article>
  );
}
