import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const faqs = [
  {
    q: 'Que tipos de projetos você desenvolve?',
    a: 'Desenvolvo sites, landing pages e aplicações web com foco em front-end e experiência do usuário. Minha atenção está na interface, na responsividade e no cuidado com cada detalhe visual e funcional.',
  },
  {
    q: 'Como funciona o início de um projeto?',
    a: 'Começo com uma conversa para entender a ideia, os objetivos e o contexto. A partir daí, estruturo o planejamento e compartilho as etapas antes de avançar para o design e o desenvolvimento.',
  },
  {
    q: 'O site será adaptado para celular?',
    a: 'Sim. Trabalho com responsividade desde o início do projeto, garantindo que a experiência seja consistente em computadores, tablets e celulares.',
  },
  {
    q: 'Quais tecnologias você utiliza?',
    a: 'Trabalho com HTML5, CSS3, JavaScript, React, TypeScript e Tailwind CSS. Para design, uso Figma e ferramentas da Adobe. A escolha depende do escopo e das necessidades de cada projeto.',
  },
  {
    q: 'Como posso entrar em contato?',
    a: 'Por agora, o GitHub é o canal disponível confirmado: github.com/alianamoraes. Outras formas de contato serão adicionadas em breve.',
  },
];

function AccordionItem({
  faq,
  isOpen,
  onToggle,
  index,
  inView,
}: {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
  inView: boolean;
}) {
  return (
    <div
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`,
        borderTop: '1px solid rgba(10,10,10,0.1)',
      }}
    >
      <button
        className="w-full text-left py-6 flex items-start justify-between gap-4 group"
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
      >
        <span
          className="font-display text-[#0a0a0a]"
          style={{
            fontSize: 'clamp(1rem, 1.3vw, 1.25rem)',
            fontWeight: 400,
            lineHeight: 1.3,
            transition: 'color 0.3s ease',
            color: isOpen ? '#0a0a0a' : '#3a3a3a',
          }}
        >
          {faq.q}
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '1.2rem',
            fontWeight: 300,
            color: 'rgba(10,10,10,0.3)',
            flexShrink: 0,
            marginTop: '2px',
            display: 'inline-block',
            transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
          }}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: isOpen ? '300px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.85rem',
            color: '#5a5a5a',
            fontWeight: 300,
            lineHeight: 1.8,
            paddingBottom: '1.5rem',
            maxWidth: '55ch',
          }}
        >
          {faq.a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const [headRef, headInView] = useInView({ threshold: 0.2 });
  const [listRef, listInView] = useInView({ threshold: 0.1 });

  return (
    <section
      className="bg-light py-24 md:py-36"
      style={{ borderTop: '1px solid rgba(10,10,10,0.08)' }}
      aria-label="Perguntas frequentes"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(10,10,10,0.25)' }}>05</span>
          <div style={{ width: '32px', height: '1px', background: 'rgba(10,10,10,0.1)' }} />
          <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(10,10,10,0.25)' }}>FAQ</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left: heading + subtext */}
          <div
            ref={headRef}
            className="md:col-span-4"
          >
            <h2
              className="font-display text-[#0a0a0a] mb-6"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 3.8rem)',
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                opacity: headInView ? 1 : 0,
                transform: headInView ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 0.9s ease, transform 0.9s ease',
              }}
            >
              Perguntas<br />
              <em style={{ fontStyle: 'italic' }}>frequentes</em>
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.78rem',
                color: '#7a7a7a',
                fontWeight: 300,
                lineHeight: 1.75,
                maxWidth: '24ch',
                opacity: headInView ? 1 : 0,
                transition: 'opacity 0.9s ease 0.2s',
              }}
            >
              Algumas coisas importantes para considerar antes de iniciarmos uma conversa.
            </p>
          </div>

          {/* Right: accordion */}
          <div
            ref={listRef}
            className="md:col-span-7 md:col-start-6"
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                faq={faq}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
                index={i}
                inView={listInView}
              />
            ))}
            <div style={{ height: '1px', background: 'rgba(10,10,10,0.1)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
