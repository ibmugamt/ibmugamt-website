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

const AgentBlueprintSvg: React.FC<{ frame: number; start: number }> = ({ frame, start }) => {
  const scanY = 38 + ((frame * 1.4) % 108);
  const nodes = ['Prompt', 'Plan', 'Diff', 'Verify'];
  const activeIdx = Math.floor((frame / 40) % nodes.length);

  return (
    <div
      style={{
        height: 188,
        backgroundColor: '#f5f8ff',
        border: `1px solid ${BRAND_COLORS.blueMid}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 480 188">
        {/* Line-drawn pipeline frame & connecting paths */}
        <LineDrawPath
          d="M 24 30 L 456 30"
          length={432}
          startFrame={start}
          durationFrames={28}
          stroke={BRAND_COLORS.blueMid}
          strokeWidth={1.5}
        />
        <text
          x={24}
          y={21}
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 600,
            fill: BRAND_COLORS.blueDark,
            letterSpacing: '0.1em',
          }}
        >
          IBM BOB // AGENTIC IDE WORKFLOW
        </text>

        {/* Connecting arrow path between 4 stages */}
        <LineDrawPath
          d="M 70 86 L 410 86"
          length={340}
          startFrame={start + 12}
          durationFrames={34}
          stroke={BRAND_COLORS.blue}
          strokeWidth={2.5}
        />

        {nodes.map((label, i) => {
          const x = 70 + i * 112;
          const isActive = i === activeIdx;
          return (
            <g key={label}>
              <rect
                x={x - 42}
                y={62}
                width={84}
                height={46}
                rx={4}
                fill={isActive ? BRAND_COLORS.blue : '#ffffff'}
                stroke={isActive ? BRAND_COLORS.blueDark : BRAND_COLORS.blue}
                strokeWidth={2}
              />
              <text
                x={x}
                y={90}
                textAnchor="middle"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 600,
                  fill: isActive ? '#ffffff' : BRAND_COLORS.ink,
                }}
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Animated code-line blueprint rows below */}
        {[0, 1, 2].map((r) => (
          <LineDrawPath
            key={r}
            d={`M 32 ${134 + r * 16} L ${360 - r * 65} ${134 + r * 16}`}
            length={330}
            startFrame={start + 24 + r * 6}
            durationFrames={26}
            stroke={r === 1 ? BRAND_COLORS.purple : '#9dbcf7'}
            strokeWidth={3}
          />
        ))}

        {/* Moving review scan line */}
        <line
          x1={24}
          y1={scanY}
          x2={456}
          y2={scanY}
          stroke={BRAND_COLORS.blue}
          strokeWidth={1.5}
          opacity={0.35}
        />
      </svg>
    </div>
  );
};

const CloudArchitectureSvg: React.FC<{ frame: number; start: number }> = ({ frame, start }) => {
  const pktProgress = (frame % 70) / 70;
  const pktX = 68 + pktProgress * 344;

  return (
    <div
      style={{
        height: 188,
        backgroundColor: '#f5f8ff',
        border: `1px solid ${BRAND_COLORS.blueMid}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 480 188">
        <LineDrawPath
          d="M 24 30 L 456 30"
          length={432}
          startFrame={start}
          durationFrames={28}
          stroke={BRAND_COLORS.blueMid}
          strokeWidth={1.5}
        />
        <text
          x={24}
          y={21}
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 600,
            fill: BRAND_COLORS.cyan,
            letterSpacing: '0.1em',
          }}
        >
          IBM CLOUD // HYBRID ARCHITECTURE
        </text>

        {/* Line-drawn multi-branch topology */}
        <LineDrawPath
          d="M 68 106 L 184 106 L 260 66 L 412 66"
          length={380}
          startFrame={start + 10}
          durationFrames={36}
          stroke={BRAND_COLORS.cyan}
          strokeWidth={2.5}
        />
        <LineDrawPath
          d="M 184 106 L 260 144 L 412 144"
          length={280}
          startFrame={start + 16}
          durationFrames={34}
          stroke={BRAND_COLORS.blue}
          strokeWidth={2.5}
        />

        {/* Animated data packet gliding across */}
        <circle cx={pktX} cy={pktX < 184 ? 106 : 66 + Math.max(0, 1 - (pktX - 184) / 76) * 40} r={6} fill={BRAND_COLORS.magenta} />

        {/* Architectural service boxes */}
        {[
          { x: 30, y: 84, w: 94, label: 'API GW', c: BRAND_COLORS.blue },
          { x: 248, y: 44, w: 120, label: 'CONTAINERS', c: BRAND_COLORS.cyan },
          { x: 248, y: 122, w: 120, label: 'HYBRID MESH', c: BRAND_COLORS.purple },
        ].map((box, i) => (
          <g key={box.label}>
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height={44}
              rx={3}
              fill="#ffffff"
              stroke={box.c}
              strokeWidth={2}
            />
            <text
              x={box.x + box.w / 2}
              y={box.y + 27}
              textAnchor="middle"
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 600,
                fill: BRAND_COLORS.ink,
              }}
            >
              {box.label}
            </text>
          </g>
        ))}

        {/* Scale ring on right */}
        <CircleDraw
          cx={422}
          cy={106}
          r={24}
          startFrame={start + 26}
          durationFrames={30}
          stroke={BRAND_COLORS.blue}
          strokeWidth={3}
          fill="#ffffff"
        />
        <text
          x={422}
          y={111}
          textAnchor="middle"
          style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, fill: BRAND_COLORS.blue }}
        >
          HA
        </text>
      </svg>
    </div>
  );
};

