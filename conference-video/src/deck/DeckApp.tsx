import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Player, type CallbackListener, type PlayerRef } from '@remotion/player';
import { ConferenceIntro } from '../ConferenceIntro';
import { BRAND_COLORS, FPS, HEIGHT, SLIDES, TOTAL_DURATION_FRAMES, WIDTH } from '../theme';

type DeckMode = 'ppt' | 'movie';

export const DeckApp: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [currentFrame, setCurrentFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<DeckMode>('ppt');
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [showHelp, setShowHelp] = useState(false);

  const activeSlideIndex = useMemo(() => {
    const idx = SLIDES.findIndex(
      (s) => currentFrame >= s.start && currentFrame < s.start + s.duration
    );
    return idx === -1 ? SLIDES.length - 1 : idx;
  }, [currentFrame]);

  const activeSlide = SLIDES[activeSlideIndex];

  // Track frame updates and playing state from Remotion Player
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate: CallbackListener<'frameupdate'> = (e) => {
      const f = e.detail.frame;
      setCurrentFrame(f);

      // In PPT Step Mode, automatically pause cleanly once the active slide's animations settle
      if (mode === 'ppt' && player.isPlaying()) {
        const slide = SLIDES.find((s) => f >= s.start && f < s.start + s.duration);
        if (slide && f >= slide.settleFrame && f < slide.settleFrame + 4) {
          player.pause();
        }
      }
    };

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);

    player.addEventListener('frameupdate', onFrameUpdate);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);
    player.addEventListener('ended', onEnded);

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate);
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
      player.removeEventListener('ended', onEnded);
    };
  }, [mode]);

  // Auto-hide controls in fullscreen after mouse idle
  const bumpActivity = useCallback(() => {
    setControlsVisible(true);
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    if (isFullscreen) {
      hideTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false);
      }, 2600);
    }
  }, [isFullscreen]);

  useEffect(() => {
    const onFsChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      setControlsVisible(true);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const goToSlide = useCallback((index: number, autoPlay = true) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    const target = SLIDES[clamped];
    const player = playerRef.current;
    if (!player) return;
    player.seekTo(target.start);
    setCurrentFrame(target.start);
    if (autoPlay) {
      player.play();
    } else {
      player.pause();
    }
  }, []);

  const stepSeconds = useCallback((deltaSeconds: number) => {
    const player = playerRef.current;
    if (!player) return;
    const next = Math.max(
      0,
      Math.min(TOTAL_DURATION_FRAMES - 1, currentFrame + Math.round(deltaSeconds * FPS))
    );
    player.seekTo(next);
    setCurrentFrame(next);
  }, [currentFrame]);

  const togglePlayOrAdvance = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    if (player.isPlaying()) {
      player.pause();
      return;
    }
    // If paused right at the end of a slide in PPT mode, advance to next slide automatically
    if (
      mode === 'ppt' &&
      currentFrame >= activeSlide.settleFrame - 2 &&
      activeSlideIndex < SLIDES.length - 1
    ) {
      goToSlide(activeSlideIndex + 1, true);
      return;
    }
    player.play();
  }, [activeSlide, activeSlideIndex, currentFrame, goToSlide, mode]);

  const toggleFullscreen = useCallback(async () => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      await stageRef.current.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }, []);

  // Keyboard shortcuts for stage presenter remote / laptop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      bumpActivity();

      if (e.code === 'Space' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        togglePlayOrAdvance();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (e.shiftKey) {
          stepSeconds(1);
        } else {
          goToSlide(activeSlideIndex + 1, true);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (e.shiftKey) {
          stepSeconds(-1);
        } else {
          goToSlide(activeSlideIndex - 1, true);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        stepSeconds(1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        stepSeconds(-1);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        goToSlide(activeSlideIndex, true);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setMuted((v) => !v);
      } else if (e.key === '?' || e.key === 'h' || e.key === 'H') {
        setShowHelp((v) => !v);
      } else if (/^[1-7]$/.test(e.key)) {
        goToSlide(Number(e.key) - 1, true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSlideIndex, bumpActivity, goToSlide, stepSeconds, toggleFullscreen, togglePlayOrAdvance]);

  const formatTime = (frame: number) => {
    const secs = Math.floor(frame / FPS);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={bumpActivity}
      style={{
        width: '100vw',
        height: '100vh',
        backgroundColor: isFullscreen ? '#ffffff' : '#eef3fa',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        userSelect: 'none',
      }}
    >
      {/* Top Minimal Slide Strip (hidden when idle in fullscreen) */}
      <div
        style={{
          position: 'fixed',
          top: 14,
          left: '50%',
          transform: `translate(-50%, ${controlsVisible ? '0' : '-120%'})`,
          opacity: controlsVisible ? 1 : 0,
          transition: 'all 0.25s ease',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '6px 8px',
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          border: `1px solid ${BRAND_COLORS.border}`,
          boxShadow: '0 8px 28px rgba(15, 98, 254, 0.08)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {SLIDES.map((s, idx) => {
          const isActive = idx === activeSlideIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => goToSlide(idx, true)}
              style={{
                cursor: 'pointer',
                border: 'none',
                padding: '7px 12px',
                backgroundColor: isActive ? BRAND_COLORS.blue : 'transparent',
                color: isActive ? '#ffffff' : BRAND_COLORS.inkSecondary,
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: 12,
                fontWeight: isActive ? 600 : 500,
                letterSpacing: '0.04em',
                transition: 'all 0.15s ease',
              }}
            >
              {s.number}. {s.label}
            </button>
          );
        })}
      </div>

      {/* Main 16:9 Stage Canvas */}
      <div
        onClick={togglePlayOrAdvance}
        style={{
          width: isFullscreen ? '100vw' : 'min(92vw, calc((100vh - 148px) * 16 / 9))',
          aspectRatio: '16 / 9',
          backgroundColor: '#ffffff',
          border: isFullscreen ? 'none' : `1px solid ${BRAND_COLORS.border}`,
          boxShadow: isFullscreen ? 'none' : '0 24px 64px rgba(15, 98, 254, 0.10)',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        <Player
          ref={playerRef}
          component={ConferenceIntro}
          inputProps={{ withAudio: !muted }}
          durationInFrames={TOTAL_DURATION_FRAMES}
          fps={FPS}
          compositionWidth={WIDTH}
          compositionHeight={HEIGHT}
          style={{ width: '100%', height: '100%' }}
          clickToPlay={false}
          doubleClickToFullscreen={false}
          acknowledgeRemotionLicense
        />
      </div>

      {/* Presenter Control Deck */}
      <div
        style={{
          position: 'fixed',
          bottom: 16,
          left: '50%',
          transform: `translate(-50%, ${controlsVisible ? '0' : '140%'})`,
          opacity: controlsVisible ? 1 : 0,
          transition: 'all 0.25s ease',
          zIndex: 50,
          width: 'min(1120px, 94vw)',
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          border: `1px solid ${BRAND_COLORS.border}`,
          boxShadow: '0 14px 40px rgba(22, 22, 22, 0.10)',
          padding: '10px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        {/* Interactive Timeline Scrubber */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: 12,
              color: BRAND_COLORS.inkSecondary,
              minWidth: 42,
            }}
          >
            {formatTime(currentFrame)}
          </span>
          <input
            type="range"
            min={0}
            max={TOTAL_DURATION_FRAMES - 1}
            value={currentFrame}
            onChange={(e) => {
              const f = Number(e.target.value);
              playerRef.current?.seekTo(f);
              setCurrentFrame(f);
            }}
            style={{
              flex: 1,
              accentColor: BRAND_COLORS.blue,
              cursor: 'pointer',
              height: 6,
            }}
          />
          <span
            style={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: 12,
              color: BRAND_COLORS.inkMuted,
              minWidth: 42,
              textAlign: 'right',
            }}
          >
            {formatTime(TOTAL_DURATION_FRAMES)}
          </span>
        </div>

        {/* Transport & PPT Controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              onClick={() => goToSlide(activeSlideIndex - 1, true)}
              disabled={activeSlideIndex === 0}
              style={btnStyle(false, activeSlideIndex === 0)}
            >
              ← Prev Slide
            </button>

            <button
              type="button"
              onClick={() => stepSeconds(-1)}
              style={btnStyle(false)}
              title="Rewind 1s (Shift+Left or Down Arrow)"
            >
              -1s
            </button>

            <button
              type="button"
              onClick={togglePlayOrAdvance}
              style={btnStyle(true)}
            >
              {playing
                ? '❚❚ Pause'
                : mode === 'ppt' && currentFrame >= activeSlide.settleFrame - 2 && activeSlideIndex < SLIDES.length - 1
                  ? '▶ Next Slide'
                  : '▶ Play'}
            </button>

            <button
              type="button"
              onClick={() => stepSeconds(1)}
              style={btnStyle(false)}
              title="Forward 1s (Shift+Right or Up Arrow)"
            >
              +1s
            </button>

            <button
              type="button"
              onClick={() => goToSlide(activeSlideIndex + 1, true)}
              disabled={activeSlideIndex === SLIDES.length - 1}
              style={btnStyle(false, activeSlideIndex === SLIDES.length - 1)}
            >
              Next Slide →
            </button>

            <button
              type="button"
              onClick={() => goToSlide(activeSlideIndex, true)}
              style={btnStyle(false)}
              title="Replay current slide (R)"
            >
              ↻ Replay
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              onClick={() => setMode((m) => (m === 'ppt' ? 'movie' : 'ppt'))}
              style={{
                ...btnStyle(false),
                backgroundColor: mode === 'ppt' ? BRAND_COLORS.blueSoft : '#f4f4f4',
                borderColor: mode === 'ppt' ? BRAND_COLORS.blue : BRAND_COLORS.border,
                color: mode === 'ppt' ? BRAND_COLORS.blueDark : BRAND_COLORS.ink,
              }}
              title="PPT Step Mode pauses at the end of each slide; Movie Mode plays continuously"
            >
              {mode === 'ppt' ? 'Mode: PPT Step' : 'Mode: Auto Movie'}
            </button>

            <button
              type="button"
              onClick={() => setMuted((v) => !v)}
              style={btnStyle(false)}
            >
              {muted ? 'Audio: Off' : 'Audio: On'}
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              style={btnStyle(false)}
            >
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen (F)'}
            </button>

            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              style={btnStyle(false)}
            >
              ?
            </button>
          </div>
        </div>
      </div>

      {/* Shortcuts Modal */}
      {showHelp && (
        <div
          onClick={() => setShowHelp(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            backgroundColor: 'rgba(22, 22, 22, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 460,
              backgroundColor: '#ffffff',
              border: `1px solid ${BRAND_COLORS.border}`,
              borderTop: `4px solid ${BRAND_COLORS.blue}`,
              padding: 28,
              boxShadow: '0 24px 60px rgba(0,0,0,0.14)',
            }}
          >
            <h3 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 600 }}>
              Stage Presenter Controls
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', rowGap: 10, fontSize: 14 }}>
              <strong>Space / Click</strong><span>Play, Pause, or advance from settled slide</span>
              <strong>← / →</strong><span>Previous / Next slide</span>
              <strong>↑ / ↓ or Shift+←/→</strong><span>Move forward / backward 1 second</span>
              <strong>1 – 7</strong><span>Jump directly to any slide</span>
              <strong>R</strong><span>Replay current slide animation</span>
              <strong>F</strong><span>Toggle Fullscreen presentation</span>
              <strong>M</strong><span>Mute / Unmute soundtrack</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function btnStyle(primary: boolean, disabled = false): React.CSSProperties {
  return {
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    padding: '7px 13px',
    border: `1px solid ${primary ? BRAND_COLORS.blue : BRAND_COLORS.border}`,
    backgroundColor: primary ? BRAND_COLORS.blue : '#ffffff',
    color: primary ? '#ffffff' : BRAND_COLORS.ink,
    fontFamily: '"IBM Plex Sans", sans-serif',
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1.2,
  };
}
