import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO_STATS, SITE_CONFIG } from '../data/portfolio';
import { InkCanvas } from './InkCanvas';
import { BrushRule, INK_EASE } from './InkReveal';

const WORDMARK_LETTERS = 'PORTFOLIO'.split('');

export function Hero() {
  return (
    <section
      id="top"
      className="paper-grain relative overflow-hidden bg-[#F8F6F2] pb-14 pt-5 sm:pb-20 sm:pt-7 lg:pb-22"
    >
      {/* Interactive "paints itself" canvas overlay */}
      <InkCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial top register bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: INK_EASE }}
          className="mb-3 flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#4E4A46] sm:mb-4"
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8B1E24]" />
            Software Engineering &amp; AI Canvas
          </span>
          <span>{SITE_CONFIG.location} · Issue 2026</span>
        </motion.div>

        {/* Giant staggered bold display wordmark */}
        <div className="relative mb-5 select-none sm:mb-7">
          <h1
            aria-label="Portfolio — Lakkitha Sri J A"
            className="hero-wordmark flex flex-wrap justify-between uppercase text-[#1A1A1A]"
          >
            {WORDMARK_LETTERS.map((letter, idx) => (
              <span key={`${letter}-${idx}`} className="inline-block overflow-hidden py-1">
                <motion.span
                  className="inline-block"
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08 + idx * 0.045,
                    ease: INK_EASE,
                  }}
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Signature crimson dry-brush accent stroke under wordmark */}
          <motion.div
            aria-hidden="true"
            className="mt-2 h-[3px] w-28 origin-left bg-[#8B1E24] sm:mt-3 sm:w-44"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.55, ease: INK_EASE }}
          />
        </div>

        <BrushRule colorClass="bg-[#1A1A1A]/15" delay={0.35} className="mb-8 sm:mb-10" />

        {/* Editorial 2-column split: Left identity & CTA / Right framed portrait slot & stats */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left side (also serves as the #about anchor) */}
          <div id="about" className="scroll-mt-24 lg:col-span-7 lg:pr-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45, ease: INK_EASE }}
            >
              <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
                01 / About
              </p>

              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold uppercase tracking-[-0.02em] text-[#1A1A1A] sm:text-5xl">
                {SITE_CONFIG.name}
              </h2>

              <p className="mt-3 flex flex-wrap items-center gap-2 font-[family-name:var(--font-heading)] text-base font-medium text-[#8B1E24] sm:text-xl">
                <span>{SITE_CONFIG.subtitle}</span>
              </p>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4E4A46] sm:text-[17px]">
                {SITE_CONFIG.summary}
              </p>

              {/* Action row */}
              <div className="mt-8 flex flex-wrap items-center gap-5 sm:mt-10">
                <a
                  href="#projects"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-[2px] bg-[#8B1E24] px-7 py-4 font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] transition-colors duration-300 hover:bg-[#6E161B]"
                >
                  <span>See Projects</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 border-b border-[#1A1A1A]/40 pb-1 font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24]"
                >
                  <span>github.com/{SITE_CONFIG.githubHandle}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Quiet discipline hint matching the editorial agency canvas */}
              <div className="mt-10 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#75706A]">
                <Sparkles className="h-3.5 w-3.5 text-[#8B1E24]" />
                <span>Move cursor across the paper to paint ink strokes</span>
              </div>
            </motion.div>
          </div>

          {/* Right side: Minimalist framed card placeholder + stat badges */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.56, ease: INK_EASE }}
            className="lg:col-span-5"
          >
            {/* Minimalist gallery-framed portrait/illustration placeholder */}
            <div className="group relative border border-[#1A1A1A]/22 bg-[#F8F6F2] p-3 transition-colors duration-300 hover:border-[#8B1E24]/70 sm:p-4">
              {/* Architectural corner registration marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 border-t-2 border-l-2 border-[#8B1E24]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -right-1.5 h-3 w-3 border-t-2 border-r-2 border-[#8B1E24]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b-2 border-l-2 border-[#8B1E24]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2 border-[#8B1E24]"
              />

              <div
                className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden border border-[#1A1A1A]/12 sm:aspect-[4/2.85] ${
                  SITE_CONFIG.portraitUrl ? 'bg-[#FBF9F4]' : 'editorial-draft-grid bg-[#EFECE5]'
                }`}
              >
                {SITE_CONFIG.portraitUrl ? (
                  <img
                    src={SITE_CONFIG.portraitUrl}
                    alt={`Portrait illustration of ${SITE_CONFIG.name}`}
                    className="h-full w-full scale-[1.03] object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                ) : (
                  <>
                    {/* Minimalist editorial ink linework illustration */}
                    <svg
                      viewBox="0 0 260 220"
                      className="h-44 w-44 text-[#1A1A1A] transition-transform duration-500 ease-out group-hover:scale-105 sm:h-52 sm:w-52"
                      fill="none"
                      aria-hidden="true"
                    >
                      {/* Outer studio circle */}
                      <motion.circle
                        cx="130"
                        cy="108"
                        r="78"
                        stroke="currentColor"
                        strokeOpacity="0.16"
                        strokeWidth="1.2"
                        strokeDasharray="4 6"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, delay: 0.7, ease: INK_EASE }}
                      />
                      {/* Abstract crimson ink stroke arc */}
                      <motion.path
                        d="M66 154 C 92 78, 174 52, 206 106"
                        stroke="#8B1E24"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.1, delay: 0.85, ease: INK_EASE }}
                      />
                      {/* Minimal portrait head & shoulders contour */}
                      <motion.circle
                        cx="130"
                        cy="86"
                        r="24"
                        stroke="#1A1A1A"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.9, delay: 0.75, ease: INK_EASE }}
                      />
                      <motion.path
                        d="M84 166 C 84 134, 105 120, 130 120 C 155 120, 176 134, 176 166"
                        stroke="#1A1A1A"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.95, delay: 0.92, ease: INK_EASE }}
                      />
                      {/* Subtle registration axes */}
                      <line
                        x1="130"
                        y1="20"
                        x2="130"
                        y2="194"
                        stroke="#1A1A1A"
                        strokeOpacity="0.08"
                        strokeWidth="1"
                      />
                      <line
                        x1="36"
                        y1="108"
                        x2="224"
                        y2="108"
                        stroke="#1A1A1A"
                        strokeOpacity="0.08"
                        strokeWidth="1"
                      />
                    </svg>

                    {/* Minimal frame label */}
                    <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between border-t border-[#1A1A1A]/12 pt-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#4E4A46]">
                      <span>Portrait / Illustration</span>
                      <span className="text-[#8B1E24]">Frame 01</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Clean stat badges */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {HERO_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.fullText}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.78 + idx * 0.08,
                    ease: INK_EASE,
                  }}
                  className="flex flex-col justify-between border border-[#1A1A1A]/16 bg-[#F8F6F2] px-3.5 py-3 transition-colors duration-250 hover:border-[#8B1E24]"
                >
                  <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight text-[#8B1E24]">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.08em] text-[#1A1A1A]">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
