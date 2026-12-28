# IBM User Group Amravati — Conference Presentation & Intro Video

A **100% code-generated**, bright **IBM Carbon Light** conference presentation and **1920×1080 @ 60fps MP4** intro built with **Remotion (React + TypeScript)**, custom SVG line-draw animations, and a procedurally synthesized stereo keynote soundtrack (`keynote-soundtrack.wav`).

---

## Two Ways to Present on Stage

### 1. Interactive PPT-Style Stage Deck (`npm run deck`)
Run the built-in interactive stage deck in your browser for full control during a live talk:
- **PPT Step Mode (Default)**: Plays each slide's animations and **automatically pauses** once the slide settles so you can speak as long as you want. Press `→` or `Space` to advance to the next slide.
- **Auto Movie Mode**: Plays continuously from `00:00` to `01:00`.
- **Move Forward / Backward Anytime**:
  - `←` / `→` (or `PageUp` / `PageDown`): Previous / Next slide
  - `↑` / `↓` (or `Shift + ←/→`): Scrub forward / backward 1 second
  - Timeline scrubber bar: Drag to any exact frame
  - `1`–`7`: Jump directly to any chapter
  - `R`: Replay current slide animations
  - `F`: Fullscreen stage mode (toolbar auto-hides when idle)
  - `M`: Mute / Unmute soundtrack

```bash
cd conference-video
npm run deck          # Starts interactive presentation at http://localhost:4173
```

### 2. Standalone Full HD Video (`out/ibmugamt-conference-intro.mp4`)
Ready to play directly in VLC, PowerPoint, Keynote, or OBS:
- `1920×1080`, `60 fps`, `60.0s`, H.264 (`yuv420p`, `CRF 16`) with synced soundtrack.

```bash
npm run render        # Renders out/ibmugamt-conference-intro.mp4
npm run render:silent # Renders silent version out/ibmugamt-conference-intro-silent.mp4
python scripts/generate_audio.py  # Re-synthesizes public/audio/keynote-soundtrack.wav
```

---

## Storyboard (7 Slides · 60s · 3,600 frames)
1. **01 · The Spark (`00:00 – 00:07.5`)** — Line-drawn regional radar & connection arcs locking onto Amravati (`20.93° N · 77.75° E`) + 4-color geometric logo assembly.
2. **02 · Why This Community Exists (`00:07.5 – 00:17.0`)** — SVG transformation diagram bridging isolated learning to one connected Vidarbha builder network + 3 founding principles.
3. **03 · What We Build & Explore (`00:17.0 – 00:28.0`)** — Three live animated engineering blueprints: Agentic AI & IBM Bob, Cloud-Native & Hybrid Architecture, and Local Builder Culture.
4. **04 · Inside Every Session (`00:28.0 – 00:37.0`)** — Line-drawn 4-stage circuit pipeline (`Curate → Build Live → Debate Trade-offs → Ship Together`).
5. **05 · Our Momentum (`00:37.0 – 00:45.5`)** — Editorial trajectory from `IBM Tech Connect` (Nov 2026) to `Dev Conf Amravati 2027` (Jan 2027).
6. **06 · The People & Your Role (`00:45.5 – 00:53.0`)** — Local organizing crew + 3 ways to step onto the stage (`Speak`, `Host`, `Volunteer`).
7. **07 · Stage Open (`00:53.0 – 01:00.0`)** — Luminous Carbon Light finale: *"Built in Amravati. Let's open the stage."*
