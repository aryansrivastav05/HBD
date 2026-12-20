import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/birthdayConfig';
import { HERO_PHOTO } from '../../data/photos';
import { FloralSprig, RibbonBow, SparkleStar, TinyHeart } from '../common/CoquetteDecor';
import { SmartPhoto } from '../common/SmartPhoto';

export function BirthdayHero() {
  const scrollNext = () => {
    const el = document.getElementById('scrapbook');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center items-center px-5 pt-24 pb-16 overflow-hidden"
    >
      {/* Soft radial aura behind hero */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(246, 221, 229, 0.58) 0%, rgba(233, 226, 244, 0.25) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Headline & Wish */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 border border-champagne/40 text-deep-rose text-[11px] sm:text-xs tracking-[0.22em] uppercase font-medium shadow-sm">
            <SparkleStar className="w-3 h-3 text-champagne" />
            <span>{BIRTHDAY_CONFIG.hero.eyebrow}</span>
            <SparkleStar className="w-3 h-3 text-champagne" />
          </div>

          <h1 className="mt-6 font-display text-5xl sm:text-6xl xl:text-7xl text-ink leading-[1.06] tracking-tight">
            <span className="block text-deep-rose font-hand text-4xl sm:text-5xl xl:text-6xl mb-1 font-normal">
              Happy Birthday,
            </span>
            <span>{BIRTHDAY_CONFIG.name}!</span>
          </h1>

          <p className="mt-6 font-serif italic text-xl sm:text-2xl text-soft-brown/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {BIRTHDAY_CONFIG.hero.description}
          </p>

          <p className="mt-4 text-xs sm:text-sm text-soft-brown/70 tracking-wide">
            {BIRTHDAY_CONFIG.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={scrollNext}
              className="px-7 py-3 rounded-full text-sm font-medium text-white shadow-[0_12px_26px_-8px_rgba(156,100,120,0.6)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #C78E9F 0%, #9C6478 100%)',
              }}
            >
              Open the Scrapbook ♡
            </button>
            <button
              type="button"
              onClick={() => {
                document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-full text-sm font-medium text-deep-rose bg-white/80 border border-dusty-rose/35 hover:bg-blush/50 transition-colors cursor-pointer"
            >
              Read Your Letter
            </button>
          </div>
        </motion.div>

        {/* Right: Coquette Framed Hero Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, rotate: -1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[370px]">
            {/* Soft floating golden frame outline behind portrait */}
            <div
              className="absolute -inset-3 rounded-[34px] border border-champagne/45 rotate-2 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-1.5 rounded-[30px] bg-gradient-to-br from-blush/65 via-white/40 to-lavender/60 -rotate-1 pointer-events-none blur-[1px]"
              aria-hidden="true"
            />

            {/* Floating bow at the top of the frame */}
            <motion.div
              animate={{ y: [0, -5, 0], rotate: [-2, 1, -2] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-7 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
            >
              <RibbonBow className="w-20 h-14 drop-shadow-sm" />
            </motion.div>

            {/* Polaroid / archival portrait card */}
            <div className="relative bg-[#FFFDF9] p-3.5 sm:p-4 pb-10 sm:pb-12 rounded-[26px] shadow-[0_24px_60px_-18px_rgba(114,91,89,0.28)] border border-dusty-rose/25">
              <div className="aspect-[3/4] w-full rounded-[18px] overflow-hidden bg-baby-pink">
                <SmartPhoto
                  src={HERO_PHOTO.src}
                  alt={HERO_PHOTO.alt}
                  placeholderHint={HERO_PHOTO.placeholderHint}
                  placeholderLabel="Hero portrait of Kanishka"
                  imgClassName="object-cover object-top"
                  eager
                />
              </div>

              <div className="mt-4 text-center">
                <p className="font-hand text-2xl text-deep-rose leading-none">
                  {HERO_PHOTO.caption} ♡
                </p>
                <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-soft-brown/60">
                  {BIRTHDAY_CONFIG.birthdayDisplay}
                </p>
              </div>

              {/* Tiny floral sprigs & floating hearts on portrait corners */}
              <FloralSprig className="w-12 h-12 absolute -bottom-5 -left-5 -rotate-12 opacity-90 pointer-events-none" />
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [6, -4, 6] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -right-4 text-dusty-rose/85 pointer-events-none"
              >
                <TinyHeart className="w-6 h-6 drop-shadow-sm" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -5, 0], rotate: [-8, 5, -8] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute top-12 -left-5 text-blush pointer-events-none"
              >
                <TinyHeart className="w-5 h-5 drop-shadow-sm" />
              </motion.div>
              <SparkleStar className="w-5 h-5 text-champagne absolute -bottom-2 -right-2 animate-twinkle pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={scrollNext}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-10 mt-12 lg:mt-14 flex flex-col items-center gap-1.5 text-deep-rose/80 hover:text-deep-rose transition-colors cursor-pointer group"
      >
        <span className="font-serif italic text-base sm:text-lg">
          {BIRTHDAY_CONFIG.hero.scrollPrompt}
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </motion.button>
    </section>
  );
}

