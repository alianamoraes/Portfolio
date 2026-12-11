import { useState, useRef, useEffect } from 'react';
import { useLang } from '../hooks/useLang';
import { type Lang, langLabels, langNames } from '../data/i18n';

const langs: Lang[] = ['pt', 'en', 'es', 'it'];

export default function LangSelector() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Fechar ao clicar fora
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Fechar com Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Idioma atual: ${langNames[lang]}. Clique para trocar.`}
        className="flex items-center gap-1.5 px-2.5 py-1.5 border border-[rgba(212,104,42,0.25)] hover:border-[#d4682a] transition-colors"
        style={{ minWidth: '44px', minHeight: '36px' }}
      >
        <span className="dot-accent" aria-hidden="true" style={{ width: '3px', height: '3px' }}></span>
        <span style={{ fontFamily: 'Inter', fontSize: '0.6rem', letterSpacing: '0.15em', color: '#d4682a', fontWeight: 500 }}>
          {langLabels[lang]}
        </span>
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}>
          <path d="M1 2.5L4 5.5L7 2.5" stroke="#d4682a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Selecionar idioma"
          className="absolute top-full right-0 mt-2 flex flex-col overflow-hidden z-50"
          style={{ background: '#0a0a0a', border: '1px solid rgba(212,104,42,0.2)', minWidth: '100px' }}
        >
          {langs.map((l) => (
            <button
              key={l}
              role="option"
              aria-selected={lang === l}
              type="button"
              onClick={() => { setLang(l); setOpen(false); }}
              className="flex items-center gap-2 px-3 py-2.5 text-left transition-colors hover:bg-[rgba(212,104,42,0.1)]"
              style={{
                fontFamily: 'Inter',
                fontSize: '0.6rem',
                letterSpacing: '0.12em',
                color: lang === l ? '#d4682a' : 'rgba(240,237,232,0.5)',
                fontWeight: lang === l ? 500 : 400,
                borderBottom: '1px solid rgba(212,104,42,0.08)',
                minHeight: '40px',
              }}
            >
              <span style={{ fontWeight: 600, width: '20px' }}>{langLabels[l]}</span>
              <span>{langNames[l]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
