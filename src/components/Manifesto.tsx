import { useInView } from '../hooks/useInView';

export default function Manifesto() {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section
      className="bg-light py-24 md:py-36 overflow-hidden"
      aria-label="Proposta de valor"
    >
      <div
        ref={ref}
        className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
          {/* Left: editorial label */}
          <div className="md:col-span-3 flex flex-col justify-end pb-2">
            <span
              className="label-text text-[#0a0a0a] block mb-2"
              style={{ opacity: 0.3 }}
            >
              Proposta
            </span>
            <div className="line-thin-dark w-10 mb-6" />
            <p
              className="text-xs text-[#5a5a5a] leading-relaxed"
              style={{ fontWeight: 300, maxWidth: '20ch' }}
            >
              Design e código a serviço da comunicação humana.
            </p>
          </div>

          {/* Right: big statement */}
          <div className="md:col-span-9">
            <h2
              className="font-display text-[#0a0a0a]"
              style={{
                fontSize: 'clamp(2.5rem, 6.5vw, 7.5rem)',
                fontWeight: 300,
                lineHeight: 1.0,
                letterSpacing: '-0.02em',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 1s ease, transform 1s ease',
              }}
            >
              UX que as pessoas<br />
              <em style={{ fontStyle: 'italic' }}>sentem</em> antes<br />
              de entender.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
