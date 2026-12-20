import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Feather,
  Flower2,
  Heart,
  Smile,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import {
  BIRTHDAY_CONFIG,
  COMPLIMENT_CARDS,
  ComplimentCard,
} from '../../data/birthdayConfig';
import { SectionHeader } from '../common/CoquetteDecor';
import { playSoftPop } from '../../utils/soundEffects';

function CardIcon({
  icon,
  color,
}: {
  icon: ComplimentCard['icon'];
  color: string;
}) {
  const props = { className: 'w-6 h-6', style: { color }, strokeWidth: 1.7 };
  switch (icon) {
    case 'smile':
      return <Smile {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'feather':
      return <Feather {...props} />;
    case 'star':
      return <Star {...props} />;
    case 'flower':
      return <Flower2 {...props} />;
  }
}

export function ComplimentCards({ isMuted }: { isMuted: boolean }) {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    playSoftPop(isMuted);
  };

  return (
    <section
      id="compliments"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow={BIRTHDAY_CONFIG.compliments.eyebrow}
          heading={BIRTHDAY_CONFIG.compliments.heading}
          description={BIRTHDAY_CONFIG.compliments.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {COMPLIMENT_CARDS.map((card, index) => {
            const isRevealed = !!revealedIds[card.id];
            const isWideLast = index === COMPLIMENT_CARDS.length - 1;

            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => toggleCard(card.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                aria-expanded={isRevealed}
                className={`relative rounded-2xl p-6 text-left border shadow-[0_12px_30px_-14px_rgba(114,91,89,0.2)] transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[205px] ${
                  isWideLast ? 'sm:col-span-2 lg:col-span-3 lg:max-w-xl lg:mx-auto lg:w-full' : ''
                }`}
                style={{
                  backgroundColor: card.pastelBg,
                  borderColor: card.borderColor,
                }}
              >
                {/* Top row: icon + note number */}
                <div className="flex items-center justify-between gap-3">
                  <span className="w-11 h-11 rounded-full bg-white/80 border border-white flex items-center justify-center shadow-sm">
                    <CardIcon icon={card.icon} color={card.accentColor} />
                  </span>
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase font-medium opacity-75"
                    style={{ color: card.accentColor }}
                  >
                    {isRevealed ? 'Tap to close' : card.subtitle}
                  </span>
                </div>

                {/* Middle: title or revealed handwritten compliment */}
                <div className="mt-5">
                  <h3 className="font-display text-xl text-ink leading-snug">
                    {card.title}
                  </h3>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isRevealed ? 'auto' : 0,
                      opacity: isRevealed ? 1 : 0,
                      marginTop: isRevealed ? 12 : 0,
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p
                      className="font-hand text-[22px] leading-snug pt-3 border-t border-dashed"
                      style={{
                        color: card.accentColor,
                        borderColor: card.borderColor,
                      }}
                    >
                      {card.handwrittenNote}
                    </p>
                  </motion.div>
                </div>

                {!isRevealed && (
                  <span
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium opacity-80"
                    style={{ color: card.accentColor }}
                  >
                    Tap to reveal note ♡
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

