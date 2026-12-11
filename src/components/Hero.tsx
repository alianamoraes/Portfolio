import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const nameRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const now = new Date();
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return (
    <section
      id="inicio"
      className="relative min-h-screen bg-dark flex flex-col overflow-hidden"
      aria-label="Apresentação de Aliana Moraes"
    >
      {/* Top editorial bar */}
      <div
        className="pt-14 px-6 md:px-10 lg:px-16 flex items-center justify-between mt-6"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1.2s ease 0.3s',
        }}
      >
        <div className="flex items-center gap-6">
          <span className="label-text" style={{ color: 'rgba(240,237,232,0.4)' }}>
            Brasil
          </span>
          <div className="line-thin w-5" style={{ display: 'inline-block', background: 'rgba(240,237,232,0.15)' }} />
          <span className="label-text" style={{ color: 'rgba(240,237,232,0.4)' }}>
            {timeStr}
          </span>
        </div>
        <span className="label-text text-right" style={{ color: 'rgba(240,237,232,0.4)' }}>
          Front-end & UI/UX
        </span>
      </div>

      {/* Top right floating editorial text */}
      <div
        className="absolute top-24 right-6 md:right-10 lg:right-16 flex flex-col items-end gap-2 mt-6"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1.4s ease 0.9s',
          maxWidth: '220px',
        }}
        aria-hidden="true"
      >
        <p
          className="text-right text-xs leading-relaxed"
          style={{
            color: 'rgba(240,237,232,0.35)',
            fontWeight: 300,
            lineHeight: 1.7,
          }}
        >
          Estudante de Ciência da Computação com olhar apurado para design e experiência do usuário.
        </p>
        <div
          className="w-6 mt-1"
          style={{ height: '1px', background: 'rgba(240,237,232,0.15)' }}
        />
      </div>

      {/* Main hero — name takes center stage */}
      <div className="flex-1 flex flex-col justify-end px-6 md:px-10 lg:px-16">

        {/* Big Name */}
        <div
          ref={nameRef}
          className="relative"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(60px)',
            transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
            transitionDelay: '0.1s',
          }}
        >
          <h1
            className="hero-name text-cream select-none block"
            style={{
              fontSize: 'clamp(5rem, 22vw, 24rem)',
              letterSpacing: '-0.03em',
              lineHeight: '0.84',
              marginBottom: '-0.08em',
            }}
            aria-label="Aliana Moraes — portfólio"
          >
            ALIANA
          </h1>
        </div>

        {/* Thin horizontal rule */}
        <div
          style={{
            height: '1px',
            background: 'rgba(240,237,232,0.12)',
            marginTop: '2rem',
            marginBottom: '2rem',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1.2s ease 0.5s',
          }}
        />

        {/* Bottom info row */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 md:pb-20"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 1s ease 0.65s, transform 1s ease 0.65s',
          }}
        >
          {/* Left: tagline */}
          <div style={{ maxWidth: '340px' }}>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: 'rgba(240,237,232,0.6)',
                fontWeight: 300,
                lineHeight: 1.75,
              }}
            >
              Desenvolvimento front-end, UI/UX e criação de sites com atenção aos detalhes e cuidado com a experiência de cada pessoa.
            </p>
          </div>

          {/* Center: Scroll indicator */}
          <div
            className="hidden md:flex flex-col items-center gap-2"
            style={{ opacity: 0.3 }}
            aria-hidden="true"
          >
            <div
              style={{
                width: '1px',
                height: '56px',
                background: 'rgba(240,237,232,0.6)',
                animation: 'scrollPulse 2.5s ease-in-out infinite',
              }}
            />
            <span className="label-text" style={{ fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(240,237,232,0.6)' }}>
              scroll
            </span>
          </div>

          {/* Right: GitHub */}
          <div className="flex flex-col items-start md:items-end gap-2">
            <span className="label-text" style={{ color: 'rgba(240,237,232,0.3)' }}>
              GitHub
            </span>
            <a
              href="https://github.com/alianamoraes"
              target="_blank"
              rel="noopener noreferrer"
              className="label-text link-underline"
              style={{ color: 'rgba(240,237,232,0.6)', letterSpacing: '0.08em' }}
            >
              alianamoraes ↗
            </a>
          </div>
        </div>
      </div>

      {/* Animated scroll arrow on mobile */}
      <div
        className="md:hidden flex justify-center pb-10"
        style={{
          opacity: loaded ? 0.3 : 0,
          transition: 'opacity 1s ease 1s',
        }}
        aria-hidden="true"
      >
        <div
          style={{
            width: '1px',
            height: '48px',
            background: 'rgba(240,237,232,0.6)',
            animation: 'scrollPulse 2.5s ease-in-out infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0% { opacity: 0.2; transform: scaleY(0.7) translateY(0); }
          50% { opacity: 0.8; transform: scaleY(1) translateY(6px); }
          100% { opacity: 0.2; transform: scaleY(0.7) translateY(0); }
        }
      `}</style>
    </section>
  );
}
