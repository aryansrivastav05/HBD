import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/birthdayConfig';
import { FloralSprig, SectionHeader } from '../common/CoquetteDecor';
import { launchSoftConfetti } from '../../utils/confetti';
import { playCandleBlowChime } from '../../utils/soundEffects';

const CANDLE_POSITIONS = [
  { id: 1, color: '#F6DDE5', stripe: '#C78E9F', height: 48 },
  { id: 2, color: '#E9E2F4', stripe: '#A38EC4', height: 56 },
  { id: 3, color: '#FFF3DF', stripe: '#D8B78A', height: 62 },
  { id: 4, color: '#E9E2F4', stripe: '#A38EC4', height: 56 },
  { id: 5, color: '#F6DDE5', stripe: '#C78E9F', height: 48 },
];

export function BirthdayCakeSection({ isMuted }: { isMuted: boolean }) {
  const [lit, setLit] = useState(true);

  const blowCandles = () => {
    if (!lit) return;
    setLit(false);
    playCandleBlowChime(isMuted);
    launchSoftConfetti();
  };

  return (
    <section
      id="cake"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center">
        <SectionHeader
          eyebrow={BIRTHDAY_CONFIG.cake.eyebrow}
          heading={BIRTHDAY_CONFIG.cake.heading}
          description={BIRTHDAY_CONFIG.cake.instruction}
        />

        {/* Cake Stage */}
        <div className="relative flex flex-col items-center justify-center pt-10 pb-6">
          {/* Warm candle glow */}
          <motion.div
            animate={{ opacity: lit ? [0.55, 0.85, 0.55] : 0.12 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-4 w-72 h-48 rounded-full bg-champagne/40 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center select-none">
            {/* Candles Row */}
            <div className="flex items-end justify-center gap-4 sm:gap-5 -mb-1 z-20">
              {CANDLE_POSITIONS.map((candle, idx) => (
                <div key={candle.id} className="relative flex flex-col items-center">
                  {/* Flame or smoke */}
                  <div className="h-9 flex items-end justify-center mb-0.5">
                    <AnimatePresence mode="wait">
                      {lit ? (
                        <motion.div
                          key={`flame-${candle.id}`}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.2, y: -12, opacity: 0 }}
                          transition={{ duration: 0.35, delay: idx * 0.05 }}
                          className="relative animate-flicker"
                          style={{ animationDelay: `${idx * 0.15}s` }}
                        >
                          <div
                            className="w-4 h-7 rounded-full"
                            style={{
                              background:
                                'radial-gradient(ellipse at 50% 72%, #FFF9E6 0%, #FFD479 45%, #F29B7E 85%, transparent 100%)',
                              borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
                              filter: 'drop-shadow(0 0 8px rgba(255, 200, 110, 0.85))',
                            }}
                          />
                        </motion.div>
                      ) : (
                        <motion.div
                          key={`smoke-${candle.id}`}
                          initial={{ opacity: 0.7, y: 0, scale: 0.6 }}
                          animate={{ opacity: 0, y: -26, scale: 1.5 }}
                          transition={{ duration: 1.1, delay: idx * 0.06 }}
                          className="w-3 h-3 rounded-full bg-soft-brown/30 blur-[2px]"
                        />
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Wick */}
                  <div className="w-[2px] h-2 bg-soft-brown/70 rounded-full" />

                  {/* Wax stick */}
                  <div
                    className="w-3.5 rounded-t-md rounded-b-sm shadow-sm border border-white/70"
                    style={{
                      height: candle.height,
                      background: `repeating-linear-gradient(-45deg, ${candle.color}, ${candle.color} 6px, ${candle.stripe} 6px, ${candle.stripe} 9px)`,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Top Cake Tier */}
            <div className="relative w-[min(58vw,192px)] sm:w-56 h-16 sm:h-20 rounded-t-2xl bg-gradient-to-b from-[#FFFDF9] to-[#F9E9EE] border border-dusty-rose/30 shadow-inner z-10 overflow-hidden">
              {/* Scalloped frosting drips */}
              <div className="flex justify-around">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-7 h-5 sm:h-6 rounded-b-full bg-[#FFFDF9] shadow-sm -mt-1"
                  />
                ))}
              </div>
              <p className="mt-1 font-hand text-xl text-deep-rose/90">
                Kanishka ♡
              </p>
            </div>

            {/* Middle Cake Tier */}
            <div className="relative w-[min(74vw,256px)] sm:w-76 h-20 sm:h-22 rounded-t-xl bg-gradient-to-b from-[#F6DDE5] to-[#EFCAD6] border border-dusty-rose/35 shadow-md z-10 flex flex-col justify-between overflow-hidden">
              <div className="flex justify-around -mt-1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-7 h-5 rounded-b-full bg-[#FFFDF9] shadow-sm"
                  />
                ))}
              </div>
              {/* Delicate pearl piping */}
              <div className="flex justify-around px-3 pb-1.5">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-[#FFF8F0] border border-champagne/40"
                  />
                ))}
              </div>
            </div>

            {/* Bottom Cake Tier */}
            <div className="relative w-[min(86vw,304px)] sm:w-96 h-20 sm:h-24 rounded-t-xl rounded-b-lg bg-gradient-to-b from-[#FFF8F0] to-[#F3E6EC] border border-dusty-rose/30 shadow-lg flex flex-col justify-between overflow-hidden">
              <div className="flex justify-around -mt-1">
                {Array.from({ length: 11 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-7 h-5 rounded-b-full bg-[#F6DDE5] shadow-sm"
                  />
                ))}
              </div>
              {/* Satin gold band */}
              <div className="h-3 w-full bg-gradient-to-r from-champagne/55 via-[#F3DEC0] to-champagne/55" />
            </div>

            {/* Decorative florals on cake corners */}
            <FloralSprig className="w-12 h-12 absolute bottom-6 -left-3 sm:-left-6 -rotate-12 z-20 pointer-events-none" />
            <FloralSprig className="w-12 h-12 absolute bottom-6 -right-3 sm:-right-6 rotate-12 z-20 pointer-events-none" />

            {/* Cake Plate */}
            <div className="w-[min(92vw,336px)] sm:w-[420px] h-5 rounded-full bg-gradient-to-b from-white to-[#EFE1E5] border border-dusty-rose/25 shadow-[0_14px_26px_-8px_rgba(114,91,89,0.28)]" />
          </div>

          {/* Interaction Button & Celebration State */}
          <div className="mt-10 min-h-[110px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {lit ? (
                <motion.button
                  key="blow-btn"
                  type="button"
                  onClick={blowCandles}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm sm:text-base font-medium text-white shadow-[0_12px_28px_-8px_rgba(156,100,120,0.62)] cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #C78E9F 0%, #9C6478 100%)',
                  }}
                >
                  <Flame className="w-4 h-4 fill-white/80" />
                  <span>{BIRTHDAY_CONFIG.cake.buttonLabel}</span>
                </motion.button>
              ) : (
                <motion.div
                  key="wish-granted"
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="max-w-md mx-auto bg-white/85 rounded-2xl p-6 border border-champagne/45 shadow-lg"
                >
                  <div className="inline-flex items-center gap-1.5 text-champagne mb-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span className="font-display text-xl sm:text-2xl text-ink">
                      {BIRTHDAY_CONFIG.cake.wishGrantedTitle}
                    </span>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <p className="font-serif italic text-lg text-soft-brown leading-relaxed">
                    {BIRTHDAY_CONFIG.cake.wishGrantedMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLit(true)}
                    className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-medium text-deep-rose bg-blush/55 hover:bg-blush transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{BIRTHDAY_CONFIG.cake.relightLabel}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

