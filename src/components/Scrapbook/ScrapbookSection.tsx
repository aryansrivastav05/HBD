import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/birthdayConfig';
import { PhotoAspect, PhotoEntry, SCRAPBOOK_PHOTOS } from '../../data/photos';
import { SectionHeader, SparkleStar } from '../common/CoquetteDecor';
import { SmartPhoto } from '../common/SmartPhoto';
import { playSoftPop } from '../../utils/soundEffects';

const ASPECT_CLASSES: Record<PhotoAspect, string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
  tall: 'aspect-[2/3]',
};

const TAPE_CLASS: Record<NonNullable<PhotoEntry['tapeStyle']>, string> = {
  blush: 'washi-blush',
  gold: 'washi-gold',
  lavender: 'washi-lavender',
  lace: 'washi-lace',
  none: '',
};

export function ScrapbookSection({ isMuted }: { isMuted: boolean }) {
  const sortedPhotos = useMemo(
    () => [...SCRAPBOOK_PHOTOS].sort((a, b) => a.position - b.position),
    []
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    playSoftPop(isMuted);
  };

  const closeLightbox = () => setSelectedIndex(null);

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + sortedPhotos.length) % sortedPhotos.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % sortedPhotos.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? sortedPhotos[selectedIndex] : null;

  return (
    <section id="scrapbook" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={BIRTHDAY_CONFIG.scrapbook.eyebrow}
          heading={BIRTHDAY_CONFIG.scrapbook.heading}
          description={BIRTHDAY_CONFIG.scrapbook.description}
        />

        {/* Pinterest-inspired CSS masonry layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
          {sortedPhotos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.65,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transform: `rotate(${photo.rotation ?? 0}deg)`,
              }}
              className="break-inside-avoid pt-3"
            >
              <button
                type="button"
                onClick={() => openLightbox(index)}
                className="group relative w-full text-left bg-[#FFFDF9] p-3 sm:p-3.5 pb-6 rounded-xl border border-dusty-rose/22 shadow-[0_14px_34px_-14px_rgba(114,91,89,0.22)] hover:shadow-[0_22px_46px_-14px_rgba(156,100,120,0.3)] hover:rotate-0 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer block"
              >
                {/* Decorative Washi Tape */}
                {photo.tapeStyle && photo.tapeStyle !== 'none' && (
                  <span
                    aria-hidden="true"
                    className={`washi-tape ${TAPE_CLASS[photo.tapeStyle]} w-24 absolute -top-3 left-1/2 -translate-x-1/2 z-10 ${
                      index % 2 === 0 ? '-rotate-2' : 'rotate-2'
                    }`}
                  />
                )}

                <div
                  className={`w-full overflow-hidden rounded-lg bg-baby-pink ${ASPECT_CLASSES[photo.aspectRatio]}`}
                >
                  <SmartPhoto
                    src={photo.src}
                    alt={photo.alt}
                    placeholderHint={photo.placeholderHint}
                    placeholderLabel={`Photo ${String(photo.position).padStart(2, '0')}`}
                    imgClassName="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Handwritten Polaroid caption */}
                <figcaption className="mt-3.5 px-1 flex items-center justify-between gap-2">
                  <span className="font-hand text-xl sm:text-2xl text-deep-rose leading-snug">
                    {photo.caption}
                  </span>
                  {index % 3 === 0 ? (
                    <Heart className="w-4 h-4 text-dusty-rose/70 fill-blush shrink-0" />
                  ) : (
                    <SparkleStar className="w-3.5 h-3.5 text-champagne shrink-0" />
                  )}
                </figcaption>

                {photo.memoryDate && (
                  <span className="block px-1 mt-0.5 text-[10px] tracking-[0.18em] uppercase text-soft-brown/60">
                    {photo.memoryDate}
                  </span>
                )}
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Full-screen Scrapbook Lightbox */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#3B2A29]/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/90 text-deep-rose flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-deep-rose flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer z-20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-deep-rose flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer z-20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox card */}
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full bg-[#FFFDF9] p-3.5 sm:p-5 pb-6 rounded-2xl shadow-2xl"
            >
              <div className="w-full max-h-[68vh] aspect-[4/5] sm:aspect-auto sm:h-[58vh] rounded-xl overflow-hidden bg-baby-pink">
                <SmartPhoto
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  placeholderHint={activePhoto.placeholderHint}
                  placeholderLabel={`Photo ${String(activePhoto.position).padStart(2, '0')}`}
                  imgClassName="object-contain bg-[#FAF2F4]"
                  eager
                />
              </div>
              <div className="mt-4 text-center">
                <p className="font-hand text-2xl sm:text-3xl text-deep-rose">
                  {activePhoto.caption}
                </p>
                <p className="mt-1 text-xs text-soft-brown/65 tracking-[0.18em] uppercase">
                  {selectedIndex + 1} / {sortedPhotos.length}
                  {activePhoto.memoryDate ? ` · ${activePhoto.memoryDate}` : ''}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

