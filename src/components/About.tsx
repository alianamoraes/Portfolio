import { useInView } from '../hooks/useInView';

export default function About() {
  const [leftRef, leftInView] = useInView({ threshold: 0.15 });
  const [rightRef, rightInView] = useInView({ threshold: 0.1 });

  return (
    <section
      id="sobre"
      className="bg-light py-24 md:py-36 lg:py-44"
      aria-label="Sobre Aliana Moraes"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(10,10,10,0.3)',
            }}
          >
            01
          </span>
          <div style={{ width: '32px', height: '1px', background: 'rgba(10,10,10,0.15)' }} />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(10,10,10,0.3)',
            }}
          >
            Sobre
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left col: big headline + paragraphs */}
          <div
            ref={leftRef}
            className="md:col-span-7 lg:col-span-6"
          >
            <h2
              className="font-display text-[#0a0a0a] mb-10"
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)',
                fontWeight: 300,
                lineHeight: 1.0,
                letterSpacing: '-0.02em',
                opacity: leftInView ? 1 : 0,
                transform: leftInView ? 'translateY(0)' : 'translateY(32px)',
                transition: 'opacity 0.9s ease, transform 0.9s ease',
              }}
            >
              Tecnologia,<br />
              criatividade<br />
              <em style={{ fontStyle: 'italic' }}>e experiência.</em>
            </h2>

            <div
              style={{
                width: '48px',
                height: '1px',
                background: 'rgba(10,10,10,0.15)',
                marginBottom: '2.5rem',
                opacity: leftInView ? 1 : 0,
                transition: 'opacity 0.9s ease 0.2s',
              }}
            />

            <div
              style={{
                opacity: leftInView ? 1 : 0,
                transform: leftInView ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s',
              }}
            >
              <p
                className="text-[#3a3a3a] leading-relaxed mb-6"
                style={{ fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.85 }}
              >
                Meu caminho passou pelas Ciências Biológicas antes de encontrar na computação o espaço certo para unir curiosidade científica e linguagem visual. Hoje, no 7º semestre de Ciência da Computação, concentro minha atenção em desenvolvimento front-end e design de interfaces.
              </p>
              <p
                className="text-[#3a3a3a] leading-relaxed"
                style={{ fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.85 }}
              >
                Acredito que um bom site começa muito antes do código: começa na compreensão da ideia, na escuta do problema e na tradução dessa intenção em algo que as pessoas sintam antes de entender.
              </p>
            </div>
          </div>

          {/* Right col: details */}
          <div
            ref={rightRef}
            className="md:col-span-4 lg:col-span-4 lg:col-start-9 flex flex-col justify-end gap-9"
            style={{
              opacity: rightInView ? 1 : 0,
              transform: rightInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s',
            }}
          >
            {/* Formação */}
            <div>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(10,10,10,0.3)',
                  display: 'block',
                  marginBottom: '10px',
                }}
              >
                Formação
              </span>
              <div style={{ height: '1px', background: 'rgba(10,10,10,0.1)', marginBottom: '12px' }} />
              <p style={{ fontSize: '0.85rem', color: '#1a1a1a', fontWeight: 400 }}>
                Ciência da Computação — 7º semestre
              </p>
              <p style={{ fontSize: '0.75rem', color: '#8a8a8a', fontWeight: 300, marginTop: '4px' }}>
                Passagem anterior pelas Ciências Biológicas
              </p>
            </div>

            {/* Localização */}
            <div>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(10,10,10,0.3)',
                  display: 'block',
                  marginBottom: '10px',
                }}
              >
                Localização
              </span>
              <div style={{ height: '1px', background: 'rgba(10,10,10,0.1)', marginBottom: '12px' }} />
              <p style={{ fontSize: '0.85rem', color: '#1a1a1a', fontWeight: 400 }}>Brasil</p>
            </div>

            {/* Idiomas */}
            <div>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(10,10,10,0.3)',
                  display: 'block',
                  marginBottom: '10px',
                }}
              >
                Idiomas
              </span>
              <div style={{ height: '1px', background: 'rgba(10,10,10,0.1)', marginBottom: '12px' }} />
              <div className="flex flex-col gap-2">
                {[
                  { lang: 'Português', level: 'Nativo' },
                  { lang: 'Inglês', level: 'Intermediário' },
                  { lang: 'Espanhol', level: 'Em aprendizado' },
                  { lang: 'Italiano', level: 'Em aprendizado' },
                ].map((item) => (
                  <div key={item.lang} className="flex justify-between items-baseline">
                    <span style={{ fontSize: '0.82rem', color: '#1a1a1a', fontWeight: 400 }}>{item.lang}</span>
                    <span style={{ fontFamily: 'Inter', fontSize: '0.6rem', letterSpacing: '0.08em', color: '#8a8a8a', textTransform: 'uppercase' }}>
                      {item.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interesses */}
            <div>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(10,10,10,0.3)',
                  display: 'block',
                  marginBottom: '10px',
                }}
              >
                Interesses
              </span>
              <div style={{ height: '1px', background: 'rgba(10,10,10,0.1)', marginBottom: '12px' }} />
              <p style={{ fontSize: '0.75rem', color: '#5a5a5a', fontWeight: 300, lineHeight: 1.75 }}>
                Pesquisa científica · Literatura acadêmica · Inovação tecnológica · Transformação de dados em experiências digitais
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
