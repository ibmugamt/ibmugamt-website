import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CHAPTER } from '../data/communityData';
import ibmUgLogo from '../assets/ibm-ug-logo.png';
import { CARBON_ENTRANCE } from './CarbonMotion';

interface HeroProps {
  ready: boolean;
}

const BRAND_SEGMENTS = ['#a56eff', '#0f62fe', '#82cfff', '#d02670'];

export function Hero({ ready }: HeroProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const springX = useSpring(mx, { stiffness: 160, damping: 24 });
  const springY = useSpring(my, { stiffness: 160, damping: 24 });

  // Subtle physical shift — crisp and understated, not flashy
  const logoX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const logoY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
  const ringX = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const ringY = useTransform(springY, [-0.5, 0.5], [10, -10]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="top"
      className="cds-grid-lines relative overflow-hidden border-b border-[var(--cds-border-subtle)] bg-[var(--cds-bg)] text-[var(--cds-text-primary)]"
    >
      {/* Crisp 4-color IBM UG brand rule */}
      <div aria-hidden="true" className="grid h-[3px] w-full grid-cols-4">
        {BRAND_SEGMENTS.map((color) => (
          <span key={color} style={{ backgroundColor: color }} className="block h-full w-full" />
        ))}
      </div>

      <div className="site-container hero-band grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left column — calm, direct, unmistakable */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, ease: CARBON_ENTRANCE }}
            className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--cds-link)]"
          >
            {CHAPTER.location} · {CHAPTER.region}
          </motion.p>

          <h1 className="hero-title mt-5 font-light text-[var(--cds-text-primary)]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '106%' }}
                animate={ready ? { y: 0 } : { y: '106%' }}
                transition={{ duration: 0.6, delay: 0.08, ease: CARBON_ENTRANCE }}
                className="block"
              >
                IBM User Group
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '106%' }}
                animate={ready ? { y: 0 } : { y: '106%' }}
                transition={{ duration: 0.6, delay: 0.16, ease: CARBON_ENTRANCE }}
                className="block font-semibold text-[var(--cds-link)]"
              >
                Amravati
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.26, ease: CARBON_ENTRANCE }}
            className="mt-6 max-w-[46ch] text-[19px] font-light leading-[1.55] text-[var(--cds-text-secondary)]"
          >
            A developer community in Amravati for talks, workshops, conferences, and hands-on building with AI, IBM Bob, and IBM Cloud.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.5, delay: 0.34, ease: CARBON_ENTRANCE }}
            className="hero-actions mt-10"
          >
            <a
              href={CHAPTER.links.ibmCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-12 items-center justify-between bg-[#0f62fe] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#0353e9]"
            >
              <span>Join Community</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#events"
              className="group flex h-12 items-center justify-between border border-[var(--cds-text-primary)] bg-white px-6 text-[14px] font-medium text-[var(--cds-text-primary)] transition-colors hover:bg-[#161616] hover:text-white"
            >
              <span>See Events</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>

        {/* Right column — interactive Swiss Bauhaus emblem poster built around the real IBM UG logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, delay: 0.18, ease: CARBON_ENTRANCE }}
          className="lg:col-span-5"
        >
          <div className="mx-auto w-full max-w-[380px]">
            <div
              ref={frameRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              className="relative aspect-square w-full border border-[#d6d6d6] bg-white p-8 sm:p-11"
            >
              {/* Faint architectural crosshair axes */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#f0f0f0]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#f0f0f0]"
              />

              {/* Subtle 4-color IBM UG corner L-brackets */}
              <motion.span
                aria-hidden="true"
                style={{ x: ringX, y: ringY }}
                className="pointer-events-none absolute -left-px -top-px h-7 w-7 border-l-[3px] border-t-[3px] border-[#a56eff]"
              />
              <motion.span
                aria-hidden="true"
                style={{ x: ringX, y: ringY }}
                className="pointer-events-none absolute -right-px -top-px h-7 w-7 border-r-[3px] border-t-[3px] border-[#0f62fe]"
              />
              <motion.span
                aria-hidden="true"
                style={{ x: ringX, y: ringY }}
                className="pointer-events-none absolute -bottom-px -left-px h-7 w-7 border-b-[3px] border-l-[3px] border-[#82cfff]"
              />
              <motion.span
                aria-hidden="true"
                style={{ x: ringX, y: ringY }}
                className="pointer-events-none absolute -bottom-px -right-px h-7 w-7 border-b-[3px] border-r-[3px] border-[#d02670]"
              />

              {/* Official IBM UG Logo — crisp centerpiece with subtle mouse parallax */}
              <motion.div
                style={{ x: logoX, y: logoY }}
                className="relative z-10 flex h-full w-full items-center justify-center will-change-transform"
              >
                <img
                  src={ibmUgLogo}
                  alt="IBM User Group Amravati emblem"
                  className="h-full w-full object-contain"
                />
              </motion.div>
            </div>

            {/* Quiet Amravati coordinate hairline below outer frame */}
            <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6f6f]">
              <span>@{CHAPTER.handle}</span>
              <span>20.93° N · 77.75° E</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
