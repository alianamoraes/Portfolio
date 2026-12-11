import { useInView } from '../hooks/useInView';

const areas = [
  { name: 'Desenvolvimento\nFront-end', num: '01' },
  { name: 'UI/UX e\nInterfaces Digitais', num: '02' },
  { name: 'Criação de Sites', num: '03' },
  { name: 'Interfaces\nResponsivas', num: '04' },
  { name: 'Experiências\nInterativas', num: '05' },
];

const techGroups = [
  {
    label: 'Linguagens',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Python', 'C++', 'C#'],
  },
  {
    label: 'Frameworks & Libs',
    items: ['React', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'Design & Ferramentas',
    items: ['Figma', 'Adobe Creative Suite', 'Adobe Lightroom Classic', 'Canva'],
  },
  {
    label: 'Versionamento',
    items: ['Git', 'GitHub'],
  },
];

export default function Skills() {
  const [headRef, headInView] = useInView({ threshold: 0.15 });
  const [listRef, listInView] = useInView({ threshold: 0.08 });
  const [techRef, techInView] = useInView({ threshold: 0.1 });

  return (
    <section
      id="habilidades"
      className="bg-dark py-24 md:py-36 lg:py-44"
      style={{ borderTop: '1px solid rgba(240,237,232,0.08)' }}
      aria-label="Habilidades e áreas de atuação"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.25)' }}>03</span>
          <div style={{ width: '32px', height: '1px', background: 'rgba(240,237,232,0.12)' }} />
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.25)' }}>Habilidades</span>
        </div>

        {/* Top two-column layout */}
        <div
          ref={headRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-20 md:mb-28"
        >
          <div className="md:col-span-5">
            <h2
              className="font-display text-cream"
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)',
                fontWeight: 300,
                lineHeight: 1.0,
                letterSpacing: '-0.02em',
                opacity: headInView ? 1 : 0,
                transform: headInView ? 'translateY(0)' : 'translateY(28px)',
                transition: 'opacity 0.9s ease, transform 0.9s ease',
              }}
            >
              Áreas de<br />
              <em style={{ fontStyle: 'italic' }}>atuação</em>
            </h2>
          </div>
          <div
            className="md:col-span-5 md:col-start-8 flex items-end"
            style={{
              opacity: headInView ? 1 : 0,
              transition: 'opacity 0.9s ease 0.3s',
            }}
          >
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.8rem',
                color: 'rgba(240,237,232,0.4)',
                fontWeight: 300,
                lineHeight: 1.75,
              }}
            >
              Estudo constante, atenção ao detalhe e foco em criar interfaces que sirvam de verdade às pessoas.
            </p>
          </div>
        </div>

        {/* Areas - large editorial list */}
        <div
          ref={listRef}
          className="mb-24 md:mb-32"
        >
          {areas.map((area, i) => (
            <div key={area.num}>
              <div style={{ height: '1px', background: 'rgba(240,237,232,0.08)' }} />
              <div
                className="py-6 md:py-8 flex items-center justify-between gap-4"
                style={{
                  opacity: listInView ? 1 : 0,
                  transform: listInView ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `opacity 0.7s ease ${i * 0.08}s, transform 0.7s ease ${i * 0.08}s`,
                }}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.6rem',
                      letterSpacing: '0.15em',
                      color: 'rgba(240,237,232,0.2)',
                      flexShrink: 0,
                      paddingTop: '0.1em',
                    }}
                  >
                    {area.num}
                  </span>
                  <h3
                    className="font-display text-cream"
                    style={{
                      fontSize: 'clamp(1.8rem, 4.5vw, 4.5rem)',
                      fontWeight: 300,
                      whiteSpace: 'pre-line',
                      lineHeight: 1.1,
                      transition: 'color 0.4s ease',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(240,237,232,0.5)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#f0ede8'; }}
                  >
                    {area.name}
                  </h3>
                </div>
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.6rem',
                    letterSpacing: '0.1em',
                    color: 'rgba(240,237,232,0.1)',
                    flexShrink: 0,
                  }}
                >
                  ↗
                </span>
              </div>
            </div>
          ))}
          <div style={{ height: '1px', background: 'rgba(240,237,232,0.08)' }} />
        </div>

        {/* Technologies grid */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.2)' }}>
              Tecnologias & ferramentas
            </span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(240,237,232,0.08)' }} />
          </div>

          <div
            ref={techRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6"
          >
            {techGroups.map((group, i) => (
              <div
                key={group.label}
                style={{
                  opacity: techInView ? 1 : 0,
                  transform: techInView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.8s ease ${i * 0.1}s, transform 0.8s ease ${i * 0.1}s`,
                }}
              >
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.6rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'rgba(240,237,232,0.25)',
                    display: 'block',
                    marginBottom: '1rem',
                  }}
                >
                  {group.label}
                </span>
                <div style={{ height: '1px', background: 'rgba(240,237,232,0.08)', marginBottom: '1.25rem' }} />
                <ul className="flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.8rem',
                        color: 'rgba(240,237,232,0.5)',
                        fontWeight: 300,
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