const BuilderCultureSvg: React.FC<{ frame: number; start: number }> = ({ frame, start }) => {
  const ripple = (frame % 75) / 75;
  const nodes = [
    { x: 84, y: 132, c: BRAND_COLORS.purple },
    { x: 164, y: 74, c: BRAND_COLORS.blue },
    { x: 240, y: 120, c: BRAND_COLORS.magenta },
    { x: 320, y: 72, c: BRAND_COLORS.cyan },
    { x: 398, y: 130, c: BRAND_COLORS.blue },
  ];

  return (
    <div
      style={{
        height: 188,
        backgroundColor: '#f5f8ff',
        border: `1px solid ${BRAND_COLORS.blueMid}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 480 188">
        <LineDrawPath
          d="M 24 30 L 456 30"
          length={432}
          startFrame={start}
          durationFrames={28}
          stroke={BRAND_COLORS.blueMid}
          strokeWidth={1.5}
        />
        <text
          x={24}
          y={21}
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 600,
            fill: BRAND_COLORS.purple,
            letterSpacing: '0.1em',
          }}
        >
          IN-PERSON // AMRAVATI BUILDER ROOM
        </text>

        {/* Curved connections drawing between attendees */}
        <LineDrawPath
          d="M 84 132 Q 124 88 164 74 T 240 120 T 320 72 T 398 130"
          length={460}
          startFrame={start + 12}
          durationFrames={44}
          stroke={BRAND_COLORS.purple}
          strokeWidth={2.5}
        />

        {/* Expanding stage wave from center */}
        <circle
          cx={240}
          cy={120}
          r={16 + ripple * 58}
          fill="none"
          stroke={BRAND_COLORS.magenta}
          strokeWidth={1.8}
          opacity={(1 - ripple) * 0.45}
        />

        {nodes.map((n, i) => (
          <g key={i}>
            <CircleDraw
              cx={n.x}
              cy={n.y}
              r={18}
              startFrame={start + 20 + i * 5}
              durationFrames={24}
              stroke={n.c}
              strokeWidth={2}
              fill="#ffffff"
            />
            <circle cx={n.x} cy={n.y} r={6} fill={n.c} />
          </g>
        ))}
      </svg>
    </div>
  );
};

const TRACKS = [
  {
    num: '01',
    tag: 'AGENTIC AI & IDEs',
    accent: BRAND_COLORS.blue,
    title: 'AI That Ships Real Code',
    summary:
      'Testing IBM Bob, coding agents, and LLM workflows against real production repos — where they excel and where engineers stay in charge.',
    points: ['Agentic design-to-test loops', 'Evaluating generated diffs safely', 'Practical prompt & tool patterns'],
  },
  {
    num: '02',
    tag: 'CLOUD & HYBRID',
    accent: BRAND_COLORS.cyan,
    title: 'Systems Built to Scale',
    summary:
      'Hands-on sessions unpacking containers, APIs, observability, and hybrid cloud infrastructure without drowning in vendor jargon.',
    points: ['Containers & Kubernetes basics', 'Resilient API & event pipelines', 'Live deployment walkthroughs'],
  },
  {
    num: '03',
    tag: 'COMMUNITY & STAGE',
    accent: BRAND_COLORS.purple,
    title: 'Local Talent on Stage',
    summary:
      'Meetups, hands-on jams, and full-day conferences designed to turn quiet learners in Amravati into confident speakers and builders.',
    points: ['20-min lightning demos', 'First-time speaker mentoring', 'Candid post-talk networking'],
  },
] as const;

export const Scene03WhatWeBuild: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const visuals = [
    <AgentBlueprintSvg key="a" frame={frame} start={74} />,
    <CloudArchitectureSvg key="b" frame={frame} start={94} />,
    <BuilderCultureSvg key="c" frame={frame} start={114} />,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.canvas, overflow: 'hidden' }}>
      <LightBlueprintCanvas bg="#ffffff" gridSize={80} driftX={0.22} driftY={0.12} />
      <LightAura color="rgba(17, 146, 232, 0.07)" x="50%" y="55%" size={1100} />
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
          <EyebrowTag index="02" label="What We Build & Explore" delay={18} />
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
              Three engineering tracks across{' '}
              <span style={{ fontWeight: 600, color: BRAND_COLORS.blue }}>
                AI, Cloud &amp; Builder Culture.
              </span>
            </h1>
          </ClipReveal>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 28,
            marginBottom: 14,
          }}
        >
          {TRACKS.map((track, idx) => {
            const delay = 60 + idx * 20;
            const p = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 120 } });
            return (
              <div
                key={track.num}
                style={{
                  backgroundColor: '#ffffff',
                  border: `1px solid ${BRAND_COLORS.border}`,
                  borderTop: `5px solid ${track.accent}`,
                  padding: '26px 28px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transform: `translateY(${interpolate(p, [0, 1], [44, 0])}px)`,
                  opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
                  boxShadow: '0 14px 36px rgba(15, 98, 254, 0.05)',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 16,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        fontWeight: 600,
                        letterSpacing: '0.12em',
                        color: track.accent,
                      }}
                    >
                      {track.tag}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 15,
                        color: BRAND_COLORS.inkMuted,
                      }}
                    >
                      /{track.num}
                    </span>
                  </div>

                  {visuals[idx]}

                  <h2
                    style={{
                      margin: '22px 0 0',
                      fontFamily: FONT_SANS,
                      fontSize: 28,
                      fontWeight: 600,
                      letterSpacing: '-0.015em',
                      color: BRAND_COLORS.ink,
                    }}
                  >
                    {track.title}
                  </h2>

                  <p
                    style={{
                      margin: '10px 0 0',
                      fontFamily: FONT_SANS,
                      fontSize: 17.5,
                      lineHeight: 1.5,
                      color: BRAND_COLORS.inkSecondary,
                    }}
                  >
                    {track.summary}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 16,
                    borderTop: `1px solid ${BRAND_COLORS.border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  {track.points.map((pt, bIdx) => {
                    const bp = spring({
                      frame: frame - (delay + 38 + bIdx * 8),
                      fps,
                      config: { damping: 24, stiffness: 140 },
                    });
                    return (
                      <div
                        key={pt}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          fontFamily: FONT_MONO,
                          fontSize: 13.5,
                          color: BRAND_COLORS.ink,
                          opacity: interpolate(bp, [0, 1], [0, 1]),
                          transform: `translateX(${interpolate(bp, [0, 1], [12, 0])}px)`,
                        }}
                      >
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            backgroundColor: track.accent,
                            flexShrink: 0,
                          }}
                        />
                        <span>{pt}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <StageFooterHud slideNumber="03" slideTitle="WHAT WE BUILD" />
    </AbsoluteFill>
  );
};

