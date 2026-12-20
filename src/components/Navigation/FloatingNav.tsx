import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'scrapbook', label: 'Scrapbook' },
  { id: 'compliments', label: 'Little Things' },
  { id: 'envelopes', label: 'Open When' },
  { id: 'gift', label: 'Gift' },
  { id: 'cake', label: 'Cake' },
  { id: 'letter', label: 'Letter' },
  { id: 'finale', label: 'Finale' },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function FloatingNav() {
  const { activeId, progress } = useScrollProgress(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Delicate reading progress line at the very top */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-40 bg-blush/35 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-dusty-rose via-champagne to-deep-rose transition-all duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Desktop centered pill nav */}
      <nav
        aria-label="Birthday story sections"
        className="hidden lg:flex fixed top-4 left-1/2 -translate-x-1/2 z-40 coquette-glass rounded-full px-2 py-1.5 items-center gap-0.5"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className={`relative px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                isActive ? 'text-white' : 'text-soft-brown/80 hover:text-deep-rose'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-deep-rose to-dusty-rose shadow-sm"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile compact floating menu trigger */}
      <div className="lg:hidden fixed top-3.5 right-3.5 z-40">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="coquette-glass w-10 h-10 rounded-full flex items-center justify-center text-deep-rose cursor-pointer active:scale-95 transition-transform"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile slide-down chapter sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden fixed top-16 right-3.5 z-40 w-52 coquette-glass rounded-2xl p-2 shadow-xl"
          >
            <p className="px-3 pt-1.5 pb-2 text-[10px] uppercase tracking-[0.2em] text-deep-rose/75 font-medium border-b border-dusty-rose/20">
              Chapters
            </p>
            <div className="flex flex-col mt-1 gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blush/85 text-deep-rose font-medium'
                        : 'text-soft-brown/85 hover:bg-blush/40'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

