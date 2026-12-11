import { useInView } from '../hooks/useInView';
import { useLang } from '../hooks/useLang';

export default function About() {
  const [ref, inView] = useInView();
  const [listRef, listInView] = useInView({ threshold: 0.1 });
  const { t } = useLang();

  return (
    <div className="pt-32 pb-24 md:pb-36 bg-light min-h-screen text-[#0a0a0a]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex items-center gap-3 mb-16 md:mb-24" ref={ref}>
          <span className="dot-accent" aria-hidden="true"></span>
          <span className="label-text opacity-40">{t('nav.about')}</span>
          <div className="w-12 h-[1px]" style={{ background: 'rgba(212,104,42,0.3)' }} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-32" style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'opacity 0.9s ease, transform 0.9s ease' }}>
          <div className="md:col-span-8 lg:col-span-7">
            <h1 className="font-display mb-10" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', lineHeight: 1.05, fontWeight: 300, letterSpacing: '-0.02em' }}>
              {t('aboutPage.heading1')}<br /><em className="italic" style={{ color: '#d4682a' }}>{t('aboutPage.heading2')}</em>
            </h1>
            <div className="w-12 h-[1px] mb-10" style={{ background: 'rgba(212,104,42,0.3)' }} />
            <div className="space-y-6 text-[#3a3a3a]" style={{ fontSize: '1.05rem', fontWeight: 300, lineHeight: 1.75, maxWidth: '54ch' }}>
              <p>{t('aboutPage.p1')}</p>
              <p>{t('aboutPage.p2')}</p>
            </div>
          </div>
          <div className="md:col-span-4 lg:col-span-4 lg:col-start-9 flex flex-col justify-end gap-10">
            <div>
              <div className="flex items-center gap-2 mb-4"><span className="dot-accent" aria-hidden="true"></span><span className="label-text opacity-40">{t('aboutPage.profile')}</span></div>
              <div className="w-full h-[1px] mb-4" style={{ background: 'rgba(212,104,42,0.15)' }} />
              <p className="font-display text-2xl text-[#1a1a1a] font-light">Aliana Moraes</p>
              <p className="text-sm text-[#5a5a5a] mt-2">{t('hero.location')}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4"><span className="dot-accent" aria-hidden="true"></span><span className="label-text opacity-40">{t('aboutPage.education')}</span></div>
              <div className="w-full h-[1px] mb-4" style={{ background: 'rgba(212,104,42,0.15)' }} />
              <p className="font-display text-2xl text-[#1a1a1a] font-light">{t('aboutPage.degree')}</p>
              <p className="text-sm text-[#5a5a5a] mt-2">{t('aboutPage.semester')}</p>
              <p className="text-xs text-[#8a8a8a] mt-1">{t('aboutPage.prevStudies')}</p>
            </div>
          </div>
        </div>
        <div ref={listRef} className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 pt-16" style={{ borderTop: '1px solid rgba(212,104,42,0.15)', opacity: listInView ? 1 : 0, transform: listInView ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.9s ease, transform 0.9s ease' }}>
          <div>
            <div className="flex items-center gap-2 mb-6"><span className="dot-accent" aria-hidden="true"></span><span className="label-text opacity-40">{t('aboutPage.interests')}</span></div>
            <ul className="space-y-4">{[t('aboutPage.int1'), t('aboutPage.int2'), t('aboutPage.int3'), t('aboutPage.int4')].map(item => <li key={item} className="text-[#3a3a3a] pb-3" style={{ fontSize: '0.9rem', fontWeight: 300, borderBottom: '1px solid rgba(212,104,42,0.08)' }}>{item}</li>)}</ul>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-6"><span className="dot-accent" aria-hidden="true"></span><span className="label-text opacity-40">{t('aboutPage.languages')}</span></div>
            <ul className="space-y-4">{[{ l: 'Português', n: t('aboutPage.native') }, { l: 'English', n: t('aboutPage.intermediate') }, { l: 'Español', n: t('aboutPage.learning') }, { l: 'Italiano', n: t('aboutPage.learning') }].map(item => <li key={item.l} className="flex justify-between items-end pb-3 text-[#3a3a3a]" style={{ fontSize: '0.9rem', fontWeight: 300, borderBottom: '1px solid rgba(212,104,42,0.08)' }}><span>{item.l}</span><span className="label-text text-[#8a8a8a]">{item.n}</span></li>)}</ul>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-6"><span className="dot-accent" aria-hidden="true"></span><span className="label-text opacity-40">{t('aboutPage.techTools')}</span></div>
            <div className="flex flex-wrap gap-2">{['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3', 'JavaScript', 'Python', 'C++', 'C#', 'Figma', 'Adobe Lightroom', 'Git', 'GitHub'].map(tech => <span key={tech} className="px-3 py-1 text-[#3a3a3a]" style={{ fontSize: '0.75rem', fontWeight: 300, border: '1px solid rgba(212,104,42,0.2)' }}>{tech}</span>)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
