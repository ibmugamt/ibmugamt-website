import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BrandAccentBar,
  CircleDraw,
  ClipReveal,
  FONT_MONO,
  FONT_SANS,
  LightAura,
  LightBlueprintCanvas,
  LightLogoEmblem,
  LineDrawPath,
  StageFooterHud,
} from '../components/MotionPrimitives';
import { BRAND_COLORS, CHAPTER_INFO } from '../theme';

export const Scene01Spark: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coordProg = spring({ frame: frame - 14, fps, config: { damping: 22, stiffness: 130 } });
  const ruleProg = spring({ frame: frame - 148, fps, config: { damping: 22, stiffness: 110 } });
  const subProg = spring({ frame: frame - 172, fps, config: { damping: 22, stiffness: 120 } });

  // Gentle camera breath
  const driftScale = interpolate(frame, [0, 450], [1, 1.03], { extrapolateRight: 'clamp' });

  // Animated radar ping on Amravati
  const ping1 = (frame % 90) / 90;
  const ping2 = ((frame + 45) % 90) / 90;

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.canvas, overflow: 'hidden' }}>
      <LightBlueprintCanvas bg="#ffffff" gridSize={80} driftX={0.25} driftY={0.12} />
      <LightAura color="rgba(15, 98, 254, 0.10)" x="50%" y="46%" size={1080} />
      <LightAura color="rgba(138, 63, 252, 0.06)" x="34%" y="40%" size={720} />
      <BrandAccentBar position="top" height={6} delay={4} />

      {/* Full-canvas SVG Architectural Vector Line-Draw Network */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Horizontal & vertical crosshair drafting lines drawing outward */}
        <LineDrawPath
          d="M 960 440 L 180 440"
          length={780}
          startFrame={8}
          durationFrames={48}
          stroke="rgba(15, 98, 254, 0.16)"
          strokeWidth={1.5}
        />
        <LineDrawPath
          d="M 960 440 L 1740 440"
          length={780}
          startFrame={8}
          durationFrames={48}
          stroke="rgba(15, 98, 254, 0.16)"
          strokeWidth={1.5}
        />
        <LineDrawPath
          d="M 960 440 L 960 80"
          length={360}
          startFrame={12}
          durationFrames={40}
          stroke="rgba(15, 98, 254, 0.14)"
          strokeWidth={1.5}
        />

        {/* Sweeping architectural curves linking Vidarbha & India nodes */}
        <LineDrawPath
          d="M 220 760 Q 560 460 960 440"
          length={840}
          startFrame={26}
          durationFrames={56}
          stroke="rgba(138, 63, 252, 0.28)"
          strokeWidth={2}
        />
        <LineDrawPath
          d="M 1700 740 Q 1340 480 960 440"
          length={820}
          startFrame={32}
          durationFrames={56}
          stroke="rgba(17, 146, 232, 0.30)"
          strokeWidth={2}
        />
        <LineDrawPath
          d="M 320 210 Q 640 310 960 440"
          length={720}
          startFrame={38}
          durationFrames={52}
          stroke="rgba(208, 38, 112, 0.22)"
          strokeWidth={1.8}
        />
        <LineDrawPath
          d="M 1620 200 Q 1300 310 960 440"
          length={720}
          startFrame={42}
          durationFrames={52}
          stroke="rgba(15, 98, 254, 0.24)"
          strokeWidth={1.8}
        />

        {/* Concentric line-drawn orbital blueprint rings around logo */}
        <CircleDraw
          cx={960}
          cy={410}
          r={240}
          startFrame={20}
          durationFrames={55}
          stroke="rgba(15, 98, 254, 0.18)"
          strokeWidth={1.5}
        />
        <CircleDraw
          cx={960}
          cy={410}
          r={340}
          startFrame={30}
          durationFrames={65}
          stroke="rgba(138, 63, 252, 0.14)"
          strokeWidth={1.2}
        />

        {/* Live radar pulse rings */}
        <circle
          cx={960}
          cy={410}
          r={130 + ping1 * 230}
          fill="none"
          stroke={BRAND_COLORS.blue}
          strokeWidth={1.5}
          opacity={(1 - ping1) * 0.22}
        />
        <circle
          cx={960}
          cy={410}
          r={130 + ping2 * 230}
          fill="none"
          stroke={BRAND_COLORS.purple}
          strokeWidth={1.5}
          opacity={(1 - ping2) * 0.18}
        />

        {/* Endpoint dots */}
        {[
          { x: 220, y: 760, c: BRAND_COLORS.purple },
          { x: 1700, y: 740, c: BRAND_COLORS.cyan },
          { x: 320, y: 210, c: BRAND_COLORS.magenta },
          { x: 1620, y: 200, c: BRAND_COLORS.blue },
        ].map((pt, i) => {
          const p = spring({ frame: frame - (76 + i * 6), fps, config: { damping: 18, stiffness: 140 } });
          return (
            <g key={i} opacity={interpolate(p, [0, 1], [0, 1])}>
              <circle cx={pt.x} cy={pt.y} r={12 * p} fill={pt.c} opacity={0.14} />
              <circle cx={pt.x} cy={pt.y} r={5 * p} fill={pt.c} />
            </g>
          );
        })}
      </svg>

      {/* Center Stage Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${driftScale})`,
          paddingBottom: 24,
        }}
      >
        {/* Coordinate Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 20px',
            backgroundColor: BRAND_COLORS.blueSoft,
            border: `1px solid ${BRAND_COLORS.blueMid}`,
            marginBottom: 42,
            opacity: interpolate(coordProg, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(coordProg, [0, 1], [14, 0])}px)`,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: BRAND_COLORS.blue,
            }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: '0.18em',
              color: BRAND_COLORS.blueDark,
              textTransform: 'uppercase',
            }}
          >
            {CHAPTER_INFO.coords} · {CHAPTER_INFO.location}
          </span>
        </div>

        <LightLogoEmblem size={184} delay={18} />

        {/* Eyebrow */}
        <div style={{ marginTop: 42 }}>
          <ClipReveal delay={84}>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 500,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: BRAND_COLORS.inkSecondary,
              }}
            >
              A New Engineering Chapter for Vidarbha
            </div>
          </ClipReveal>
        </div>

        {/* Kinetic Main Title */}
        <div style={{ marginTop: 14, textAlign: 'center' }}>
          <ClipReveal delay={102}>
            <h1
              style={{
                margin: 0,
                fontFamily: FONT_SANS,
                fontSize: 94,
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                color: BRAND_COLORS.ink,
              }}
            >
              IBM User Group{' '}
              <span style={{ fontWeight: 600, color: BRAND_COLORS.blue }}>Amravati</span>
            </h1>
          </ClipReveal>
        </div>

        {/* Animated Spectrum Rule */}
        <div
          style={{
            marginTop: 26,
            width: 360,
            height: 4,
            background: 'linear-gradient(90deg, #a56eff, #0f62fe, #1192e8, #d02670)',
            transform: `scaleX(${ruleProg})`,
            transformOrigin: 'center',
          }}
        />

        {/* Conference Focus Subtitle */}
        <div
          style={{
            marginTop: 24,
            fontFamily: FONT_SANS,
            fontSize: 25,
            fontWeight: 400,
            color: BRAND_COLORS.inkSecondary,
            opacity: interpolate(subProg, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(subProg, [0, 1], [14, 0])}px)`,
          }}
        >
          Where local builders gather to explore AI, Cloud, and modern software craft.
        </div>
      </div>

      <StageFooterHud slideNumber="01" slideTitle="THE SPARK" />
    </AbsoluteFill>
  );
};

