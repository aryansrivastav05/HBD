import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flower2, Gift, Heart, Sparkles, Sun, X } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/birthdayConfig';
import { OPEN_WHEN_ENVELOPES, OpenWhenEnvelope } from '../../data/letters';
import { SectionHeader } from '../common/CoquetteDecor';
import { playPaperOpenChime } from '../../utils/soundEffects';

function EnvelopeIcon({
  doodle,
  color,
}: {
  doodle: OpenWhenEnvelope['doodle'];
  color: string;
}) {
  const props = { className: 'w-4 h-4', style: { color } };
  switch (doodle) {
    case 'heart':
      return <Heart {...props} fill={color} fillOpacity={0.25} />;
    case 'flower':
      return <Flower2 {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'gift':
      return <Gift {...props} />;
    case 'sparkle':
      return <Sparkles {...props} />;
  }
}

export function InteractiveLetters({ isMuted }: { isMuted: boolean }) {
  const [openEnvelope, setOpenEnvelope] = useState<OpenWhenEnvelope | null>(null);

  const handleOpen = (env: OpenWhenEnvelope) => {
    setOpenEnvelope(env);
    playPaperOpenChime(isMuted);
  };

  useEffect(() => {
    if (!openEnvelope) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenEnvelope(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openEnvelope]);

  return (
    <section id="envelopes" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow={BIRTHDAY_CONFIG.envelopes.eyebrow}
          heading={BIRTHDAY_CONFIG.envelopes.heading}
          description={BIRTHDAY_CONFIG.envelopes.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {OPEN_WHEN_ENVELOPES.map((env, index) => (
            <motion.button
              key={env.id}
              type="button"
              onClick={() => handleOpen(env)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative text-left cursor-pointer flex flex-col items-center ${
                index === 4 ? 'sm:col-span-2 lg:col-span-1 sm:max-w-sm sm:mx-auto sm:w-full lg:max-w-none' : ''
              }`}
            >
              {/* Pastel wax-sealed envelope visual */}
              <div
                className="relative w-full aspect-[4/2.75] rounded-2xl border shadow-[0_16px_34px_-14px_rgba(114,91,89,0.22)] group-hover:shadow-[0_22px_42px_-12px_rgba(156,100,120,0.3)] transition-all overflow-hidden"
                style={{
                  backgroundColor: env.palette.envelopeBg,
                  borderColor: env.palette.envelopeBorder,
                }}
              >
                {/* Flap lines */}
                <svg
                  viewBox="0 0 400 275"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 400,0 200,150"
                    fill={env.palette.envelopeFlap}
                    stroke={env.palette.envelopeBorder}
                    strokeWidth="1.2"
                  />
                  <polyline
                    points="0,275 160,125"
                    stroke={env.palette.envelopeBorder}
                    strokeOpacity="0.6"
                    strokeWidth="1"
                    fill="none"
                  />
                  <polyline
                    points="400,275 240,125"
                    stroke={env.palette.envelopeBorder}
                    strokeOpacity="0.6"
                    strokeWidth="1"
                    fill="none"
                  />
                </svg>

                {/* Wax seal */}
                <span
                  className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-13 h-13 rounded-full flex items-center justify-center shadow-md border-2 border-white/65 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: env.palette.sealColor }}
                >
                  <span className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center text-white">
                    <EnvelopeIcon doodle={env.doodle} color="#FFFFFF" />
                  </span>
                </span>

                <span
                  className="absolute bottom-3 left-0 right-0 text-center text-[10px] tracking-[0.22em] uppercase font-medium opacity-80"
                  style={{ color: env.palette.accentText }}
                >
                  Tap to open
                </span>
              </div>

              {/* Envelope label beneath */}
              <div className="mt-3.5 text-center px-2">
                <h3 className="font-display text-lg text-ink leading-snug group-hover:text-deep-rose transition-colors">
                  {env.title}
                </h3>
                <p className="mt-0.5 font-serif italic text-base text-soft-brown/75">
                  {env.shortPrompt}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Unfolding letter modal */}
      <AnimatePresence>
        {openEnvelope && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpenEnvelope(null)}
            className="fixed inset-0 z-50 bg-[#3B2A29]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={openEnvelope.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.92, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 24, scale: 0.94 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl p-7 sm:p-9 shadow-2xl border max-h-[88vh] overflow-y-auto lined-paper"
              style={{
                backgroundColor: openEnvelope.palette.paperBg,
                borderColor: openEnvelope.palette.envelopeBorder,
              }}
            >
              <button
                type="button"
                onClick={() => setOpenEnvelope(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/85 border border-dusty-rose/25 flex items-center justify-center text-deep-rose hover:bg-blush/50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: openEnvelope.palette.envelopeBg }}
                >
                  <EnvelopeIcon
                    doodle={openEnvelope.doodle}
                    color={openEnvelope.palette.accentText}
                  />
                </span>
                <span
                  className="text-[11px] uppercase tracking-[0.2em] font-medium"
                  style={{ color: openEnvelope.palette.accentText }}
                >
                  {openEnvelope.title}
                </span>
              </div>

              <h3
                className="font-hand text-3xl sm:text-4xl mb-5"
                style={{ color: openEnvelope.palette.accentText }}
              >
                {openEnvelope.greeting}
              </h3>

              <div className="space-y-4 font-serif text-lg sm:text-[19px] text-ink/90 leading-relaxed whitespace-pre-line">
                {openEnvelope.message.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <p
                className="mt-7 font-hand text-2xl sm:text-[26px] text-right"
                style={{ color: openEnvelope.palette.accentText }}
              >
                {openEnvelope.closing}
              </p>

              <div className="mt-6 pt-4 border-t border-dashed border-dusty-rose/25 flex justify-center">
                <button
                  type="button"
                  onClick={() => setOpenEnvelope(null)}
                  className="px-6 py-2 rounded-full text-xs font-medium tracking-wider uppercase text-deep-rose bg-blush/55 hover:bg-blush transition-colors cursor-pointer"
                >
                  Fold &amp; Close Letter
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

