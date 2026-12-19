import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/portfolio';
import { INK_EASE } from './InkReveal';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 border-b border-[#1A1A1A]/12 bg-[#F8F6F2]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Minimal brand monogram + name */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-[#1A1A1A] transition-opacity hover:opacity-85"
          aria-label="Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#8B1E24] font-[family-name:var(--font-display)] text-base tracking-wide text-[#F8F6F2] transition-transform duration-300 group-hover:-rotate-3">
            {SITE_CONFIG.monogram}
          </span>
          <span className="font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-[0.16em] sm:text-[13px]">
            {SITE_CONFIG.shortName}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-[0.14em] text-[#1A1A1A]/80 transition-colors hover:text-[#8B1E24]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#8B1E24] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#1A1A1A]/18 text-[#1A1A1A] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Crimson ink scroll-progress line */}
      <motion.div
        aria-hidden="true"
        className="h-[2.5px] origin-left bg-[#8B1E24]"
        style={{ scaleX }}
      />

      {/* Mobile slide-down nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: INK_EASE }}
            className="overflow-hidden border-t border-[#1A1A1A]/10 bg-[#F8F6F2] md:hidden"
          >
            <div className="flex flex-col px-5 py-4">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#1A1A1A]/10 py-3.5 font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-[0.14em] text-[#1A1A1A] last:border-b-0 hover:text-[#8B1E24]"
                >
                  <span>{link.label}</span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#8B1E24]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
