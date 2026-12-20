import confetti from 'canvas-confetti';

const COQUETTE_COLORS = ['#F6DDE5', '#C78E9F', '#D8B78A', '#E9E2F4', '#9C6478', '#FFF8F0'];

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function launchSoftConfetti() {
  if (prefersReducedMotion()) return;

  confetti({
    particleCount: 70,
    spread: 68,
    origin: { y: 0.62 },
    colors: COQUETTE_COLORS,
    ticks: 210,
    gravity: 0.85,
    scalar: 0.95,
  });
}

export function launchGiftBurst() {
  if (prefersReducedMotion()) return;

  const end = Date.now() + 900;
  const frame = () => {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 55,
      origin: { x: 0.15, y: 0.65 },
      colors: COQUETTE_COLORS,
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 55,
      origin: { x: 0.85, y: 0.65 },
      colors: COQUETTE_COLORS,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}

export function launchFinaleFireworks() {
  if (prefersReducedMotion()) return;

  const duration = 2600;
  const animationEnd = Date.now() + duration;

  const interval = window.setInterval(() => {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) {
      window.clearInterval(interval);
      return;
    }

    const particleCount = Math.round(28 * (timeLeft / duration));
    confetti({
      startVelocity: 26,
      spread: 360,
      ticks: 90,
      zIndex: 60,
      particleCount,
      colors: COQUETTE_COLORS,
      origin: {
        x: 0.2 + Math.random() * 0.6,
        y: Math.random() * 0.35 + 0.12,
      },
    });
  }, 420);
}

