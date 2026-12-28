"""
Procedural Keynote Soundtrack & Sound-Design Generator (Pure Python stdlib)
Generates a 60.0s stereo 44.1kHz 16-bit WAV tailored to the exact frame markers
of the IBM User Group Amravati Conference Intro (60 fps, 3600 frames).
"""

import math
import os
import random
import struct
import wave

SAMPLE_RATE = 44100
DURATION_SEC = 60.0
NUM_SAMPLES = int(SAMPLE_RATE * DURATION_SEC)

# Scene boundary timestamps (seconds) matching SLIDES in src/theme.ts
SCENE_TIMES = [0.0, 7.5, 17.0, 28.0, 37.0, 45.5, 53.0]

# Warm uplifting progression in C Major / A Minor (120 BPM => 0.5s beat, 2.0s bar)
# Fmaj9 -> G6 -> Am9 -> Em7
CHORDS = [
    # (bass_hz, [chord_tones_hz])
    (87.31, [174.61, 220.00, 261.63, 329.63, 392.00]),  # Fmaj9
    (98.00, [196.00, 246.94, 293.66, 329.63, 440.00]),  # G6
    (110.00, [220.00, 261.63, 329.63, 392.00, 493.88]), # Am9
    (82.41, [164.81, 196.00, 246.94, 293.66, 392.00]),  # Em7
]

ARP_PATTERN = [0, 2, 4, 2, 1, 3, 4, 2]


def clamp(x: float, lo: float = -1.0, hi: float = 1.0) -> float:
    return lo if x < lo else (hi if x > hi else x)


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    if edge1 <= edge0:
        return 1.0 if x >= edge1 else 0.0
    t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def soft_bell(dt: float, freq: float, decay: float = 3.2) -> float:
    if dt < 0.0 or dt > 2.2:
        return 0.0
    env = (1.0 - math.exp(-dt * 120.0)) * math.exp(-dt * decay)
    return env * (
        0.72 * math.sin(2.0 * math.pi * freq * dt)
        + 0.22 * math.sin(2.0 * math.pi * freq * 2.0 * dt) * math.exp(-dt * 2.5)
        + 0.06 * math.sin(2.0 * math.pi * freq * 3.0 * dt) * math.exp(-dt * 5.0)
    )


def soft_kick(dt: float) -> float:
    if dt < 0.0 or dt > 0.28:
        return 0.0
    # Exponential pitch sweep from 115 Hz down to 44 Hz
    freq_env = 44.0 + 72.0 * math.exp(-dt * 28.0)
    phase = 2.0 * math.pi * (44.0 * dt + (72.0 / 28.0) * (1.0 - math.exp(-dt * 28.0)))
    amp = (1.0 - math.exp(-dt * 240.0)) * math.exp(-dt * 14.0)
    return math.sin(phase) * amp


