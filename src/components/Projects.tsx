import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const projects = [
  {
    id: '01',
    name: 'Central Malvada',
    year: '2024',
    description: 'Aplicação web para a Central Malvada, fã-clube da banda Malvada, com foco em uma estética editorial e fotográfica.',
    tech: ['React', 'Vite'],
    link: 'https://central-malvada.vercel.app',
    imgAlt: 'Prévia do projeto Central Malvada — aplicação web de fã-clube com estética editorial',
    category: 'Aplicação Web',
  },
  {
    id: '02',
    name: 'Nexus Geo Enterprise',
    year: '2024',
    description: 'Plataforma de inteligência comercial e agro com painel de controle, mapas interativos, recursos de dados e assistente de IA integrado.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://nexus-geo-enterprise.vercel.app',
    imgAlt: 'Prévia do projeto Nexus Geo Enterprise — plataforma de inteligência comercial e agro',
    category: 'Plataforma Web',
  },
  {
    id: '03',
    name: 'TermiSim',
    year: '2024',
    description: 'Simulador narrativo interativo e visual novel em estilo cyberpunk com animações em SVG.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SVG'],
    link: 'https://alianamoraes.github.io/TermiSim/',
    imgAlt: 'Prévia do projeto TermiSim — simulador narrativo interativo em estilo cyberpunk',
    category: 'Experiência Interativa',
  },
  {
    id: '04',
    name: 'Page Valorant',
    year: '2023',
    description: 'Landing page responsiva para uma proposta de mentoria de eSports, com alternância de tema e validação de formulários.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    link: 'https://alianamoraes.github.io/PageValorant/',
    imgAlt: 'Prévia do projeto Page Valorant — landing page de mentoria de eSports',
    category: 'Landing Page',
  },
  {
    id: '05',
    name: 'Jogo da Velha',
    year: '2023',
    description: 'Jogo da velha com interface web, incluindo partidas entre pessoas e contra o computador.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    link: 'https://alianamoraes.github.io/JogodaVelha/',
    imgAlt: 'Prévia do projeto Jogo da Velha — jogo web com modo multiplayer e contra computador',
    category: 'Interface Web',
  },
];

// Artistic placeholder with editorial feel
function ProjectImagePlaceholder({ id, name, category }: { id: string; name: string; category: string }) {
  return (
    <div
      className="w-full h-full flex flex-col"
      style={{ background: '#111', border: '1px solid rgba(240,237,232,0.07)' }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-3 py-2"
        style={{ borderBottom: '1px solid rgba(240,237,232,0.07)' }}
      >
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.2)' }}>
          {category}
        </span>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(240,237,232,0.1)' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(240,237,232,0.1)' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(240,237,232,0.1)' }} />
        </div>
      </div>
      {/* Center content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-2">
        <span
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
            fontWeight: 300,
            color: 'rgba(240,237,232,0.07)',
            lineHeight: 1,
            letterSpacing: '-0.03em',
          }}
        >
          {id}
        </span>
        <div style={{ width: '24px', height: '1px', background: 'rgba(240,237,232,0.08)' }} />
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.6rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'rgba(240,237,232,0.12)',
            textAlign: 'center',
            padding: '0 1rem',
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.5rem',
            letterSpacing: '0.1em',
            color: 'rgba(240,237,232,0.07)',
            marginTop: '4px',
          }}
        >
          prévia indisponível
        </span>
      </div>
      {/* Bottom bar */}
      <div
        className="flex items-center px-3 py-2 justify-end"
        style={{ borderTop: '1px solid rgba(240,237,232,0.05)' }}
      >
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.45rem', color: 'rgba(240,237,232,0.1)', letterSpacing: '0.1em' }}>
          ver projeto ↗
        </span>
      </div>
    </div>
  );
}

