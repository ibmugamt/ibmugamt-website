import { type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Official IBM Carbon Motion Curves:
// Productive (fast, crisp micro-interactions): cubic-bezier(0.2, 0, 0.38, 0.9)
// Expressive (authoritative architectural glide): cubic-bezier(0, 0, 0.3, 1)
export const CARBON_PRODUCTIVE: [number, number, number, number] = [0.2, 0, 0.38, 0.9];
export const CARBON_EXPRESSIVE: [number, number, number, number] = [0, 0, 0.3, 1];
export const CARBON_ENTRANCE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollRule() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 38,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="scroll-rule-bar fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#0f62fe]"
    />
  );
}

interface SectionRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function SectionReveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}: SectionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.48, delay, ease: CARBON_ENTRANCE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HairlineRuleProps {
  className?: string;
  delay?: number;
  color?: string;
}

export function HairlineRule({
  className = '',
  delay = 0,
  color = 'var(--cds-border-subtle)',
}: HairlineRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, delay, ease: CARBON_ENTRANCE }}
      style={{ backgroundColor: color }}
      className={`h-px w-full origin-left ${className}`}
    />
  );
}

interface EyebrowProps {
  index: string;
  label: string;
  inverse?: boolean;
}

export function Eyebrow({ index, label, inverse = false }: EyebrowProps) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`font-mono text-[12px] font-medium ${
          inverse ? 'text-[#78a9ff]' : 'text-[var(--cds-link)]'
        }`}
      >
        {index}
      </span>
      <span
        aria-hidden="true"
        className={`h-px w-6 ${inverse ? 'bg-[#525252]' : 'bg-[var(--cds-border-strong)]'}`}
      />
      <span
        className={`font-mono text-[12px] uppercase tracking-[0.1em] ${
          inverse ? 'text-[#c6c6c6]' : 'text-[var(--cds-text-secondary)]'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