def main() -> None:
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "keynote-soundtrack.wav")

    left = [0.0] * NUM_SAMPLES
    right = [0.0] * NUM_SAMPLES

    rng = random.Random(42)

    # Pre-generate deterministic filtered pink-ish noise buffer for subtle air risers & shakers
    noise_len = SAMPLE_RATE * 2
    noise_buf = [0.0] * noise_len
    b0 = b1 = b2 = 0.0
    for i in range(noise_len):
        white = rng.uniform(-1.0, 1.0)
        b0 = 0.997 * b0 + white * 0.029
        b1 = 0.985 * b1 + white * 0.032
        b2 = 0.950 * b2 + white * 0.048
        noise_buf[i] = (b0 + b1 + b2) * 0.45

    print("Synthesizing 60.0s conference keynote soundtrack...")

    # 1. Pad + Bass + Master Envelope
    bar_len = 2.0  # 2 seconds per chord
    for i in range(NUM_SAMPLES):
        t = i / SAMPLE_RATE

        # Master fade in/out
        master_env = smoothstep(0.0, 1.2, t) * (1.0 - smoothstep(57.2, 59.8, t))

        # Section energy curve (builds nicely through main content, peaks for finale)
        energy = (
            0.48
            + 0.22 * smoothstep(5.5, 8.0, t)
            + 0.16 * smoothstep(16.0, 20.0, t)
            + 0.14 * smoothstep(51.5, 53.5, t)
            - 0.25 * smoothstep(56.5, 59.5, t)
        )

        bar_idx = int(t // bar_len) % len(CHORDS)
        bar_t = t % bar_len
        bass_hz, tones = CHORDS[bar_idx]

        # Crossfade envelope at bar boundaries so chord changes are silky smooth
        chord_env = smoothstep(0.0, 0.18, bar_t) * (1.0 - 0.18 * smoothstep(1.82, 2.0, bar_t))

        # Warm stereo pad (detuned dual oscillators per voice)
        pad_l = 0.0
        pad_r = 0.0
        for v_idx, f in enumerate(tones):
            detune = 1.0 + (0.0022 if v_idx % 2 == 0 else -0.0022)
            # Subtle breathing LFO
            lfo = 1.0 + 0.08 * math.sin(2.0 * math.pi * (0.25 + v_idx * 0.07) * t)
            s1 = math.sin(2.0 * math.pi * f * t)
            s2 = math.sin(2.0 * math.pi * f * detune * t + 0.7)
            s_harm = 0.18 * math.sin(4.0 * math.pi * f * t)
            pan = 0.5 + 0.35 * math.sin(v_idx * 1.3)
            voice = (0.55 * s1 + 0.45 * s2 + s_harm) * lfo
            pad_l += voice * (1.0 - pan * 0.5)
            pad_r += voice * (0.5 + pan * 0.5)

        pad_l = (pad_l / len(tones)) * 0.40 * chord_env
        pad_r = (pad_r / len(tones)) * 0.40 * chord_env

        # Sub-bass (starts softly at 2.0s, fuller after 6.5s)
        bass_gate = smoothstep(1.5, 4.5, t) * (1.0 - smoothstep(56.8, 59.2, t))
        bass_env = smoothstep(0.0, 0.08, bar_t) * (0.8 + 0.2 * math.cos(2.0 * math.pi * 0.5 * bar_t))
        bass = (
            0.85 * math.sin(2.0 * math.pi * bass_hz * t)
            + 0.15 * math.sin(4.0 * math.pi * bass_hz * t)
        ) * 0.28 * bass_gate * bass_env

        left[i] = (pad_l + bass) * master_env * energy
        right[i] = (pad_r + bass) * master_env * energy

    # 2. Delicate melodic arpeggio (16th/8th pulse every 0.25s from t=4.0s to t=56.0s)
    step_sec = 0.25
    step_idx = 0
    t_note = 4.0
    while t_note < 56.5:
        bar_idx = int(t_note // bar_len) % len(CHORDS)
        _, tones = CHORDS[bar_idx]
        note_hz = tones[ARP_PATTERN[step_idx % len(ARP_PATTERN)]]
        # Every 4th step an octave shimmer
        if step_idx % 8 == 6:
            note_hz *= 2.0
        amp = 0.095 * smoothstep(3.8, 7.5, t_note) * (1.0 - smoothstep(53.5, 56.5, t_note))
        if step_idx % 2 == 1:
            amp *= 0.65

        pan = 0.5 + 0.32 * math.sin(step_idx * 0.9)
        start_i = int(t_note * SAMPLE_RATE)
        end_i = min(NUM_SAMPLES, start_i + int(1.4 * SAMPLE_RATE))
        for j in range(start_i, end_i):
            dt = (j - start_i) / SAMPLE_RATE
            val = soft_bell(dt, note_hz, decay=3.8) * amp
            left[j] += val * (1.0 - pan * 0.45)
            right[j] += val * (0.55 + pan * 0.45)

        t_note += step_sec
        step_idx += 1

    # 3. Soft conference pulse kick (0.5s beat from t=6.5s to t=52.0s) & crisp micro-shaker
    t_beat = 6.5
    beat_idx = 0
    while t_beat < 52.0:
        # Kick on every beat (subtle, warm low end)
        k_amp = 0.22 * smoothstep(6.5, 8.5, t_beat) * (1.0 - smoothstep(50.5, 52.0, t_beat))
        start_i = int(t_beat * SAMPLE_RATE)
        end_i = min(NUM_SAMPLES, start_i + int(0.28 * SAMPLE_RATE))
        for j in range(start_i, end_i):
            dt = (j - start_i) / SAMPLE_RATE
            k = soft_kick(dt) * k_amp
            left[j] += k
            right[j] += k

        # Off-beat whisper shaker
        t_hat = t_beat + 0.25
        if t_hat < 52.0 and t_hat > 16.5:
            h_start = int(t_hat * SAMPLE_RATE)
            h_end = min(NUM_SAMPLES, h_start + int(0.055 * SAMPLE_RATE))
            for j in range(h_start, h_end):
                dt = (j - h_start) / SAMPLE_RATE
                env = math.exp(-dt * 85.0) * 0.032
                n = noise_buf[(j * 7) % noise_len] - noise_buf[((j - 1) * 7) % noise_len]
                left[j] += n * env * 0.85
                right[j] += n * env * 1.15

        t_beat += 0.5
        beat_idx += 1

    # 4. Scene transition air-risers & glass chimes
    for s_idx, ts in enumerate(SCENE_TIMES):
        # Gentle upward shimmer chime at exact scene cut
        chime_freq = 523.25 if s_idx in (0, 6) else (659.25 if s_idx % 2 == 1 else 587.33)
        c_start = int(ts * SAMPLE_RATE)
        c_end = min(NUM_SAMPLES, c_start + int(2.0 * SAMPLE_RATE))
        for j in range(c_start, c_end):
            dt = (j - c_start) / SAMPLE_RATE
            c1 = soft_bell(dt, chime_freq, decay=2.2) * 0.075
            c2 = soft_bell(dt - 0.08, chime_freq * 1.5, decay=2.6) * 0.055
            left[j] += c1 * 0.8 + c2 * 0.4
            right[j] += c1 * 0.4 + c2 * 0.8

        # Pre-transition soft air swell (0.7s leading into scene cut)
        if ts > 1.0:
            r_start = int((ts - 0.75) * SAMPLE_RATE)
            r_end = int((ts + 0.20) * SAMPLE_RATE)
            for j in range(max(0, r_start), min(NUM_SAMPLES, r_end)):
                t_rel = (j - r_start) / SAMPLE_RATE
                if t_rel < 0.75:
                    env = math.pow(t_rel / 0.75, 2.2) * 0.065
                else:
                    env = math.exp(-(t_rel - 0.75) * 14.0) * 0.065
                n = noise_buf[j % noise_len]
                left[j] += n * env
                right[j] += noise_buf[(j + 1234) % noise_len] * env

    # 5. Final stage impact swell at 52.0s (C major 9 resolve shimmer)
    f_start = int(52.0 * SAMPLE_RATE)
    f_end = min(NUM_SAMPLES, int(59.0 * SAMPLE_RATE))
    for j in range(f_start, f_end):
        dt = (j - f_start) / SAMPLE_RATE
        resolve = (
            soft_bell(dt, 261.63, 0.85) * 0.08
            + soft_bell(dt, 392.00, 0.95) * 0.07
            + soft_bell(dt, 523.25, 1.05) * 0.07
            + soft_bell(dt, 659.25, 1.15) * 0.05
        )
        left[j] += resolve
        right[j] += resolve

    # 6. Gentle analog-style soft limiting & 16-bit PCM write
    peak = max(max(abs(x) for x in left), max(abs(x) for x in right), 1e-6)
    gain = min(1.0, 0.88 / peak)

    with wave.open(out_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)

        frames = bytearray(NUM_SAMPLES * 4)
        for i in range(NUM_SAMPLES):
            l_val = math.tanh(left[i] * gain * 1.15) * 0.92
            r_val = math.tanh(right[i] * gain * 1.15) * 0.92
            li = int(clamp(l_val) * 32767.0)
            ri = int(clamp(r_val) * 32767.0)
            struct.pack_into("<hh", frames, i * 4, li, ri)
        wf.writeframes(frames)

    print(f"Wrote {out_path} ({os.path.getsize(out_path) / (1024*1024):.2f} MB)")


if __name__ == "__main__":
    main()

