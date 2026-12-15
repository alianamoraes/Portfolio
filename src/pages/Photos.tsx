import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { useLang } from '../hooks/useLang';
import galleryImages from '../data/galleryImages';

const photos = [
  galleryImages.foto25,
  galleryImages.foto1,
  galleryImages.foto4,
  galleryImages.foto5,
  galleryImages.foto6,
  galleryImages.foto7,
  galleryImages.foto8,
  galleryImages.foto9,
  galleryImages.foto10,
  galleryImages.foto11,
  galleryImages.foto12,
  galleryImages.foto13,
  galleryImages.foto14,
  galleryImages.foto15,
  galleryImages.foto16,
  galleryImages.foto17,
  galleryImages.foto18,
  galleryImages.foto19,
  galleryImages.foto20,
  galleryImages.foto21,
  galleryImages.foto22,
  galleryImages.foto23,
  galleryImages.foto24,
  galleryImages.foto26,
  galleryImages.foto27,
  galleryImages.foto28,
  galleryImages.foto29,
  galleryImages.foto30,
  galleryImages.foto31,
  galleryImages.foto32,
  galleryImages.foto33,
  galleryImages.foto34,
  galleryImages.foto35,
  galleryImages.foto36,
  galleryImages.foto37,
  galleryImages.foto38,
  galleryImages.foto39,
];

interface CarouselPhotoProps {
  src: string;
  index: number;
  containerRef: RefObject<HTMLDivElement | null>;
  registerItem: (index: number, node: HTMLDivElement | null) => void;
  reduceMotion: boolean;
}

