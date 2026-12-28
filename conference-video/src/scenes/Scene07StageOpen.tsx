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
  LightShutterEntry,
  LineDrawPath,
} from '../components/MotionPrimitives';
import { BRAND_COLORS, CHAPTER_INFO } from '../theme';

export const Scene07StageOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subProg = spring({ frame: frame - 122, fps, config: { damping: 22, stiffness: 115 } });
  const pillProg = spring({ frame: frame - 150, fps, config: { damping: 22, stiffness: 115 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <LightBlueprintCanvas bg="#ffffff" gridSize={84} driftX={0.25} driftY={0.12} />
      <LightAura color="rgba(15, 98, 254, 0.11)" x="50%" y="48%" size={1150} />
      <LightAura color="rgba(208, 38, 112, 0.05)" x="68%" y="54%" size={720} />
      <BrandAccentBar position="top" height={6} delay={12} />
      <BrandAccentBar position="bottom" height={6} delay={18} />
      <LightShutterEntry durationFrames={28} />

      {/* Luminous SVG line-drawn architectural horizon rays */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <CircleDraw
          cx={960}
          cy={430}
          r={290}
          startFrame={24}
          durationFrames={58}
          stroke="rgba(15, 98, 254, 0.18)"
          strokeWidth={1.8}
        />
        <CircleDraw
          cx={960}
          cy={430}
          r={410}
          startFrame={34}
          durationFrames={64}
          stroke="rgba(138, 63, 252, 0.13)"
          strokeWidth={1.5}
        />

        <LineDrawPath
          d="M 100 500 L 480 500"
          length={380}
          startFrame={42}
          durationFrames={44}
          stroke="rgba(15, 98, 254, 0.24)"
          strokeWidth={1.8}
        />
        <LineDrawPath
          d="M 1820 500 L 1440 500"
          length={380}
          startFrame={42}
          durationFrames={44}
          stroke="rgba(208, 38, 112, 0.24)"
          strokeWidth={1.8}
        />
      </svg>

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 96px',
        }}
      >
        <LightLogoEmblem size={172} delay={24} />

        <div style={{ marginTop: 42 }}>
          <ClipReveal delay={76}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 76,
                fontWeight: 300,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: BRAND_COLORS.ink,
              }}
            >
              Built in Amravati.
            </div>
          </ClipReveal>

          <ClipReveal delay={96}>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONT_SANS,
                fontSize: 84,
                fontWeight: 600,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: BRAND_COLORS.blue,
              }}
            >
              Let&apos;s open the stage.
            </div>
          </ClipReveal>
        </div>

        <div
          style={{
            marginTop: 28,
            fontFamily: FONT_SANS,
            fontSize: 27,
            fontWeight: 400,
            color: BRAND_COLORS.inkSecondary,
            opacity: interpolate(subProg, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(subProg, [0, 1], [14, 0])}px)`,
          }}
        >
          {CHAPTER_INFO.name} · {CHAPTER_INFO.location}
        </div>

        <div
          style={{
            marginTop: 34,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 26,
            padding: '14px 32px',
            backgroundColor: BRAND_COLORS.blueSoft,
            border: `1.5px solid ${BRAND_COLORS.blue}`,
            fontFamily: FONT_MONO,
            fontSize: 17.5,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: BRAND_COLORS.blueDark,
            opacity: interpolate(pillProg, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(pillProg, [0, 1], [14, 0])}px)`,
          }}
        >
          <span>{CHAPTER_INFO.website}</span>
          <span style={{ color: BRAND_COLORS.blueMid }}>|</span>
          <span>{CHAPTER_INFO.luma}</span>
          <span style={{ color: BRAND_COLORS.blueMid }}>|</span>
          <span>{CHAPTER_INFO.handle}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

