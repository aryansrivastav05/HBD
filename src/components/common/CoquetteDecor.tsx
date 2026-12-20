import { useMemo } from 'react';
import { motion } from 'framer-motion';

/** Delicate coquette satin ribbon bow */
export function RibbonBow({
  className = 'w-14 h-9',
  color = '#C78E9F',
  accent = '#F6DDE5',
}: {
  className?: string;
  color?: string;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left tail */}
      <path
        d="M57 36C45 50 32 61 21 71C28 69 36 66 43 60C49 54 55 46 60 39"
        fill={color}
        fillOpacity="0.88"
      />
      {/* Right tail */}
      <path
        d="M63 36C75 50 88 61 99 71C92 69 84 66 77 60C71 54 65 46 60 39"
        fill={color}
        fillOpacity="0.88"
      />
      {/* Left loop */}
      <path
        d="M56 32C42 14 13 9 10 25C7 41 37 45 56 34Z"
        fill={accent}
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Right loop */}
      <path
        d="M64 32C78 14 107 9 110 25C113 41 83 45 64 34Z"
        fill={accent}
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Inner loop folds */}
      <path
        d="M52 32C42 23 26 21 23 27C22 32 39 36 52 33"
        stroke={color}
        strokeWidth="1.6"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M68 32C78 23 94 21 97 27C98 32 81 36 68 33"
        stroke={color}
        strokeWidth="1.6"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      {/* Center knot */}
      <rect
        x="52"
        y="25"
        width="16"
        height="15"
        rx="6"
        fill={color}
        stroke="#FFF8F0"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Tiny hand-drawn floral sprig */
export function FloralSprig({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 54C31 40 31 28 32 16"
        stroke="#9C6478"
        strokeOpacity="0.45"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M32 38C22 36 16 29 14 24C21 24 28 29 32 35"
        fill="#E9E2F4"
        fillOpacity="0.85"
        stroke="#C78E9F"
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />
      <path
        d="M32 34C42 32 48 25 50 20C43 20 36 25 32 31"
        fill="#F6DDE5"
        fillOpacity="0.9"
        stroke="#C78E9F"
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />
      {/* Five petals */}
      <circle cx="32" cy="12" r="5" fill="#F9E9EE" stroke="#C78E9F" strokeWidth="1.2" />
      <circle cx="25" cy="17" r="5" fill="#F6DDE5" stroke="#C78E9F" strokeWidth="1.2" />
      <circle cx="39" cy="17" r="5" fill="#F6DDE5" stroke="#C78E9F" strokeWidth="1.2" />
      <circle cx="27" cy="24" r="4.8" fill="#F9E9EE" stroke="#C78E9F" strokeWidth="1.2" />
      <circle cx="37" cy="24" r="4.8" fill="#F9E9EE" stroke="#C78E9F" strokeWidth="1.2" />
      <circle cx="32" cy="18" r="3.4" fill="#D8B78A" />
    </svg>
  );
}

/** Tiny golden sparkle star */
export function SparkleStar({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5C12.7 7.1 16.9 11.3 22.5 12C16.9 12.7 12.7 16.9 12 22.5C11.3 16.9 7.1 12.7 1.5 12C7.1 11.3 11.3 7.1 12 1.5Z" />
    </svg>
  );
}

/** Delicate floating heart SVG */
export function TinyHeart({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

/** Floating ambient rose petals, delicate hearts & twinkling stars */
export function FloatingPetals({ density = 14 }: { density?: number }) {
  const petals = useMemo(() => {
    return Array.from({ length: density }, (_, i) => ({
      id: i,
      left: `${(i * 100) / density + (i % 3) * 2.4}%`,
      size: 10 + (i % 4) * 4,
      duration: 13 + (i % 5) * 3.5,
      delay: -(i * 1.9),
      color: i % 3 === 0 ? '#F6DDE5' : i % 3 === 1 ? '#E9E2F4' : '#F2C9D6',
      rotate: (i * 37) % 360,
    }));
  }, [density]);

  const hearts = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${4 + ((i * 7.2) % 92)}%`,
      size: 12 + (i % 4) * 5,
      duration: 14 + (i % 5) * 3,
      delay: -(i * 2.3),
      color:
        i % 4 === 0
          ? 'rgba(199, 142, 159, 0.42)'
          : i % 4 === 1
            ? 'rgba(246, 200, 216, 0.55)'
            : i % 4 === 2
              ? 'rgba(216, 183, 138, 0.36)'
              : 'rgba(196, 175, 224, 0.42)',
    }));
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${6 + ((i * 8.3) % 88)}%`,
      top: `${8 + ((i * 13.7) % 82)}%`,
      size: 7 + (i % 3) * 3,
      delay: i * 0.4,
    }));
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="animate-petal absolute top-0 block"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 0.72,
            background: `radial-gradient(circle at 30% 30%, #FFF8F0, ${petal.color})`,
            borderRadius: '80% 20% 80% 20%',
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            transform: `rotate(${petal.rotate}deg)`,
            opacity: 0.65,
            boxShadow: '0 2px 6px rgba(156, 100, 120, 0.08)',
          }}
        />
      ))}

      {hearts.map((heart) => (
        <span
          key={`h-${heart.id}`}
          className="animate-float-heart absolute bottom-0 block"
          style={{
            left: heart.left,
            width: heart.size,
            height: heart.size,
            color: heart.color,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            filter: 'drop-shadow(0 2px 8px rgba(199, 142, 159, 0.2))',
          }}
        >
          <TinyHeart className="w-full h-full" />
        </span>
      ))}

      {stars.map((star) => (
        <span
          key={`s-${star.id}`}
          className="animate-twinkle absolute text-champagne/65"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        >
          <SparkleStar className="w-full h-full" />
        </span>
      ))}
    </div>
  );
}

/** Consistent, editorial section header */
export function SectionHeader({
  eyebrow,
  heading,
  description,
}: {
  eyebrow: string;
  heading: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="text-center max-w-2xl mx-auto mb-12 md:mb-16 px-4"
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blush/55 border border-dusty-rose/30 text-deep-rose text-xs tracking-[0.2em] uppercase font-medium mb-4">
        <SparkleStar className="w-3 h-3 text-champagne" />
        <span>{eyebrow}</span>
        <SparkleStar className="w-3 h-3 text-champagne" />
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink tracking-tight leading-tight">
        {heading}
      </h2>
      {description && (
        <p className="mt-4 font-serif italic text-lg sm:text-xl text-soft-brown/85 leading-relaxed">
          {description}
        </p>
      )}
      <div className="mt-6 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-champagne/70" />
        <RibbonBow className="w-10 h-6" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-champagne/70" />
      </div>
    </motion.div>
  );
}