function CarouselPhoto({ src, index, containerRef, registerItem, reduceMotion }: CarouselPhotoProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({
    target: itemRef,
    container: containerRef as RefObject<HTMLElement>,
    offset: ['end start', 'start end'],
  });

  const rotateYMotion = useTransform(scrollXProgress, [0, 0.5, 1], [24, 0, -24]);
  const depthMotion = useTransform(scrollXProgress, [0, 0.5, 1], [-120, 0, -120]);
  const scaleMotion = useTransform(scrollXProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
  const opacityMotion = useTransform(scrollXProgress, [0, 0.2, 0.5, 0.8, 1], [0.78, 0.96, 1, 0.96, 0.78]);

  useEffect(() => {
    registerItem(index, itemRef.current);
    return () => registerItem(index, null);
  }, [index, registerItem]);

  return (
    <div
      ref={itemRef}
      className="photos-slide flex-shrink-0 w-[80vw] sm:w-[70vw] md:w-[48vw] lg:w-[40vw] h-[48vh] sm:h-[55vh] md:h-[62vh] snap-center flex items-center justify-center"
      aria-label={`Foto ${index + 1} de ${photos.length}`}
    >
      <motion.div
        className="relative h-full w-full overflow-hidden border border-[rgba(240,237,232,0.12)] bg-[#111]"
        style={{
          rotateY: reduceMotion ? 0 : rotateYMotion,
          z: reduceMotion ? 0 : depthMotion,
          scale: reduceMotion ? 1 : scaleMotion,
          opacity: reduceMotion ? 1 : opacityMotion,
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={src}
          alt={`Foto ${index + 1} da galeria de Aliana Moraes`}
          className="h-full w-full object-contain"
          loading={index < 3 ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
        />
      </motion.div>
    </div>
  );
}

export default function Photos() {
  const [headerRef, headerInView] = useInView({ threshold: 0.05 });
  const { t } = useLang();
  const reduceMotion = Boolean(useReducedMotion());
  const carouselRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollFrame = useRef<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const registerItem = useCallback((index: number, node: HTMLDivElement | null) => {
    photoRefs.current[index] = node;
  }, []);

  const updateSelectedFromScroll = useCallback(() => {
    const container = carouselRef.current;
    if (!container) return;

    const center = container.getBoundingClientRect().left + container.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    photoRefs.current.forEach((node, index) => {
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setSelectedIndex((current) => current === nearestIndex ? current : nearestIndex);
  }, []);

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    const onScroll = () => {
      if (scrollFrame.current !== null) cancelAnimationFrame(scrollFrame.current);
      scrollFrame.current = requestAnimationFrame(updateSelectedFromScroll);
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      container.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (scrollFrame.current !== null) cancelAnimationFrame(scrollFrame.current);
    };
  }, [updateSelectedFromScroll]);

  const selectPhoto = (index: number) => {
    const container = carouselRef.current;
    const photo = photoRefs.current[index];
    if (!container || !photo) return;

    const containerRect = container.getBoundingClientRect();
    const photoRect = photo.getBoundingClientRect();
    const delta = photoRect.left + photoRect.width / 2 - (containerRect.left + container.clientWidth / 2);
    container.scrollTo({ left: container.scrollLeft + delta, behavior: reduceMotion ? 'auto' : 'smooth' });
    setSelectedIndex(index);

    const carouselTop = container.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: Math.max(0, carouselTop), behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const handleCarouselKeys = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectPhoto(Math.min(photos.length - 1, selectedIndex + 1));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectPhoto(Math.max(0, selectedIndex - 1));
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-dark pb-20 pt-28 text-cream md:pb-28 md:pt-36">
      <section ref={headerRef} aria-labelledby="photos-title">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-7 md:px-10 lg:px-16">
          <div className="mb-8 flex items-center gap-3 md:mb-10">
            <span className="dot-accent" aria-hidden="true" />
            <span className="label-text text-muted">{t('nav.photos')}</span>
            <div className="line-accent w-10 md:w-12" />
          </div>
          <h1
            id="photos-title"
            className="font-display"
            style={{
              color: '#f0ede8',
              fontSize: 'clamp(2.7rem, 7vw, 6.5rem)',
              lineHeight: 1,
              fontWeight: 300,
              letterSpacing: '-0.02em',
              opacity: headerInView ? 1 : 0,
              transform: headerInView ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            {t('nav.photos')}
          </h1>
        </div>
      </section>

      <section className="mt-8 md:mt-12" aria-label={t('photos.featured')}>
        <div
          ref={carouselRef}
          tabIndex={0}
          role="region"
          aria-label={t('photos.carouselLabel')}
          onKeyDown={handleCarouselKeys}
          className="photos-carousel hide-scrollbar flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-[10vw] py-8 sm:gap-7 md:gap-10 md:px-[26vw] lg:px-[30vw]"
        >
          {photos.map((src, index) => (
            <CarouselPhoto
              key={index}
              src={src}
              index={index}
              containerRef={carouselRef}
              registerItem={registerItem}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        <div className="mx-auto mt-2 flex max-w-[1440px] items-center justify-between px-5 text-muted sm:px-7 md:px-10 lg:px-16" aria-live="polite">
          <span className="label-text">{String(selectedIndex + 1).padStart(2, '0')}</span>
          <span className="label-text">{String(photos.length).padStart(2, '0')}</span>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-[1440px] px-5 sm:px-7 md:mt-14 md:px-10 lg:px-16" aria-label={t('photos.thumbnailsLabel')}>
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted" style={{ fontWeight: 300 }}>{t('photos.instructions')}</p>
          <span className="hidden label-text text-muted sm:inline">{String(photos.length).padStart(2, '0')}</span>
        </div>
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 sm:gap-3 md:grid-cols-12 md:gap-4">
          {photos.map((src, index) => (
            <button
              key={index}
              type="button"
              onClick={() => selectPhoto(index)}
              aria-label={`${t('photos.select')} ${index + 1}`}
              aria-pressed={selectedIndex === index}
              className={`photo-thumbnail ${selectedIndex === index ? 'selected' : ''}`}
            >
              <img src={src} alt="" loading="lazy" decoding="async" />
              <span>{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}