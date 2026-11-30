/*
 * Cursor kinematics & Bezier trajectory math adapted from:
 * gost1930/cursor-swarm-build (MIT License)
 * Copyright (c) 2026 Hadbi Mohamed (gost1930)
 */

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const lerp = (from, to, amount) => from + (to - from) * amount;

export const easeOutCubic = (t) => 1 - (1 - t) ** 3;

/** Minimum-jerk easing: natural hand-like acceleration and deceleration. */
export const minJerk = (t) => t * t * t * (t * (t * 6 - 15) + 10);

/**
 * Samples a cursor position along a curved quadratic Bezier keyframe track.
 */
export function sampleTrack(frames, progress) {
  const first = frames[0];
  const last = frames[frames.length - 1];
  if (!first || !last) return { x: 0, y: 0 };
  if (progress <= first.t) return { x: first.x, y: first.y };
  if (progress >= last.t) return { x: last.x, y: last.y };

  let nextIdx = frames.findIndex((f) => f.t > progress);
  if (nextIdx === -1) nextIdx = frames.length - 1;
  const from = frames[nextIdx - 1] ?? first;
  const to = frames[nextIdx] ?? last;

  const span = Math.max(to.t - from.t, 0.0001);
  const u = minJerk(clamp((progress - from.t) / span, 0, 1));
  const bend = from.bend ?? 0;

  const controlX = (from.x + to.x) / 2 - (to.y - from.y) * bend;
  const controlY = (from.y + to.y) / 2 + (to.x - from.x) * bend;
  const rest = 1 - u;

  return {
    x: rest * rest * from.x + 2 * rest * u * controlX + u * u * to.x,
    y: rest * rest * from.y + 2 * rest * u * controlY + u * u * to.y,
  };
}

/** Subtle organic micro-tremor so stationary cursors look alive. */
export const handTremor = (timeSeconds, seed) => ({
  x: (Math.sin(timeSeconds * 4.8 + seed * 7.1) + 0.55 * Math.sin(timeSeconds * 8.4 + seed * 3.3)) * 0.45,
  y: (Math.sin(timeSeconds * 4.2 + seed * 5.7) + 0.55 * Math.sin(timeSeconds * 7.9 + seed * 1.9)) * 0.45,
});

