import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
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
import { BRAND_COLORS } from '../theme';

const WHY_PILLARS = [
  {
    num: '01',
    accent: BRAND_COLORS.blue,
    title: 'Access Over Geography',
    body: 'World-class AI, cloud, and architecture conversations belong right here in Vidarbha — not locked behind metro commutes.',
  },
  {
    num: '02',
    accent: BRAND_COLORS.purple,
    title: 'Peer-to-Peer Momentum',
    body: 'Students, first-time builders, and senior engineers learn faster when they share the exact same room and questions.',
  },
  {
    num: '03',
    accent: BRAND_COLORS.magenta,
    title: 'Zero Barriers to Entry',
    body: 'Always free, always welcoming. Show up curious, ask anything, and leave with working patterns you can ship.',
  },
] as const;

export const Scene02WhyCommunity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hlProg = spring({ frame: frame - 74, fps, config: { damping: 24, stiffness: 115 } });
  const diagProg = spring({ frame: frame - 90, fps, config: { damping: 22, stiffness: 110 } });

  // Siloed dots (left) vs Connected network (right)
  const siloPts = [
    { x: 110, y: 80 },
    { x: 215, y: 48 },
    { x: 280, y: 122 },
    { x: 145, y: 146 },
    { x: 350, y: 74 },
  ];

  const netPts = [
    { x: 1180, y: 66, c: BRAND_COLORS.purple },
    { x: 1320, y: 42, c: BRAND_COLORS.blue },
    { x: 1460, y: 80, c: BRAND_COLORS.cyan },
    { x: 1245, y: 144, c: BRAND_COLORS.blue },
    { x: 1395, y: 146, c: BRAND_COLORS.magenta },
    { x: 1545, y: 126, c: BRAND_COLORS.purple },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#fafcff', overflow: 'hidden' }}>
      <LightBlueprintCanvas bg="#fafcff" gridSize={80} driftX={0.2} driftY={0.1} />
      <LightAura color="rgba(15, 98, 254, 0.06)" x="82%" y="32%" size={780} />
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
        {/* Top Thesis */}
        <div>
          <EyebrowTag index="01" label="Why This Community Exists" delay={20} />

          <div style={{ marginTop: 26 }}>
            <ClipReveal delay={32}>
              <h1
                style={{
                  margin: 0,
                  fontFamily: FONT_SANS,
                  fontSize: 66,
                  fontWeight: 300,
                  lineHeight: 1.12,
                  letterSpacing: '-0.028em',
                  color: BRAND_COLORS.ink,
                }}
              >
                Talent is everywhere in Vidarbha.
              </h1>
            </ClipReveal>

            <ClipReveal delay={46}>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: FONT_SANS,
                  fontSize: 66,
                  fontWeight: 300,
                  lineHeight: 1.15,
                  letterSpacing: '-0.028em',
                  color: BRAND_COLORS.ink,
                }}
              >
                Opportunity{' '}
                <span style={{ position: 'relative', display: 'inline-block', fontWeight: 600 }}>
                  <span
                    style={{
                      position: 'absolute',
                      left: -6,
                      right: -6,
                      bottom: 6,
                      height: 20,
                      backgroundColor: BRAND_COLORS.blueMid,
                      transform: `scaleX(${hlProg})`,
                      transformOrigin: 'left center',
                      zIndex: 0,
                    }}
                  />
                  <span style={{ position: 'relative', zIndex: 1, color: BRAND_COLORS.blueDark }}>
                    shouldn&apos;t depend on your pin code.
                  </span>
                </span>
              </div>
            </ClipReveal>
          </div>
        </div>

        {/* Center Visual: SVG Line-Draw Transformation (Silos -> Connected Community) */}
        <div
          style={{
            backgroundColor: '#ffffff',
            border: `1px solid ${BRAND_COLORS.border}`,
            padding: '24px 36px',
            boxShadow: '0 12px 36px rgba(15, 98, 254, 0.05)',
            opacity: interpolate(diagProg, [0, 0.4, 1], [0, 1, 1]),
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 4,
            }}
          >
            <span style={{ color: BRAND_COLORS.inkMuted }}>BEFORE // LEARNING IN ISOLATION</span>
            <span style={{ color: BRAND_COLORS.blue, fontWeight: 600 }}>
              IBM UG AMRAVATI BRIDGE
            </span>
            <span style={{ color: BRAND_COLORS.blueDark, fontWeight: 600 }}>
              NOW // ONE CONNECTED BUILDER NETWORK
            </span>
          </div>

          <svg width="100%" height={184} viewBox="0 0 1660 184">
            {/* Siloed dashed boxes / isolated nodes on left */}
            {siloPts.map((pt, i) => {
              const p = spring({
                frame: frame - (95 + i * 5),
                fps,
                config: { damping: 20, stiffness: 130 },
              });
              return (
                <g key={i} opacity={interpolate(p, [0, 1], [0, 1])}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={22}
                    fill="#f4f4f4"
                    stroke="#b8b8b8"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                  />
                  <circle cx={pt.x} cy={pt.y} r={6} fill="#8d8d8d" />
                </g>
              );
            })}

            {/* Center animated Bridge Line & Chevron drawing across */}
            <LineDrawPath
              d="M 430 92 L 1065 92"
              length={640}
              startFrame={118}
              durationFrames={44}
              stroke={BRAND_COLORS.blue}
              strokeWidth={3.5}
            />
            <LineDrawPath
              d="M 1044 74 L 1070 92 L 1044 110"
              length={68}
              startFrame={156}
              durationFrames={18}
              stroke={BRAND_COLORS.blue}
              strokeWidth={3.5}
            />

            {/* Animated pulse packet moving along bridge */}
            {frame > 165 && (
              <circle
                cx={430 + (((frame - 165) * 8) % 635)}
                cy={92}
                r={7}
                fill={BRAND_COLORS.purple}
              />
            )}

            {/* Center pill label on bridge */}
            <g opacity={interpolate(frame, [132, 152], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
              <rect
                x={625}
                y={64}
                width={255}
                height={56}
                rx={2}
                fill={BRAND_COLORS.blueSoft}
                stroke={BRAND_COLORS.blue}
                strokeWidth={1.5}
              />
              <text
                x={752}
                y={98}
                textAnchor="middle"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 600,
                  fill: BRAND_COLORS.blueDark,
                  letterSpacing: '0.08em',
                }}
              >
                TALKS · DEMOS · MENTORS
              </text>
            </g>

            {/* Right: Line-drawn connected community mesh */}
            {[
              ['M 1180 66 L 1320 42', 146, 168],
              ['M 1320 42 L 1460 80', 148, 174],
              ['M 1180 66 L 1245 144', 104, 176],
              ['M 1245 144 L 1395 146', 152, 182],
              ['M 1320 42 L 1245 144', 128, 184],
              ['M 1320 42 L 1395 146', 130, 188],
              ['M 1460 80 L 1395 146', 96, 192],
              ['M 1460 80 L 1545 126', 98, 196],
              ['M 1395 146 L 1545 126', 155, 200],
            ].map(([d, len, st], i) => (
              <LineDrawPath
                key={i}
                d={d as string}
                length={len as number}
                startFrame={st as number}
                durationFrames={26}
                stroke={i % 2 === 0 ? BRAND_COLORS.blue : BRAND_COLORS.purple}
                strokeWidth={2.5}
                opacity={0.65}
              />
            ))}

            {netPts.map((pt, i) => {
              const pulse = 1 + 0.14 * Math.sin(frame * 0.09 + i);
              return (
                <g key={i}>
                  <CircleDraw
                    cx={pt.x}
                    cy={pt.y}
                    r={22 * pulse}
                    startFrame={170 + i * 5}
                    durationFrames={22}
                    stroke={pt.c}
                    strokeWidth={1.8}
                    opacity={0.35}
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={9}
                    fill={pt.c}
                    opacity={interpolate(frame, [168 + i * 5, 182 + i * 5], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom 3 Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 28,
            marginBottom: 14,
          }}
        >
          {WHY_PILLARS.map((pillar, idx) => {
            const delay = 195 + idx * 18;
            const p = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 120 } });
            const lineScale = spring({ frame: frame - (delay + 12), fps, config: { damping: 24, stiffness: 115 } });
            return (
              <div
                key={pillar.num}
                style={{
                  backgroundColor: '#ffffff',
                  border: `1px solid ${BRAND_COLORS.border}`,
                  padding: '28px 32px 30px',
                  position: 'relative',
                  transform: `translateY(${interpolate(p, [0, 1], [36, 0])}px)`,
                  opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 5,
                    backgroundColor: pillar.accent,
                    transform: `scaleX(${lineScale})`,
                    transformOrigin: 'left center',
                  }}
                />
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    color: pillar.accent,
                  }}
                >
                  {pillar.num} / PRINCIPLE
                </div>
                <h2
                  style={{
                    margin: '10px 0 0',
                    fontFamily: FONT_SANS,
                    fontSize: 29,
                    fontWeight: 600,
                    color: BRAND_COLORS.ink,
                  }}
                >
                  {pillar.title}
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
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <StageFooterHud slideNumber="02" slideTitle="WHY THIS COMMUNITY" />
    </AbsoluteFill>
  );
};
