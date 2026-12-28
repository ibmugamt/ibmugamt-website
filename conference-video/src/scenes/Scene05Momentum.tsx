import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BrandAccentBar,
  CircleDraw,
  ClipReveal,
  EyebrowTag,
  FONT_MONO,
  FONT_SANS,
  LightAura,
  LightBlueprintCanvas,
  LightShutterEntry,
  LineDrawPath,
  StageFooterHud,
} from '../components/MotionPrimitives';
import { BRAND_COLORS, publicAsset } from '../theme';

export const Scene05Momentum: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: frame - 56, fps, config: { damping: 20, stiffness: 118 } });
  const card2 = spring({ frame: frame - 118, fps, config: { damping: 20, stiffness: 118 } });

  const zoom1 = interpolate(frame, [50, 510], [1, 1.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const zoom2 = interpolate(frame, [110, 510], [1, 1.09], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.canvas, overflow: 'hidden' }}>
      <LightBlueprintCanvas bg="#ffffff" gridSize={80} driftX={0.22} driftY={0.12} />
      <LightAura color="rgba(15, 98, 254, 0.08)" x="72%" y="55%" size={860} />
      <BrandAccentBar position="top" height={6} delay={12} />
      <LightShutterEntry durationFrames={28} />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          padding: '74px 96px 84px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <EyebrowTag index="04" label="Our Momentum" delay={18} />
          <ClipReveal delay={30} style={{ marginTop: 22 }}>
            <h1
              style={{
                margin: 0,
                fontFamily: FONT_SANS,
                fontSize: 60,
                fontWeight: 300,
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                color: BRAND_COLORS.ink,
              }}
            >
              From our first afternoon meetup to{' '}
              <span style={{ fontWeight: 600, color: BRAND_COLORS.blue }}>
                a full-day regional conference.
              </span>
            </h1>
          </ClipReveal>
        </div>

        {/* Light Editorial Gallery + SVG Trajectory Arc */}
        <div
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: '1fr 120px 1.12fr',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          {/* Milestone 1 */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: `1px solid ${BRAND_COLORS.border}`,
              padding: 18,
              boxShadow: '0 16px 40px rgba(22, 22, 22, 0.06)',
              transform: `translateY(${interpolate(card1, [0, 1], [44, 0])}px)`,
              opacity: interpolate(card1, [0, 0.3, 1], [0, 1, 1]),
            }}
          >
            <div style={{ height: 320, overflow: 'hidden', position: 'relative' }}>
              <Img
                src={publicAsset('assets/ibm-tech-connect.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 30%',
                  transform: `scale(${zoom1})`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  backgroundColor: '#ffffff',
                  border: `1px solid ${BRAND_COLORS.border}`,
                  padding: '6px 14px',
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_COLORS.ink,
                  letterSpacing: '0.1em',
                }}
              >
                NOV 28, 2026 · CHAPTER LAUNCH
              </div>
            </div>

            <div style={{ padding: '22px 10px 10px' }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_COLORS.purple,
                  letterSpacing: '0.12em',
                }}
              >
                MILESTONE 01 · IN-PERSON MEETUP
              </div>
              <h2
                style={{
                  margin: '8px 0 0',
                  fontFamily: FONT_SANS,
                  fontSize: 32,
                  fontWeight: 600,
                  color: BRAND_COLORS.ink,
                }}
              >
                IBM Tech Connect
              </h2>
              <p
                style={{
                  margin: '10px 0 0',
                  fontFamily: FONT_SANS,
                  fontSize: 18,
                  lineHeight: 1.48,
                  color: BRAND_COLORS.inkSecondary,
                }}
              >
                Our opening room in Amravati — live IBM Bob workflows, honest debate on
                AI-generated code, and local builders meeting face-to-face.
              </p>
            </div>
          </div>

          {/* Center SVG Animated Trajectory Connector */}
          <svg width={120} height={180} viewBox="0 0 120 180">
            <LineDrawPath
              d="M 8 115 C 44 115, 76 65, 110 65"
              length={140}
              startFrame={92}
              durationFrames={34}
              stroke={BRAND_COLORS.blue}
              strokeWidth={3.5}
            />
            <LineDrawPath
              d="M 96 52 L 112 65 L 96 78"
              length={44}
              startFrame={120}
              durationFrames={16}
              stroke={BRAND_COLORS.blue}
              strokeWidth={3.5}
            />
            <CircleDraw
              cx={60}
              cy={90}
              r={18}
              startFrame={106}
              durationFrames={24}
              stroke={BRAND_COLORS.purple}
              strokeWidth={2}
              fill="#ffffff"
            />
            <text
              x={60}
              y={95}
              textAnchor="middle"
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                fontWeight: 700,
                fill: BRAND_COLORS.blue,
              }}
            >
              NEXT
            </text>
          </svg>

          {/* Milestone 2 */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: `2px solid ${BRAND_COLORS.blue}`,
              padding: 18,
              boxShadow: '0 22px 54px rgba(15, 98, 254, 0.14)',
              transform: `translateY(${interpolate(card2, [0, 1], [44, 0])}px)`,
              opacity: interpolate(card2, [0, 0.3, 1], [0, 1, 1]),
            }}
          >
            <div style={{ height: 320, overflow: 'hidden', position: 'relative' }}>
              <Img
                src={publicAsset('assets/dev-conf-2027.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${zoom2})`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  display: 'flex',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    backgroundColor: BRAND_COLORS.blue,
                    color: '#ffffff',
                    padding: '6px 14px',
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                  }}
                >
                  JAN 3, 2027 · FULL-DAY CONFERENCE
                </span>
                <span
                  style={{
                    backgroundColor: '#ffffff',
                    color: BRAND_COLORS.blueDark,
                    padding: '6px 12px',
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                  }}
                >
                  FREE ENTRY
                </span>
              </div>
            </div>

            <div style={{ padding: '22px 10px 10px' }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_COLORS.blue,
                  letterSpacing: '0.12em',
                }}
              >
                MILESTONE 02 · FULL-DAY FLAGSHIP
              </div>
              <h2
                style={{
                  margin: '8px 0 0',
                  fontFamily: FONT_SANS,
                  fontSize: 34,
                  fontWeight: 600,
                  color: BRAND_COLORS.ink,
                }}
              >
                Dev Conf Amravati 2027
              </h2>
              <p
                style={{
                  margin: '10px 0 0',
                  fontFamily: FONT_SANS,
                  fontSize: 18.5,
                  lineHeight: 1.48,
                  color: BRAND_COLORS.inkSecondary,
                }}
              >
                Full-day tracks spanning Agentic AI, IBM Bob, Cloud &amp; Hybrid architectures,
                and hands-on sessions built for developers across Vidarbha.
              </p>
            </div>
          </div>
        </div>
      </div>

      <StageFooterHud slideNumber="05" slideTitle="OUR MOMENTUM" />
    </AbsoluteFill>
  );
};

