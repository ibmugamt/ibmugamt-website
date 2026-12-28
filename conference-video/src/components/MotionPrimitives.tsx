import React from 'react';
import { Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_COLORS, BRAND_SEGMENTS, CHAPTER_INFO, publicAsset } from '../theme';

export const FONT_SANS = '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, sans-serif';
export const FONT_MONO = '"IBM Plex Mono", ui-monospace, monospace';

/**
 * Pure Carbon Light architectural 2x grid with smooth continuous drift.
 */
export const LightBlueprintCanvas: React.FC<{
  bg?: string;
  gridSize?: number;
  driftX?: number;
  driftY?: number;
}> = ({ bg = BRAND_COLORS.canvas, gridSize = 80, driftX = 0.28, driftY = 0.14 }) => {
  const frame = useCurrentFrame();
  const ox = (frame * driftX) % gridSize;
  const oy = (frame * driftY) % gridSize;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: bg,
        backgroundImage:
          'linear-gradient(to right, rgba(15, 98, 254, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 98, 254, 0.055) 1px, transparent 1px)',
        backgroundSize: `${gridSize}px ${gridSize}px`,
        backgroundPosition: `${ox}px ${oy}px`,
      }}
    />
  );
};

/**
 * Soft bright ambient radial wash (pure light colors, zero dark tones).
 */
export const LightAura: React.FC<{
  color?: string;
  x?: string;
  y?: string;
  size?: number;
}> = ({ color = 'rgba(15, 98, 254, 0.08)', x = '50%', y = '50%', size = 960 }) => {
  const frame = useCurrentFrame();
  const breath = 1 + 0.04 * Math.sin(frame * 0.035);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) scale(${breath})`,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, rgba(255,255,255,0) 70%)`,
        pointerEvents: 'none',
      }}
    />
  );
};

/**
 * Animated SVG stroke-dashoffset line drawing component.
 * Lets any SVG path physically draw itself across the screen!
 */
interface LineDrawPathProps {
  d: string;
  length: number;
  startFrame: number;
  durationFrames?: number;
  stroke?: string;
  strokeWidth?: number;
  strokeDasharray?: string;
  fill?: string;
  strokeLinecap?: 'round' | 'butt' | 'square';
  opacity?: number;
}

export const LineDrawPath: React.FC<LineDrawPathProps> = ({
  d,
  length,
  startFrame,
  durationFrames = 42,
  stroke = BRAND_COLORS.blue,
  strokeWidth = 2.5,
  fill = 'none',
  strokeLinecap = 'round',
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = Easing.bezier(0.22, 1, 0.36, 1)(t);
  const offset = length * (1 - eased);

  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeLinejoin="round"
      strokeDasharray={length}
      strokeDashoffset={offset}
      opacity={t <= 0.005 ? 0 : opacity}
    />
  );
};

/**
 * Animated SVG circle drawing itself radially.
 */
interface CircleDrawProps {
  cx: number;
  cy: number;
  r: number;
  startFrame: number;
  durationFrames?: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  opacity?: number;
}

export const CircleDraw: React.FC<CircleDrawProps> = ({
  cx,
  cy,
  r,
  startFrame,
  durationFrames = 36,
  stroke = BRAND_COLORS.blue,
  strokeWidth = 2,
  fill = 'none',
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const circ = 2 * Math.PI * r;
  const t = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = Easing.bezier(0.22, 1, 0.36, 1)(t);

  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={circ}
      strokeDashoffset={circ * (1 - eased)}
      transform={`rotate(-90 ${cx} ${cy})`}
      opacity={t <= 0.005 ? 0 : opacity}
    />
  );
};

/**
 * 4-color IBM UG brand accent bar across top or bottom.
 */
