import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-1 group"
      aria-label="Voltar ao início da página"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.4s ease, transform 0.4s ease',
        pointerEvents: visible ? 'auto' : 'none',
        background: 'transparent',
        border: '1px solid rgba(240,237,232,0.12)',
        padding: '12px',
        backdropFilter: 'blur(8px)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,237,232,0.3)';
        (e.currentTarget as HTMLElement).style.background = 'rgba(240,237,232,0.05)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,237,232,0.12)';
        (e.currentTarget as HTMLElement).style.background = 'transparent';
      }}
    >
      <span
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '1.1rem',
          color: 'rgba(240,237,232,0.5)',
          lineHeight: 1,
          display: 'block',
          transform: 'rotate(-90deg)',
        }}
      >
        ↑
      </span>
    </button>
  );
}
