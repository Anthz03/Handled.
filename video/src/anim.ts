import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./theme";

export const sec = (s: number) => Math.round(s * FPS);
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IN = Easing.bezier(0.55, 0, 0.75, 0.2);

// Springy pop-in starting at frame `at`. Returns 0 → 1 with a little overshoot.
export const popIn = (frame: number, at: number, opts: { damping?: number; stiffness?: number; mass?: number } = {}) =>
  spring({ frame: frame - at, fps: FPS, config: { damping: opts.damping ?? 11, stiffness: opts.stiffness ?? 170, mass: opts.mass ?? 0.7 } });

// Eased 0 → 1 over [at, at + dur]
export const ease = (frame: number, at: number, dur: number, easing = EASE) =>
  interpolate(frame, [at, at + dur], [0, 1], { ...clamp, easing });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Decaying camera shake triggered at frame `at`
export const shake = (frame: number, at: number, amp = 18, len = 14) => {
  const t = frame - at;
  if (t < 0 || t > len) return { x: 0, y: 0 };
  const k = (1 - t / len) * amp;
  return { x: Math.sin(t * 2.7) * k, y: Math.cos(t * 3.3) * k * 0.7 };
};
