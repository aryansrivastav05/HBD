import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/birthdayConfig';
import { ALL_COLLAGE_PHOTOS } from '../../data/photos';
import { RibbonBow, SparkleStar } from '../common/CoquetteDecor';
import { SmartPhoto } from '../common/SmartPhoto';
import { launchFinaleFireworks } from '../../utils/confetti';
import { playSparkleChime } from '../../utils/soundEffects';

interface CelebrationFinaleProps {
  onReplay: () => void;
  isMuted: boolean;
}

export function CelebrationFinale({ onReplay, isMuted }: CelebrationFinaleProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const firedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !firedRef.current) {
            firedRef.current = true;
            launchFinaleFireworks();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const triggerCelebration = () => {
    playSparkleChime(isMuted);
    launchFinaleFireworks();
  };

  return (
    <section
      id="finale"
      ref={sectionRef}
      className="relative min-h-[96svh] flex flex-col items-center justify-center px-5 py-24 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(246, 221, 229, 0.72) 0%, rgba(233, 226, 244, 0.42) 48%, rgba(255, 248, 240, 0.96) 100%)',
      }}
    >
      {/* Animated Collage Strip of Her Photographs */}
      <div
        className="pointer-events-none max-w-6xl w-full grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4 mb-12 opacity-90"
        aria-hidden="true"
      >
        {ALL_COLLAGE_PHOTOS.slice(0, 5).map((photo, idx) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -4 : 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: idx % 2 === 0 ? -2.5 : 2.5 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.08 }}
            className={`bg-[#FFFDF9] p-1.5 sm:p-2 pb-4 sm:pb-5 rounded-xl shadow-[0_14px_30px_-14px_rgba(114,91,89,0.28)] border border-dusty-rose/25 ${
              idx >= 3 ? 'hidden sm:block' : ''
            }`}
          >
            <div className="aspect-[3/4] w-full rounded-lg overflow-hidden bg-baby-pink">
              <SmartPhoto
                src={photo.src}
                alt={photo.alt}
                placeholderHint=""
                placeholderLabel="♡"
                imgClassName="object-cover object-top"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Finale Hero Typography */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center max-w-2xl mx-auto"
      >
        <div className="flex justify-center mb-4">
          <RibbonBow className="w-20 h-13 drop-shadow-sm" />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-champagne/40 text-deep-rose text-[11px] tracking-[0.22em] uppercase font-medium mb-5 shadow-sm">
          <SparkleStar className="w-3 h-3 text-champagne" />
          <span>{BIRTHDAY_CONFIG.celebration.eyebrow}</span>
          <SparkleStar className="w-3 h-3 text-champagne" />
        </div>

        <h2
          className="font-display text-4xl sm:text-6xl text-ink leading-[1.08]"
          style={{ textShadow: '0 0 28px rgba(246, 221, 229, 0.9)' }}
        >
          {BIRTHDAY_CONFIG.celebration.heading}
        </h2>

        <p className="mt-6 font-serif italic text-xl sm:text-2xl text-soft-brown leading-relaxed">
          {BIRTHDAY_CONFIG.celebration.message}
        </p>

        <p className="mt-6 font-hand text-3xl sm:text-4xl text-deep-rose">
          {BIRTHDAY_CONFIG.celebration.finalLine}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <motion.button
            type="button"
            onClick={triggerCelebration}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-deep-rose bg-white/90 border border-champagne/50 shadow-md hover:bg-blush/50 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-champagne" />
            <span>Launch Fireworks ✨</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onReplay}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm sm:text-base font-medium text-white shadow-[0_14px_30px_-8px_rgba(156,100,120,0.65)] cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #C78E9F 0%, #9C6478 100%)',
            }}
          >
            <RotateCcw className="w-4 h-4" />
            <span>{BIRTHDAY_CONFIG.celebration.replayLabel}</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Delicate Footer */}
      <footer className="relative z-10 mt-16 text-center text-xs text-soft-brown/65 space-y-1">
        <p className="font-serif italic text-sm text-deep-rose/85">
          {BIRTHDAY_CONFIG.siteTitle} · {BIRTHDAY_CONFIG.birthdayDisplay}
        </p>
        <p>Made with warmth and care, just for you ♡</p>
      </footer>
    </section>
  );
}

