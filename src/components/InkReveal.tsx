import { useRef, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';

export const INK_EASE = [0.22, 1, 0.36, 1] as const;

interface InkRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'wipe';
  distance?: number;
}

/**
 * Scroll-reveal primitive evoking a dry-brush ink stroke uncovering editorial content.
 * Observes an unclipped outer wrapper with `amount: 'some'` so reveals reliably fire
 * across all viewport sizes and never stay stuck clipped at 0px width.
 */
export function InkReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 22,
}: InkRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });

  if (direction === 'wipe') {
    return (
      <div ref={ref} className={className}>
        <motion.div
          initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.25 }}
          animate={
            isInView
              ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
              : { clipPath: 'inset(0 100% 0 0)', opacity: 0.25 }
          }
          transition={{ duration: 0.78, delay, ease: INK_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  const initialOffset =
    direction === 'left'
      ? { x: -distance, y: 0 }
      : direction === 'right'
        ? { x: distance, y: 0 }
        : { x: 0, y: distance };

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full"
        initial={{ opacity: 0, ...initialOffset }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...initialOffset }}
        transition={{ duration: 0.65, delay, ease: INK_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface BrushRuleProps {
  className?: string;
  colorClass?: string;
  delay?: number;
  origin?: 'left' | 'right' | 'center';
}

/**
 * Crisp horizontal hairline rule that draws itself from left to right on scroll.
 */
export function BrushRule({
  className = '',
  colorClass = 'bg-[#1A1A1A]/18',
  delay = 0,
  origin = 'left',
}: BrushRuleProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });

  const originClass =
    origin === 'right'
      ? 'origin-right'
      : origin === 'center'
        ? 'origin-center'
        : 'origin-left';

  return (
    <div ref={ref} aria-hidden="true" className={`w-full ${className}`}>
      <motion.div
        className={`h-px w-full ${originClass} ${colorClass}`}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.85, delay, ease: INK_EASE }}
      />
    </div>
  );
}

interface BrushUnderlineProps {
  color?: string;
  className?: string;
  delay?: number;
}

/**
 * Hand-drawn editorial SVG brush stroke underline that paints itself across the canvas.
 */
export function BrushUnderline({
  color = '#8B1E24',
  className = '',
  delay = 0.25,
}: BrushUnderlineProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none w-full ${className}`}>
      <svg
        viewBox="0 0 320 22"
        fill="none"
        preserveAspectRatio="none"
        className="block h-[10px] w-full overflow-visible sm:h-[14px]"
      >
        <motion.path
          d="M2 14.5C58 6.5 142 3.5 218 8.5C260 11.2 292 12.8 318 10"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.85, delay, ease: INK_EASE }}
        />
        <motion.path
          d="M22 18C94 12.5 190 11 296 15.5"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.55"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.72, delay: delay + 0.16, ease: INK_EASE }}
        />
      </svg>
    </div>
  );
}
