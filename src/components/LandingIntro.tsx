import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion';
import ibmUgLogo from '../assets/ibm-ug-logo.png';

interface LandingIntroProps {
  onRevealStart: () => void;
}

const COLUMNS = [0, 1, 2, 3];
const SHUTTER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Echoes the 4 quadrants/colors of the official IBM UG geometric logo
const CORNER_BLOCKS = [
  { color: '#a56eff', initial: { x: -56, y: -56, scale: 0.4, opacity: 0 }, shape: 'rounded-tl-full rounded-bl-full' },
  { color: '#0f62fe', initial: { x: 56, y: -56, scale: 0.4, opacity: 0 }, shape: 'rotate-45' },
  { color: '#82cfff', initial: { x: -56, y: 56, scale: 0.4, opacity: 0 }, shape: 'skew-x-12' },
  { color: '#d02670', initial: { x: 56, y: 56, scale: 0.4, opacity: 0 }, shape: '' },
];

export function LandingIntro({ onRevealStart }: LandingIntroProps) {
  const [visible, setVisible] = useState(true);
  const finishedRef = useRef(false);
  const onRevealStartRef = useRef(onRevealStart);
  onRevealStartRef.current = onRevealStart;

  const progress = useMotionValue(0);
  const barScale = useTransform(progress, [0, 100], [0, 1]);

  const unlockScroll = () => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  };

  const dismiss = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    unlockScroll();
    onRevealStartRef.current();
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) {
      unlockScroll();
      return;
    }

    document.body.style.overflow = 'hidden';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Calm, comfortable reading pace (~4.2s total) so every step lands clearly
    const totalMs = prefersReduced ? 1600 : 4200;

    const controls = animate(progress, 100, {
      duration: totalMs / 1000 - 0.3,
      ease: [0.22, 1, 0.36, 1],
    });

    const timer = window.setTimeout(dismiss, totalMs);

    return () => {
      controls.stop();
      window.clearTimeout(timer);
      unlockScroll();
    };
  }, [visible, progress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="landing-intro"
          role="presentation"
          onClick={dismiss}
          className="landing-intro-overlay fixed inset-0 z-[60] cursor-pointer"
        >
          {/* 4-column staggered Swiss shutter backdrop */}
          <div className="pointer-events-none absolute inset-0 grid grid-cols-4">
            {COLUMNS.map((col) => (
              <motion.div
                key={col}
                initial={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{
                  duration: 0.9,
                  delay: col * 0.09,
                  ease: SHUTTER_EASE,
                }}
                className="cds-grid-lines h-full w-full border-r border-[#e8e8e8] bg-white last:border-r-0"
              />
            ))}
          </div>

          {/* Center foreground stage */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.42, ease: SHUTTER_EASE }}
            className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
          >
            {/* Geometric 4-quadrant snap-in assembling into the real IBM UG logo */}
            <div className="landing-intro-logo relative mb-9 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 p-2">
                {CORNER_BLOCKS.map((b, i) => (
                  <motion.span
                    key={i}
                    initial={b.initial}
                    animate={{
                      x: 0,
                      y: 0,
                      scale: [0.4, 1, 0.72],
                      opacity: [0, 0.95, 0],
                    }}
                    transition={{
                      duration: 1.35,
                      delay: 0.1 + i * 0.09,
                      times: [0, 0.6, 1],
                      ease: REVEAL_EASE,
                    }}
                    style={{ backgroundColor: b.color }}
                    className={`block h-full w-full ${b.shape}`}
                  />
                ))}
              </div>

              <motion.div
                initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.95, delay: 0.72, ease: REVEAL_EASE }}
                className="relative z-10 flex h-full w-full items-center justify-center border border-[#e0e0e0] bg-white p-2.5"
              >
                <img
                  src={ibmUgLogo}
                  alt="IBM User Group logo"
                  className="h-full w-full object-contain"
                />
              </motion.div>

              {/* Corner architectural registration ticks */}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.25, duration: 0.5 }}
                className="absolute -left-2 -top-2 h-3 w-3 border-l-2 border-t-2 border-[#0f62fe]"
              />
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.25, duration: 0.5 }}
                className="absolute -bottom-2 -right-2 h-3 w-3 border-b-2 border-r-2 border-[#d02670]"
              />
            </div>

            {/* Eyebrow */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '120%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 1.15, ease: REVEAL_EASE }}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#525252] sm:text-[12px]"
              >
                Welcome to
              </motion.p>
            </div>

            {/* Kinetic split headline */}
            <div className="mt-3 overflow-hidden pb-1">
              <motion.p
                initial={{ y: '108%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 1.45, ease: REVEAL_EASE }}
                className="intro-title text-[#161616]"
              >
                <span className="font-semibold">IBM UG</span>{' '}
                <motion.span
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.85, delay: 1.78, ease: REVEAL_EASE }}
                  className="inline-block font-light text-[#0f62fe]"
                >
                  Amravati
                </motion.span>
              </motion.p>
            </div>

            {/* Animated rule */}
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 2.0, ease: REVEAL_EASE }}
              className="mt-5 h-[2px] w-32 origin-center bg-gradient-to-r from-[#a56eff] via-[#0f62fe] to-[#d02670]"
            />

            {/* Location subtitle */}
            <div className="mt-5 overflow-hidden">
              <motion.p
                initial={{ y: '120%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 2.25, ease: REVEAL_EASE }}
                className="text-[14px] font-light tracking-[0.02em] text-[#525252] sm:text-[16px]"
              >
                Amravati, Maharashtra · AI, Cloud &amp; Developer Community
              </motion.p>
            </div>
          </motion.div>

          {/* Bottom skip control + full-width brand progress bar (no percentage counter) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-x-0 bottom-0 z-20"
          >
            <div className="site-container flex justify-end pb-5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  dismiss();
                }}
                className="cursor-pointer border border-[#c6c6c6] bg-white px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161616] transition-colors hover:border-[#0f62fe] hover:bg-[#0f62fe] hover:text-white"
              >
                Skip →
              </button>
            </div>

            <div className="h-[4px] w-full bg-[#e8e8e8]">
              <motion.div
                style={{ scaleX: barScale }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#a56eff] via-[#0f62fe] via-55% to-[#d02670]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
