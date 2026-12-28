import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BrandAccentBar,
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
import { BRAND_COLORS, CHAPTER_INFO, ORGANIZERS, publicAsset } from '../theme';

const ACTION_ROLES = [
  {
    accent: BRAND_COLORS.blue,
    title: 'Step Up to Speak',
    sub: '20-min lightning demo or 45-min deep dive — we mentor first-time speakers.',
  },
  {
    accent: BRAND_COLORS.purple,
    title: 'Host a Community Room',
    sub: 'Share an office floor, campus hall, or auditorium to keep every event free.',
  },
  {
    accent: BRAND_COLORS.magenta,
    title: 'Volunteer & Co-Create',
    sub: 'Design, AV, stage ops, photography, badges, or swag — build the chapter with us.',
  },
] as const;

export const Scene06PeopleAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stripProg = spring({ frame: frame - 196, fps, config: { damping: 24, stiffness: 120 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#f7f9fc', overflow: 'hidden' }}>
      <LightBlueprintCanvas bg="#f7f9fc" gridSize={80} driftX={0.2} driftY={0.1} />
      <LightAura color="rgba(138, 63, 252, 0.06)" x="20%" y="30%" size={720} />
      <BrandAccentBar position="top" height={6} delay={12} />
      <LightShutterEntry durationFrames={28} />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          padding: '70px 96px 82px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <EyebrowTag index="05" label="The People & Your Role" delay={18} />
          <ClipReveal delay={28} style={{ marginTop: 18 }}>
            <h1
              style={{
                margin: 0,
                fontFamily: FONT_SANS,
                fontSize: 56,
                fontWeight: 300,
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                color: BRAND_COLORS.ink,
              }}
            >
              Built by local organizers —{' '}
              <span style={{ fontWeight: 600, color: BRAND_COLORS.blue }}>
                powered by everyone in the room.
              </span>
            </h1>
          </ClipReveal>
        </div>

        {/* Row 1: 4 Organizer Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 22,
          }}
        >
          {ORGANIZERS.map((org, idx) => {
            const p = spring({ frame: frame - (54 + idx * 14), fps, config: { damping: 20, stiffness: 125 } });
            return (
              <div
                key={org.name}
                style={{
                  backgroundColor: '#ffffff',
                  border: `1px solid ${BRAND_COLORS.border}`,
                  borderTop: `4px solid ${org.accent}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '18px 20px',
                  transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)`,
                  opacity: interpolate(p, [0, 0.35, 1], [0, 1, 1]),
                  boxShadow: '0 8px 24px rgba(22, 22, 22, 0.04)',
                }}
              >
                <div
                  style={{
                    width: 108,
                    height: 118,
                    overflow: 'hidden',
                    flexShrink: 0,
                    backgroundColor: '#e8edf5',
                    border: `1px solid ${BRAND_COLORS.border}`,
                  }}
                >
                  <Img
                    src={publicAsset(org.image)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: org.objectPosition,
                      transformOrigin: org.objectPosition,
                      transform: `scale(${org.scale})`,
                    }}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 11.5,
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      color: org.accent,
                      textTransform: 'uppercase',
                    }}
                  >
                    {org.role}
                  </div>
                  <div
                    style={{
                      marginTop: 5,
                      fontFamily: FONT_SANS,
                      fontSize: 21,
                      fontWeight: 600,
                      color: BRAND_COLORS.ink,
                      lineHeight: 1.2,
                    }}
                  >
                    {org.name}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: FONT_SANS,
                      fontSize: 14.5,
                      color: BRAND_COLORS.inkSecondary,
                      lineHeight: 1.35,
                    }}
                  >
                    {org.org}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* SVG Divider Line Drawing Across */}
        <svg width="100%" height={18} viewBox="0 0 1728 18" style={{ display: 'block' }}>
          <LineDrawPath
            d="M 0 9 L 1728 9"
            length={1728}
            startFrame={110}
            durationFrames={44}
            stroke={BRAND_COLORS.blueMid}
            strokeWidth={2}
          />
        </svg>

        {/* Row 2: 3 Ways to Step In */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
          }}
        >
          {ACTION_ROLES.map((item, idx) => {
            const p = spring({ frame: frame - (132 + idx * 16), fps, config: { damping: 20, stiffness: 120 } });
            return (
              <div
                key={item.title}
                style={{
                  backgroundColor: '#ffffff',
                  border: `1px solid ${BRAND_COLORS.border}`,
                  borderLeft: `5px solid ${item.accent}`,
                  padding: '24px 28px',
                  transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
                  opacity: interpolate(p, [0, 0.35, 1], [0, 1, 1]),
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12.5,
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    color: item.accent,
                    textTransform: 'uppercase',
                  }}
                >
                  CONTRIBUTE // 0{idx + 1}
                </div>
                <h3
                  style={{
                    margin: '8px 0 0',
                    fontFamily: FONT_SANS,
                    fontSize: 25,
                    fontWeight: 600,
                    color: BRAND_COLORS.ink,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: '8px 0 0',
                    fontFamily: FONT_SANS,
                    fontSize: 17,
                    lineHeight: 1.48,
                    color: BRAND_COLORS.inkSecondary,
                  }}
                >
                  {item.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* Light Connect Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 18,
            marginBottom: 12,
            opacity: interpolate(stripProg, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(stripProg, [0, 1], [16, 0])}px)`,
          }}
        >
          {[
            { k: 'PORTAL', v: CHAPTER_INFO.website },
            { k: 'EVENTS', v: CHAPTER_INFO.luma },
            { k: 'CODE', v: CHAPTER_INFO.github },
            { k: 'UPDATES', v: CHAPTER_INFO.linkedin },
          ].map((x) => (
            <div
              key={x.k}
              style={{
                backgroundColor: BRAND_COLORS.blueSoft,
                border: `1px solid ${BRAND_COLORS.blueMid}`,
                padding: '15px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  color: BRAND_COLORS.blue,
                }}
              >
                {x.k}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14.5,
                  fontWeight: 500,
                  color: BRAND_COLORS.ink,
                }}
              >
                {x.v}
              </span>
            </div>
          ))}
        </div>
      </div>

      <StageFooterHud slideNumber="06" slideTitle="PEOPLE & ACTION" />
    </AbsoluteFill>
  );
};