export const BrandAccentBar: React.FC<{
  position?: 'top' | 'bottom';
  height?: number;
  delay?: number;
}> = ({ position = 'top', height = 6, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({
    frame: frame - delay,
    fps,
    config: { damping: 24, stiffness: 120 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        [position]: 0,
        height,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        transform: `scaleX(${prog})`,
        transformOrigin: 'left center',
        zIndex: 40,
      }}
    >
      {BRAND_SEGMENTS.map((color) => (
        <div key={color} style={{ backgroundColor: color, width: '100%', height: '100%' }} />
      ))}
    </div>
  );
};

/**
 * Bright light-theme 4-column Swiss shutter transition (no dark curtains!).
 */
export const LightShutterEntry: React.FC<{ durationFrames?: number }> = ({
  durationFrames = 28,
}) => {
  const frame = useCurrentFrame();
  if (frame > durationFrames + 12) return null;

  const cols = [0, 1, 2, 3];
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        pointerEvents: 'none',
        zIndex: 60,
      }}
    >
      {cols.map((col) => {
        const localFrame = Math.max(0, frame - col * 2.5);
        const t = Math.min(1, localFrame / (durationFrames - 8));
        const eased = Easing.bezier(0.76, 0, 0.24, 1)(t);
        const y = interpolate(eased, [0, 1], [0, -106]);
        return (
          <div
            key={col}
            style={{
              backgroundColor: col % 2 === 0 ? '#ffffff' : '#f4f7fc',
              borderRight: col < 3 ? '1px solid #e0e6f2' : 'none',
              transform: `translateY(${y}%)`,
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 5,
                backgroundColor: BRAND_SEGMENTS[col],
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export const EyebrowTag: React.FC<{
  index: string;
  label: string;
  delay?: number;
}> = ({ index, label, delay = 10 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - delay,
    fps,
    config: { damping: 22, stiffness: 150 },
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: interpolate(p, [0, 0.4, 1], [0, 1, 1]) }}>
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: '0.14em',
          color: BRAND_COLORS.blue,
        }}
      >
        {index}
      </span>
      <div
        style={{
          width: 48,
          height: 2,
          backgroundColor: BRAND_COLORS.blue,
          transform: `scaleX(${p})`,
          transformOrigin: 'left center',
        }}
      />
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 17,
          fontWeight: 500,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: BRAND_COLORS.inkSecondary,
          transform: `translateX(${interpolate(p, [0, 1], [14, 0])}px)`,
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const ClipReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - delay,
    fps,
    config: { damping: 23, stiffness: 130, mass: 0.9 },
  });

  return (
    <div style={{ overflow: 'hidden', ...style }}>
      <div
        style={{
          transform: `translateY(${interpolate(p, [0, 1], [108, 0])}%)`,
          opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const StageFooterHud: React.FC<{ slideNumber: string; slideTitle: string }> = ({
  slideNumber,
  slideTitle,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 84,
        right: 84,
        bottom: 30,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTop: '1px solid rgba(22, 22, 22, 0.12)',
        paddingTop: 12,
        fontFamily: FONT_MONO,
        fontSize: 13.5,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: BRAND_COLORS.inkMuted,
        zIndex: 30,
      }}
    >
      <span>
        {CHAPTER_INFO.shortName} · {CHAPTER_INFO.handle}
      </span>
      <span>
        {slideNumber} / {slideTitle}
      </span>
      <span>{CHAPTER_INFO.coords}</span>
    </div>
  );
};

/**
 * Light-mode 4-quadrant geometric snap-in into official IBM UG emblem with SVG corner brackets drawing in.
 */
export const LightLogoEmblem: React.FC<{ size?: number; delay?: number }> = ({
  size = 180,
  delay = 16,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blocks = [
    { color: '#a56eff', dx: -95, dy: -95, r: '999px 0 0 999px' },
    { color: '#0f62fe', dx: 95, dy: -95, r: '4px' },
    { color: '#82cfff', dx: -95, dy: 95, r: '4px' },
    { color: '#d02670', dx: 95, dy: 95, r: '0px' },
  ];

  const logoSpring = spring({
    frame: frame - (delay + 28),
    fps,
    config: { damping: 18, stiffness: 115 },
  });

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* 4 animated quadrant blocks */}
      <div
        style={{
          position: 'absolute',
          inset: 10,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
          gap: 6,
        }}
      >
        {blocks.map((b, i) => {
          const p = spring({
            frame: frame - (delay + i * 5),
            fps,
            config: { damping: 17, stiffness: 135 },
          });
          const op = interpolate(frame - (delay + i * 5), [0, 12, 34, 48], [0, 0.95, 0.95, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={b.color}
              style={{
                backgroundColor: b.color,
                borderRadius: b.r,
                transform: `translate(${interpolate(p, [0, 1], [b.dx, 0])}px, ${interpolate(
                  p,
                  [0, 1],
                  [b.dy, 0]
                )}px)`,
                opacity: op,
              }}
            />
          );
        })}
      </div>

      {/* Crisp White Architectural Frame */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          backgroundColor: '#ffffff',
          border: '2px solid #d6deeb',
          padding: size * 0.12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${interpolate(logoSpring, [0, 1], [0.74, 1])})`,
          opacity: interpolate(logoSpring, [0, 0.35, 1], [0, 1, 1]),
          boxShadow: '0 22px 54px rgba(15, 98, 254, 0.12)',
        }}
      >
        <Img
          src={publicAsset('assets/ibm-ug-logo.png')}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* Animated SVG Corner Drawing Brackets */}
      <svg
        width={size + 36}
        height={size + 36}
        viewBox={`0 0 ${size + 36} ${size + 36}`}
        style={{ position: 'absolute', inset: -18, pointerEvents: 'none', zIndex: 4 }}
      >
        <LineDrawPath
          d="M 4 36 L 4 4 L 36 4"
          length={64}
          startFrame={delay + 34}
          durationFrames={22}
          stroke={BRAND_COLORS.purple}
          strokeWidth={3.5}
        />
        <LineDrawPath
          d={`M ${size + 32} 36 L ${size + 32} 4 L ${size} 4`}
          length={64}
          startFrame={delay + 38}
          durationFrames={22}
          stroke={BRAND_COLORS.blue}
          strokeWidth={3.5}
        />
        <LineDrawPath
          d={`M 4 ${size} L 4 ${size + 32} L 36 ${size + 32}`}
          length={64}
          startFrame={delay + 42}
          durationFrames={22}
          stroke={BRAND_COLORS.cyan}
          strokeWidth={3.5}
        />
        <LineDrawPath
          d={`M ${size} ${size + 32} L ${size + 32} ${size + 32} L ${size + 32} ${size}`}
          length={64}
          startFrame={delay + 46}
          durationFrames={22}
          stroke={BRAND_COLORS.magenta}
          strokeWidth={3.5}
        />
      </svg>
    </div>
  );
};