function ProjectItem({
  project,
  index,
  layout,
}: {
  project: (typeof projects)[0];
  index: number;
  layout: 'wide' | 'half' | 'third';
}) {
  const [ref, inView] = useInView({ threshold: 0.08 });
  const [hovered, setHovered] = useState(false);

  const imgHeightMap = {
    wide: '56%',
    half: '65%',
    third: '72%',
  };

  return (
    <article
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.85s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s`,
      }}
    >
      {/* Image area */}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden relative"
        style={{
          paddingBottom: imgHeightMap[layout],
          position: 'relative',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`Abrir projeto ${project.name} (abre em nova aba)`}
      >
        <div
          className="absolute inset-0"
          style={{
            transform: hovered ? 'scale(1.03)' : 'scale(1)',
            transition: 'transform 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          <ProjectImagePlaceholder id={project.id} name={project.name} category={project.category} />
        </div>
        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: 'rgba(240,237,232,0.04)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
          aria-hidden="true"
        >
          <span
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1rem',
              fontWeight: 400,
              color: 'rgba(240,237,232,0.6)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            Abrir ↗
          </span>
        </div>
      </a>

      {/* Info below image */}
      <div className="pt-4 pb-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.6rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(240,237,232,0.3)',
            }}
          >
            {project.category}
          </span>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.6rem',
              letterSpacing: '0.1em',
              color: 'rgba(240,237,232,0.2)',
            }}
          >
            {project.year}
          </span>
        </div>

        <h3
          className="font-display text-cream mb-2"
          style={{
            fontSize: 'clamp(1.3rem, 2.5vw, 2rem)',
            fontWeight: 400,
            lineHeight: 1.1,
          }}
        >
          {project.name}
        </h3>

        <p
          className="text-sm mb-4"
          style={{
            color: 'rgba(240,237,232,0.45)',
            fontWeight: 300,
            lineHeight: 1.65,
            maxWidth: '36ch',
          }}
        >
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.6rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(240,237,232,0.25)',
                border: '1px solid rgba(240,237,232,0.1)',
                padding: '3px 8px',
              }}
            >
              {t}
            </span>
          ))}
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 group"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.65rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'rgba(240,237,232,0.5)',
          }}
        >
          <span className="link-underline group-hover:text-cream transition-colors">Ver projeto</span>
          <span
            style={{
              display: 'inline-block',
              transform: hovered ? 'translate(2px,-2px)' : 'none',
              transition: 'transform 0.3s ease',
            }}
          >
            ↗
          </span>
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  const [headRef, headInView] = useInView({ threshold: 0.2 });
  const [linkRef, linkInView] = useInView({ threshold: 0.3 });

  return (
    <section
      id="projetos"
      className="bg-dark py-24 md:py-36 lg:py-44"
      aria-label="Projetos selecionados"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(240,237,232,0.25)',
            }}
          >
            02
          </span>
          <div style={{ width: '32px', height: '1px', background: 'rgba(240,237,232,0.12)' }} />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(240,237,232,0.25)',
            }}
          >
            Projetos selecionados
          </span>
        </div>

        {/* Section heading */}
        <div ref={headRef} className="mb-16 md:mb-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="font-display text-cream"
              style={{
                fontSize: 'clamp(2.8rem, 7vw, 7rem)',
                fontWeight: 300,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                opacity: headInView ? 1 : 0,
                transform: headInView ? 'translateY(0)' : 'translateY(32px)',
                transition: 'opacity 0.9s ease, transform 0.9s ease',
              }}
            >
              Projetos<br />
              <em style={{ fontStyle: 'italic' }}>selecionados</em>
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.75rem',
                color: 'rgba(240,237,232,0.3)',
                fontWeight: 300,
                lineHeight: 1.6,
                maxWidth: '32ch',
                opacity: headInView ? 1 : 0,
                transition: 'opacity 0.9s ease 0.3s',
              }}
            >
              Cada projeto representa uma exploração diferente — de estética, tecnologia e forma de comunicar.
            </p>
          </div>
        </div>

        {/* Notice about previews */}
        <div
          className="mb-14 flex items-start gap-3"
          style={{
            padding: '12px 16px',
            border: '1px solid rgba(240,237,232,0.07)',
            background: 'rgba(240,237,232,0.02)',
          }}
        >
          <span style={{ color: 'rgba(240,237,232,0.2)', fontSize: '0.65rem', flexShrink: 0 }}>
            ◎
          </span>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              color: 'rgba(240,237,232,0.25)',
              fontWeight: 300,
              lineHeight: 1.6,
            }}
          >
            Prévias visuais indisponíveis no ambiente atual. Acesse cada link para ver o projeto em funcionamento.
          </p>
        </div>

        {/* Grid layout: editorial, asymmetric */}
        <div className="space-y-16 md:space-y-20">
          {/* Row 1: One wide project */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            <div className="md:col-span-7">
              <ProjectItem project={projects[0]} index={0} layout="wide" />
            </div>
            <div className="md:col-span-5 flex flex-col justify-end">
              <div
                className="mb-8 hidden md:block"
                style={{
                  borderLeft: '1px solid rgba(240,237,232,0.08)',
                  paddingLeft: '2rem',
                }}
              >
                <p
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: 'clamp(1.1rem, 1.8vw, 1.5rem)',
                    color: 'rgba(240,237,232,0.2)',
                    fontWeight: 300,
                    fontStyle: 'italic',
                    lineHeight: 1.5,
                  }}
                >
                  "Transformar uma ideia em uma experiência digital é o que me move."
                </p>
              </div>
              <ProjectItem project={projects[1]} index={1} layout="half" />
            </div>
          </div>

          {/* Row 2: Three equal projects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {projects.slice(2, 5).map((p, i) => (
              <ProjectItem key={p.id} project={p} index={i + 2} layout="third" />
            ))}
          </div>
        </div>

        {/* View all on GitHub */}
        <div
          ref={linkRef}
          className="mt-16 md:mt-20 flex items-center justify-between"
          style={{
            paddingTop: '2rem',
            borderTop: '1px solid rgba(240,237,232,0.08)',
            opacity: linkInView ? 1 : 0,
            transform: linkInView ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(240,237,232,0.2)',
            }}
          >
            {projects.length} projetos
          </span>
          <a
            href="https://github.com/alianamoraes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 group link-underline"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(240,237,232,0.5)',
            }}
          >
            <span className="group-hover:text-cream transition-colors">Ver GitHub completo</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
