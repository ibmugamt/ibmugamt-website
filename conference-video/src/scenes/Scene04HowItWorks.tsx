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

const STEPS = [
  {
    num: '01',
    accent: BRAND_COLORS.purple,
    title: 'Curate Real Problems',
    desc: 'Topics come straight from what local builders are wrestling with in real projects — never recycled hype.',
  },
  {
    num: '02',
    accent: BRAND_COLORS.blue,
    title: 'Build & Demo Live',
    desc: 'Less slide reading, more terminals, IDEs, architecture sketches, and live debugging on stage.',
  },
  {
    num: '03',
    accent: BRAND_COLORS.cyan,
    title: 'Debate Trade-offs',
    desc: 'Candid Q&A comparing cost, performance, failure modes, and what actually works at scale.',
  },
  {
    num: '04',
    accent: BRAND_COLORS.magenta,
    title: 'Ship Together',
    desc: 'Walk away with open GitHub patterns, new collaborators, and your next project unblocked.',
  },
] as const;

export const Scene04HowItWorks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Moving signal pulse along the 4-station spine
  const pulsePos = interpolate(frame, [95, 420], [180, 1480], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#f6f9ff', overflow: 'hidden' }}>
      <LightBlueprintCanvas bg="#f6f9ff" gridSize={80} driftX={0.2} driftY={0.1} />
      <LightAura color="rgba(138, 63, 252, 0.06)" x="24%" y="65%" size={760} />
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
          <EyebrowTag index="03" label="Inside Every Session" delay={18} />
          <ClipReveal delay={30} style={{ marginTop: 22 }}>
            <h1
              style={{
                margin: 0,
                fontFamily: FONT_SANS,
                fontSize: 64,
                fontWeight: 300,
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                color: BRAND_COLORS.ink,
                maxWidth: 1520,
              }}
            >
              Designed around{' '}
              <span style={{ fontWeight: 600, color: BRAND_COLORS.blue }}>showing the work</span> —
              from idea to production.
            </h1>
          </ClipReveal>
        </div>

        {/* Full-Width Line-Drawn 4-Stage Circuit Spine */}
        <div style={{ position: 'relative', marginBottom: 16 }}>
          <svg
            width="100%"
            height={110}
            viewBox="0 0 1728 110"
            style={{ display: 'block', marginBottom: 18 }}
          >
            {/* Main horizontal line drawing left-to-right */}
            <LineDrawPath
              d="M 180 55 L 1548 55"
              length={1370}
              startFrame={58}
              durationFrames={92}
              stroke={BRAND_COLORS.blue}
              strokeWidth={3.5}
            />

            {/* Moving energy dot */}
            {frame > 95 && frame < 425 && (
              <circle cx={pulsePos} cy={55} r={8} fill={BRAND_COLORS.magenta} />
            )}

            {/* 4 Station Nodes */}
            {STEPS.map((st, idx) => {
              const cx = 180 + idx * 456;
              const nodeStart = 60 + idx * 24;
              const p = spring({
                frame: frame - nodeStart,
                fps,
                config: { damping: 18, stiffness: 130 },
              });
              return (
                <g key={st.num}>
                  <CircleDraw
                    cx={cx}
                    cy={55}
                    r={34}
                    startFrame={nodeStart}
                    durationFrames={26}
                    stroke={st.accent}
                    strokeWidth={3}
                    fill="#ffffff"
                  />
                  <text
                    x={cx}
                    y={62}
                    textAnchor="middle"
                    opacity={interpolate(p, [0, 1], [0, 1])}
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      fill: st.accent,
                    }}
                  >
                    {st.num}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* 4 Step Cards aligned below station nodes */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 24,
            }}
          >
            {STEPS.map((step, idx) => {
              const delay = 80 + idx * 22;
              const p = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 120 } });
              return (
                <div
                  key={step.num}
                  style={{
                    backgroundColor: '#ffffff',
                    border: `1px solid ${BRAND_COLORS.border}`,
                    borderTop: `5px solid ${step.accent}`,
                    padding: '30px 28px 34px',
                    transform: `translateY(${interpolate(p, [0, 1], [36, 0])}px)`,
                    opacity: interpolate(p, [0, 0.35, 1], [0, 1, 1]),
                    boxShadow: '0 12px 30px rgba(15, 98, 254, 0.05)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 13.5,
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      color: step.accent,
                    }}
                  >
                    STAGE {step.num}
                  </div>
                  <h2
                    style={{
                      margin: '12px 0 0',
                      fontFamily: FONT_SANS,
                      fontSize: 27,
                      fontWeight: 600,
                      color: BRAND_COLORS.ink,
                    }}
                  >
                    {step.title}
                  </h2>
                  <p
                    style={{
                      margin: '12px 0 0',
                      fontFamily: FONT_SANS,
                      fontSize: 18,
                      lineHeight: 1.52,
                      color: BRAND_COLORS.inkSecondary,
                    }}
                  >
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <StageFooterHud slideNumber="04" slideTitle="HOW EVERY SESSION WORKS" />
    </AbsoluteFill>
  );
};

