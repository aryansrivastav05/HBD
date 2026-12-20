import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/birthdayConfig';
import { FloralSprig, RibbonBow, SparkleStar } from '../common/CoquetteDecor';
import { playPaperOpenChime } from '../../utils/soundEffects';

interface InvitationScreenProps {
  onEnter: () => void;
  onStartMusic: () => void;
  isMuted: boolean;
}

export function InvitationScreen({ onEnter, onStartMusic, isMuted }: InvitationScreenProps) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    playPaperOpenChime(isMuted);
    onStartMusic();
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-5 py-8 paper-texture"
      style={{
        background:
          'radial-gradient(circle at 20% 18%, rgba(246, 221, 229, 0.85), transparent 48%), radial-gradient(circle at 82% 80%, rgba(233, 226, 244, 0.72), transparent 46%), linear-gradient(160deg, #FFF8F0 0%, #F9E9EE 55%, #FFF8F0 100%)',
      }}
    >
      {/* Decorative soft corner glows */}
      <div
        className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blush/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-lavender/60 blur-3xl"
        aria-hidden="true"
      />

      {/* Corner botanicals */}
      <FloralSprig className="absolute top-6 left-5 sm:top-10 sm:left-12 w-12 h-12 sm:w-16 sm:h-16 opacity-75 -rotate-12" />
      <FloralSprig className="absolute bottom-8 right-5 sm:bottom-12 sm:right-14 w-12 h-12 sm:w-16 sm:h-16 opacity-75 rotate-[160deg]" />

      {/* Top subtle eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 border border-dusty-rose/25 text-deep-rose text-[11px] tracking-[0.22em] uppercase font-medium mb-6 shadow-sm"
      >
        <SparkleStar className="w-3 h-3 text-champagne" />
        <span>{BIRTHDAY_CONFIG.invitation.eyebrow}</span>
        <SparkleStar className="w-3 h-3 text-champagne" />
      </motion.div>

      {/* Center Interactive Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.32, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[360px] sm:max-w-[420px] flex flex-col items-center"
      >
        {/* Envelope container */}
        <div
          onClick={!opened ? handleOpen : undefined}
          role={!opened ? 'button' : undefined}
          tabIndex={!opened ? 0 : undefined}
          onKeyDown={(e) => {
            if (!opened && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              handleOpen();
            }
          }}
          aria-label={!opened ? 'Open birthday envelope' : 'Envelope opened'}
          className={`relative w-full aspect-[4/2.75] rounded-2xl shadow-[0_24px_60px_-18px_rgba(114,91,89,0.28)] select-none ${
            !opened ? 'cursor-pointer group' : ''
          }`}
          style={{
            background: 'linear-gradient(165deg, #FFFBF5 0%, #F9E9EE 100%)',
            border: '1px solid rgba(199, 142, 159, 0.45)',
          }}
        >
          {/* Floating satin bow perched at the corner */}
          <motion.div
            animate={opened ? { y: -12, opacity: 0 } : { y: [0, -3, 0] }}
            transition={
              opened
                ? { duration: 0.4 }
                : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute -top-6 -right-3 sm:-right-5 z-30 pointer-events-none"
          >
            <RibbonBow className="w-16 h-11 sm:w-20 sm:h-13 drop-shadow-sm" />
          </motion.div>

          {/* Back interior lining */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, #F6DDE5 0%, #EFE1E6 100%)',
            }}
          />

          {/* Sliding handwritten card inside the envelope */}
          <motion.div
            initial={false}
            animate={
              opened
                ? { y: '-42%', scale: 1.02, opacity: 1 }
                : { y: '8%', scale: 0.94, opacity: 0.92 }
            }
            transition={{ duration: 0.85, delay: opened ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-4 sm:inset-x-6 top-3 bottom-3 rounded-xl lined-paper border border-champagne/40 shadow-lg z-20 flex flex-col items-center justify-center text-center px-5 py-4"
          >
            <span className="font-hand text-2xl sm:text-3xl text-deep-rose leading-tight">
              {BIRTHDAY_CONFIG.invitation.line1}
            </span>
            <p className="mt-2 font-serif italic text-base sm:text-lg text-soft-brown leading-snug">
              {opened
                ? BIRTHDAY_CONFIG.invitation.revealNote
                : BIRTHDAY_CONFIG.invitation.line2}
            </p>
            {opened && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.75, duration: 0.45 }}
                className="mt-2.5 flex items-center gap-1.5 text-champagne"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-[10px] tracking-[0.22em] uppercase text-deep-rose/80 font-medium">
                  21 · 12 · 2026
                </span>
                <Sparkles className="w-3.5 h-3.5" />
              </motion.div>
            )}
          </motion.div>

          {/* Left & Right envelope folds (foreground) */}
          <svg
            viewBox="0 0 400 275"
            className="absolute inset-0 w-full h-full rounded-2xl z-20 pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="0,0 200,145 0,275" fill="#FBEFF3" fillOpacity="0.96" />
            <polygon points="400,0 200,145 400,275" fill="#F7E4EB" fillOpacity="0.96" />
            <polygon points="0,275 200,130 400,275" fill="#FFF7F0" stroke="#E5C3CF" strokeWidth="1" />
          </svg>

          {/* Top animated flap */}
          <motion.div
            initial={false}
            animate={opened ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            className="absolute top-0 left-0 right-0 h-[56%] pointer-events-none"
          >
            <svg
              viewBox="0 0 400 155"
              className="w-full h-full drop-shadow-sm"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon
                points="0,0 400,0 200,152"
                fill="#F6DDE5"
                stroke="#DFB6C4"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>

          {/* Pink Wax Seal */}
          <AnimatePresence>
            {!opened && (
              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpen();
                }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0, rotate: -15 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.35 }}
                aria-label="Break wax seal and open envelope"
                className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-30 w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full flex items-center justify-center cursor-pointer shadow-[0_8px_20px_rgba(156,100,120,0.42)]"
                style={{
                  background:
                    'radial-gradient(circle at 32% 28%, #E2B3C2 0%, #C78E9F 55%, #9C6478 100%)',
                  border: '2px solid rgba(255, 248, 240, 0.72)',
                }}
              >
                <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/40 flex items-center justify-center text-white">
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-white/90" />
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Invitation Copy & CTA beneath envelope */}
        <div className="mt-9 text-center px-2">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="closed-copy"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
                  {BIRTHDAY_CONFIG.invitation.line1}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-soft-brown/85 max-w-sm mx-auto leading-relaxed">
                  {BIRTHDAY_CONFIG.invitation.line2}
                </p>
                <p className="mt-1.5 font-serif italic text-lg text-deep-rose">
                  {BIRTHDAY_CONFIG.invitation.line3}
                </p>

                <motion.button
                  type="button"
                  onClick={handleOpen}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-7 inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm sm:text-base font-medium text-white shadow-[0_12px_28px_-8px_rgba(156,100,120,0.65)] cursor-pointer transition-all"
                  style={{
                    background:
                      'linear-gradient(135deg, #B97B8F 0%, #9C6478 100%)',
                  }}
                >
                  <span>{BIRTHDAY_CONFIG.invitation.buttonLabel}</span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-copy"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.55 }}
              >
                <p className="font-serif italic text-lg sm:text-xl text-soft-brown/90">
                  Your little birthday universe is ready.
                </p>
                <motion.button
                  type="button"
                  onClick={onEnter}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-5 inline-flex items-center gap-2 px-9 py-3.5 rounded-full text-sm sm:text-base font-medium text-white shadow-[0_14px_30px_-8px_rgba(156,100,120,0.68)] cursor-pointer"
                  style={{
                    background:
                      'linear-gradient(135deg, #C78E9F 0%, #9C6478 100%)',
                  }}
                >
                  <span>{BIRTHDAY_CONFIG.invitation.enterButtonLabel}</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.section>
  );
}

