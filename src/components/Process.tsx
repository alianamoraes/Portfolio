import { useInView } from '../hooks/useInView';

const steps = [
  {
    num: '01',
    title: 'Entendimento\nda ideia',
    desc: 'Começo ouvindo. Antes de qualquer linha de código ou traço de design, busco compreender o contexto, os objetivos e o que torna aquele projeto único.',
  },
  {
    num: '02',
    title: 'Organização\ne planejamento',
    desc: 'Com o problema definido, organizo o conteúdo, estruturo a arquitetura da informação e planejo como a experiência vai se desenrolar do início ao fim.',
  },
  {
    num: '03',
    title: 'Design e\ndesenvolvimento',
    desc: 'É aqui que a ideia ganha forma. Passo do visual para o código cuidando da tipografia, do ritmo, da responsividade e de cada detalhe da interface.',
  },
  {
    num: '04',
    title: 'Revisão\ne ajustes',
    desc: 'Revisão atenta de todos os elementos: legibilidade, contraste, comportamento em diferentes telas e consistência visual antes da entrega.',
  },
];

export default function Process() {
  const [headRef, headInView] = useInView({ threshold: 0.2 });
  const [stepsRef, stepsInView] = useInView({ threshold: 0.08 });

  return (
    <section
      id="processo"
      className="bg-dark py-24 md:py-36 lg:py-44"
      style={{ borderTop: '1px solid rgba(240,237,232,0.08)' }}
      aria-label="Processo criativo"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.25)' }}>04</span>
          <div style={{ width: '32px', height: '1px', background: 'rgba(240,237,232,0.12)' }} />
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.25)' }}>Processo</span>
        </div>

        {/* Big heading */}
        <div
          ref={headRef}
          className="mb-20 md:mb-28"
        >
          <h2
            className="font-display text-cream"
            style={{
              fontSize: 'clamp(4rem, 10vw, 11rem)',
              fontWeight: 300,
              lineHeight: 1,
              letterSpacing: '-0.03em',
              opacity: headInView ? 1 : 0,
              transform: headInView ? 'translateY(0)' : 'translateY(32px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
            }}
          >
            Project<br />
            <em style={{ fontStyle: 'italic' }}>Journey</em>
          </h2>
        </div>

        {/* Steps */}
        <div ref={stepsRef}>
          {steps.map((step, i) => (
            <div key={step.num}>
              <div style={{ height: '1px', background: 'rgba(240,237,232,0.08)' }} />
              <div
                className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 md:py-14"
                style={{
                  opacity: stepsInView ? 1 : 0,
                  transform: stepsInView ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.8s ease ${i * 0.12}s, transform 0.8s ease ${i * 0.12}s`,
                }}
              >
                {/* Step number */}
                <div className="md:col-span-1 flex items-start">
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.6rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(240,237,232,0.2)',
                    }}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Step title */}
                <div className="md:col-span-4">
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.6rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(240,237,232,0.2)',
                      display: 'block',
                      marginBottom: '12px',
                    }}
                  >
                    Etapa
                  </span>
                  <h3
                    className="font-display text-cream"
                    style={{
                      fontSize: 'clamp(1.4rem, 2.5vw, 2.5rem)',
                      fontWeight: 300,
                      lineHeight: 1.15,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {step.title}
                  </h3>
                </div>

                {/* Step desc */}
                <div className="md:col-span-5 md:col-start-7 flex items-center">
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.85rem',
                      color: 'rgba(240,237,232,0.45)',
                      fontWeight: 300,
                      lineHeight: 1.8,
                      maxWidth: '44ch',
                    }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
          <div style={{ height: '1px', background: 'rgba(240,237,232,0.08)' }} />
        </div>
      </div>
    </section>
  );
}
