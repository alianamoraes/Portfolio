import { useInView } from '../hooks/useInView';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.12 });

  return (
    <section
      id="contato"
      className="bg-dark py-24 md:py-36 lg:py-48 relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(240,237,232,0.08)' }}
      aria-label="Contato"
    >
      {/* Background ghost number */}
      <div
        className="absolute inset-y-0 right-0 flex items-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
        style={{ right: '-5%' }}
      >
        <span
          className="font-display"
          style={{
            fontSize: 'clamp(18rem, 45vw, 60rem)',
            fontWeight: 300,
            lineHeight: 1,
            color: 'rgba(240,237,232,0.018)',
            letterSpacing: '-0.05em',
          }}
        >
          06
        </span>
      </div>

      <div
        className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 relative z-10"
        ref={ref}
      >
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.25)' }}>06</span>
          <div style={{ width: '32px', height: '1px', background: 'rgba(240,237,232,0.12)' }} />
          <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.25)' }}>Contato</span>
        </div>

        {/* Big CTA heading */}
        <div className="mb-20 md:mb-24">
          <h2
            className="font-display text-cream"
            style={{
              fontSize: 'clamp(3rem, 9.5vw, 11rem)',
              fontWeight: 300,
              lineHeight: 0.92,
              letterSpacing: '-0.03em',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(48px)',
              transition: 'opacity 1.1s cubic-bezier(0.16,1,0.3,1), transform 1.1s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            Vamos criar<br />
            algo que<br />
            <em style={{ fontStyle: 'italic' }}>move pessoas</em>
            <span style={{ color: 'rgba(240,237,232,0.35)', fontSize: '0.7em' }}> →</span>
          </h2>
        </div>

        {/* Line */}
        <div
          style={{
            height: '1px',
            background: 'rgba(240,237,232,0.1)',
            marginBottom: '3rem',
            opacity: inView ? 1 : 0,
            transition: 'opacity 1s ease 0.4s',
          }}
        />

        {/* Body */}
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-10"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s',
          }}
        >
          <div className="md:col-span-6 lg:col-span-5">
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.9rem',
                color: 'rgba(240,237,232,0.45)',
                fontWeight: 300,
                lineHeight: 1.85,
                marginBottom: '2.5rem',
              }}
            >
              Se você tem uma ideia, um projeto ou simplesmente quer conhecer meu trabalho com mais calma,
              meu GitHub é o ponto de partida. Mais formas de contato em breve.
            </p>

            <a
              href="https://github.com/alianamoraes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 group"
              aria-label="Visitar GitHub de Aliana Moraes (abre em nova aba)"
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem 2rem',
                  border: '1px solid rgba(240,237,232,0.15)',
                  transition: 'background 0.3s ease, border-color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(240,237,232,0.05)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,237,232,0.3)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,237,232,0.15)';
                }}
              >
                <span
                  className="font-display text-cream"
                  style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', fontWeight: 300 }}
                >
                  github.com/alianamoraes
                </span>
                <span
                  style={{
                    fontFamily: 'Inter',
                    fontSize: '1.1rem',
                    color: 'rgba(240,237,232,0.6)',
                    transition: 'transform 0.3s ease',
                  }}
                  className="group-hover:translate-x-1 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </div>
            </a>
          </div>

          {/* Right: contact details */}
          <div
            className="md:col-span-4 md:col-start-9 flex flex-col justify-end gap-5"
          >
            <div style={{ height: '1px', background: 'rgba(240,237,232,0.08)', marginBottom: '8px' }} />
            <div>
              <span style={{ fontFamily: 'Inter', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.2)', display: 'block', marginBottom: '6px' }}>
                Identidade
              </span>
              <p style={{ fontFamily: 'Inter', fontSize: '0.82rem', color: 'rgba(240,237,232,0.5)', fontWeight: 300 }}>
                Aliana Moraes
              </p>
            </div>
            <div>
              <span style={{ fontFamily: 'Inter', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.2)', display: 'block', marginBottom: '6px' }}>
                Atuação
              </span>
              <p style={{ fontFamily: 'Inter', fontSize: '0.82rem', color: 'rgba(240,237,232,0.5)', fontWeight: 300 }}>
                Desenvolvedora front-end & UI/UX
              </p>
            </div>
            <div>
              <span style={{ fontFamily: 'Inter', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.2)', display: 'block', marginBottom: '6px' }}>
                Localização
              </span>
              <p style={{ fontFamily: 'Inter', fontSize: '0.82rem', color: 'rgba(240,237,232,0.5)', fontWeight: 300 }}>
                Brasil
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
