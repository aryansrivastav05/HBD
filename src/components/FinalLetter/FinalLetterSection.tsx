import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import { MAIN_LETTER } from '../../data/letters';
import { LETTER_BACKGROUND_PHOTO } from '../../data/photos';
import { RibbonBow, SectionHeader } from '../common/CoquetteDecor';
import { playPaperOpenChime } from '../../utils/soundEffects';

export function FinalLetterSection({ isMuted }: { isMuted: boolean }) {
  const [opened, setOpened] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    playPaperOpenChime(isMuted);
  };

  return (
    <section
      id="letter"
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Optional soft background photo (gracefully invisible if file missing) */}
      {!bgFailed && (
        <img
          src={LETTER_BACKGROUND_PHOTO.src}
          alt=""
          aria-hidden="true"
          onError={() => setBgFailed(true)}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.14] blur-[2px] scale-105"
        />
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 248, 240, 0.92), rgba(249, 233, 238, 0.88) 70%, rgba(255, 248, 240, 0.96) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <SectionHeader
          eyebrow="From the Heart"
          heading={MAIN_LETTER.heading}
        />

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed-letter"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -12 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65 }}
              className="flex flex-col items-center"
            >
              <button
                type="button"
                onClick={handleOpen}
                aria-label="Open the birthday letter for Kanishka"
                className="group relative w-full max-w-[390px] aspect-[4/2.75] rounded-2xl shadow-[0_24px_60px_-18px_rgba(114,91,89,0.28)] border border-dusty-rose/40 cursor-pointer transition-transform duration-300 hover:-translate-y-2"
                style={{
                  background: 'linear-gradient(155deg, #F9E9EE 0%, #F2D6E0 100%)',
                }}
              >
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20">
                  <RibbonBow className="w-20 h-13 drop-shadow-sm" />
                </div>

                <svg
                  viewBox="0 0 400 275"
                  className="absolute inset-0 w-full h-full rounded-2xl pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 400,0 200,152"
                    fill="#F5D3DF"
                    stroke="#D9B0BF"
                    strokeWidth="1.2"
                  />
                  <polyline
                    points="0,275 165,126"
                    stroke="#D9B0BF"
                    strokeOpacity="0.65"
                    strokeWidth="1"
                    fill="none"
                  />
                  <polyline
                    points="400,275 235,126"
                    stroke="#D9B0BF"
                    strokeOpacity="0.65"
                    strokeWidth="1"
                    fill="none"
                  />
                </svg>

                {/* Wax Seal with initial "K" */}
                <span
                  className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-18 h-18 rounded-full flex items-center justify-center shadow-[0_10px_22px_rgba(156,100,120,0.42)] border-2 border-white/75 group-hover:scale-110 transition-transform"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, #E2B3C2 0%, #C78E9F 55%, #9C6478 100%)',
                  }}
                >
                  <span className="w-14 h-14 rounded-full border border-white/45 flex items-center justify-center font-display italic text-2xl text-white">
                    {MAIN_LETTER.sealLabel}
                  </span>
                </span>

                <span className="absolute bottom-4 left-0 right-0 text-center text-[11px] uppercase tracking-[0.22em] text-deep-rose font-medium">
                  Tap the seal to unfold
                </span>
              </button>

              <button
                type="button"
                onClick={handleOpen}
                className="mt-8 inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium text-white shadow-[0_12px_26px_-8px_rgba(156,100,120,0.6)] hover:-translate-y-0.5 transition-all cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #C78E9F 0%, #9C6478 100%)',
                }}
              >
                <MailOpen className="w-4 h-4" />
                <span>Open Letter</span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="unfolded-letter"
              initial={{ opacity: 0, y: 36, scale: 0.96, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative lined-paper rounded-3xl p-7 sm:p-12 md:p-14 border border-champagne/45 shadow-[0_28px_70px_-20px_rgba(114,91,89,0.28)]"
            >
              {/* Washi tape top accents */}
              <span
                aria-hidden="true"
                className="washi-tape washi-gold w-28 absolute -top-3 left-8 sm:left-12 -rotate-3"
              />
              <span
                aria-hidden="true"
                className="washi-tape washi-blush w-24 absolute -top-3 right-8 sm:right-12 rotate-3"
              />

              <div className="space-y-5 sm:space-y-6">
                {MAIN_LETTER.paragraphs.map((paragraph, index) => {
                  const isFirst = index === 0;
                  const isLast = index === MAIN_LETTER.paragraphs.length - 1;
                  return (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.22 + index * 0.22,
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={
                        isFirst
                          ? 'font-hand text-3xl sm:text-4xl text-deep-rose'
                          : isLast
                            ? 'font-hand text-3xl sm:text-[34px] text-deep-rose pt-3 text-right'
                            : 'font-serif text-xl sm:text-[22px] text-ink/90 leading-[1.7]'
                      }
                    >
                      {paragraph}
                    </motion.p>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.1, duration: 0.6 }}
                className="mt-8 pt-6 border-t border-dashed border-dusty-rose/30 flex items-center justify-between flex-wrap gap-3"
              >
                <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.18em] uppercase text-soft-brown/65">
                  <Heart className="w-3.5 h-3.5 text-dusty-rose fill-blush" />
                  <span>21 December 2026</span>
                </span>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="text-xs font-medium text-deep-rose hover:underline cursor-pointer"
                >
                  Fold envelope back
                </button>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

