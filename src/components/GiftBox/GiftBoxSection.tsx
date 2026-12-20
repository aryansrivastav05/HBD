import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/birthdayConfig';
import { RibbonBow, SectionHeader, SparkleStar } from '../common/CoquetteDecor';
import { launchGiftBurst } from '../../utils/confetti';
import { playSparkleChime } from '../../utils/soundEffects';

export function GiftBoxSection({ isMuted }: { isMuted: boolean }) {
  const [unwrapped, setUnwrapped] = useState(false);

  const handleUnwrap = () => {
    if (unwrapped) return;
    setUnwrapped(true);
    playSparkleChime(isMuted);
    launchGiftBurst();
  };

  return (
    <section
      id="gift"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center">
        <SectionHeader
          eyebrow={BIRTHDAY_CONFIG.giftBox.eyebrow}
          heading={BIRTHDAY_CONFIG.giftBox.heading}
        />

        {/* Gift Box Stage */}
        <div className="relative flex flex-col items-center justify-center min-h-[320px] sm:min-h-[350px]">
          {/* Soft halo */}
          <div
            className="pointer-events-none absolute w-72 h-72 rounded-full bg-blush/55 blur-3xl"
            aria-hidden="true"
          />

          {/* Floating sparkles around box */}
          <SparkleStar className="absolute top-6 left-[18%] sm:left-[26%] w-5 h-5 text-champagne animate-twinkle" />
          <SparkleStar
            className="absolute top-14 right-[16%] sm:right-[25%] w-4 h-4 text-dusty-rose animate-twinkle"
          />
          <SparkleStar
            className="absolute bottom-20 left-[14%] sm:left-[22%] w-4 h-4 text-champagne/80 animate-twinkle"
          />

          <div
            onClick={!unwrapped ? handleUnwrap : undefined}
            role={!unwrapped ? 'button' : undefined}
            tabIndex={!unwrapped ? 0 : undefined}
            onKeyDown={(e) => {
              if (!unwrapped && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                handleUnwrap();
              }
            }}
            aria-label={!unwrapped ? 'Unwrap your birthday gift' : 'Gift opened'}
            className={`relative w-52 sm:w-60 h-44 sm:h-48 mt-14 select-none ${
              !unwrapped ? 'cursor-pointer group' : ''
            }`}
          >
            {/* Revealed Birthday Card rising from box */}
            <AnimatePresence>
              {unwrapped && (
                <motion.div
                  initial={{ y: 40, scale: 0.72, opacity: 0 }}
                  animate={{ y: -115, scale: 1, opacity: 1 }}
                  exit={{ y: 30, scale: 0.8, opacity: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 180,
                    damping: 18,
                    delay: 0.25,
                  }}
                  className="absolute left-1/2 -translate-x-1/2 top-0 w-[min(90vw,340px)] z-30 bg-[#FFFDF8] rounded-3xl p-6 sm:p-7 border border-champagne/50 shadow-[0_24px_60px_-14px_rgba(156,100,120,0.34)] text-center"
                >
                  <div className="inline-flex items-center gap-1.5 text-champagne mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-deep-rose">
                      {BIRTHDAY_CONFIG.giftBox.revealedTag}
                    </span>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-ink leading-tight">
                    {BIRTHDAY_CONFIG.giftBox.revealedTitle}
                  </h3>
                  <p className="mt-3 font-serif italic text-lg text-soft-brown leading-relaxed">
                    {BIRTHDAY_CONFIG.giftBox.revealedMessage}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Box Lid + Animated Bow */}
            <motion.div
              initial={false}
              animate={
                unwrapped
                  ? { y: -76, x: -34, rotate: -26, opacity: 0.35 }
                  : { y: 0, x: 0, rotate: 0, opacity: 1 }
              }
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-8 -left-3 -right-3 h-12 rounded-xl z-20 shadow-md border border-dusty-rose/35"
              style={{
                background: 'linear-gradient(135deg, #F8DFE8 0%, #EFC6D4 100%)',
              }}
            >
              {/* Vertical satin ribbon on lid */}
              <div
                className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 shadow-inner"
                style={{
                  background: 'linear-gradient(90deg, #C78E9F 0%, #D9A7B7 50%, #B87B8E 100%)',
                }}
              />
              {/* Satin Bow */}
              <div className="absolute -top-11 left-1/2 -translate-x-1/2 group-hover:scale-105 transition-transform">
                <RibbonBow className="w-24 h-16 drop-shadow-md" color="#B57288" accent="#FCEFF3" />
              </div>
            </motion.div>

            {/* Box Base */}
            <div
              className="relative w-full h-full rounded-2xl border border-dusty-rose/40 shadow-[0_24px_48px_-14px_rgba(114,91,89,0.3)] overflow-hidden z-10"
              style={{
                background: 'linear-gradient(160deg, #F9E9EE 0%, #F0D2DC 100%)',
              }}
            >
              {/* Soft inner shadow at top rim */}
              <div className="absolute top-0 inset-x-0 h-5 bg-gradient-to-b from-[#9C6478]/18 to-transparent" />
              {/* Vertical ribbon */}
              <div
                className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8"
                style={{
                  background: 'linear-gradient(90deg, #C78E9F 0%, #DDAFC0 50%, #B87B8E 100%)',
                }}
              />
              {/* Subtle horizontal ribbon */}
              <div
                className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-6 opacity-85"
                style={{
                  background: 'linear-gradient(180deg, #D8B78A 0%, #EBD3B0 50%, #C7A06D 100%)',
                }}
              />
            </div>
          </div>

          {/* Action button */}
          <div className={`${unwrapped ? 'mt-24 sm:mt-28' : 'mt-10'} relative z-20`}>
            {!unwrapped ? (
              <motion.button
                type="button"
                onClick={handleUnwrap}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm sm:text-base font-medium text-white shadow-[0_12px_28px_-8px_rgba(156,100,120,0.62)] cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #C78E9F 0%, #9C6478 100%)',
                }}
              >
                <Sparkles className="w-4 h-4" />
                <span>{BIRTHDAY_CONFIG.giftBox.buttonLabel}</span>
              </motion.button>
            ) : (
              <button
                type="button"
                onClick={() => setUnwrapped(false)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium text-deep-rose bg-white/80 border border-dusty-rose/30 hover:bg-blush/50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Wrap it again</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

