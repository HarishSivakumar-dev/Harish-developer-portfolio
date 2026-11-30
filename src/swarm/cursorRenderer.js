/*
 * Canvas 2D Monochromatic Collaborative Cursor & Construction Guide Renderer
 * Adapted from gost1930/cursor-swarm-build (MIT License)
 * Copyright (c) 2026 Hadbi Mohamed (gost1930)
 */

import { clamp, easeOutCubic, handTremor, lerp, minJerk, sampleTrack } from './cursorGeometry';

function traceRoundedRect(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function getCursorColors(agent, isLightSurface) {
  if (isLightSurface) {
    return {
      fill: agent.lightTone || '#111110',
      stroke: '#F8F8F5',
      badgeBg: '#121211',
      badgeText: '#F3F2ED',
      badgeBorder: '#333330',
      guide: '#2E2E2C',
    };
  }
  return {
    fill: agent.tone || '#F3F2ED',
    stroke: '#070707',
    badgeBg: '#121212',
    badgeText: '#F3F2ED',
    badgeBorder: '#454542',
    guide: '#C8C7C2',
  };
}

function drawArrowPointer(ctx, x, y, colors, lean = 0, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 16.5);
  ctx.lineTo(4.4, 12.6);
  ctx.lineTo(7.6, 19.4);
  ctx.lineTo(10.8, 17.9);
  ctx.lineTo(7.6, 11.2);
  ctx.lineTo(13.1, 11);
  ctx.closePath();

  ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 1.5;
  ctx.fillStyle = colors.fill;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = colors.stroke;
  ctx.stroke();
  ctx.restore();
}

function drawAgentTag(ctx, name, x, y, colors, compact = false) {
  ctx.save();
  ctx.font = compact
    ? '500 10px "Geist Mono", monospace'
    : '500 10.5px "Geist Mono", monospace';
  const metrics = ctx.measureText(name);
  const padX = 7;
  const h = 19;
  const w = metrics.width + padX * 2;

  ctx.fillStyle = colors.badgeBg;
  ctx.strokeStyle = colors.badgeBorder;
  ctx.lineWidth = 1;
  traceRoundedRect(ctx, x, y, w, h, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = colors.badgeText;
  ctx.textBaseline = 'middle';
  ctx.fillText(name, x + padX, y + h / 2 + 0.5);
  ctx.restore();
}

function drawSelectionFrame(ctx, box, colors, localT, scrollY) {
  const top = box.y - scrollY;
  const dragP = minJerk(clamp(localT / 0.65, 0, 1));
  const w = box.w * dragP;
  const h = box.h * dragP;
  const fade = localT > 0.82 ? clamp((1 - localT) / 0.18, 0, 1) : 1;

  ctx.save();
  ctx.globalAlpha = fade;

  // Fine monochromatic alignment snap guides
  ctx.strokeStyle = colors.guide;
  ctx.globalAlpha = fade * 0.26;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(box.x, top - 28);
  ctx.lineTo(box.x, top + h + 28);
  ctx.moveTo(box.x - 28, top);
  ctx.lineTo(box.x + w + 28, top);
  ctx.stroke();
  ctx.setLineDash([]);

  // Restrained grayscale marquee wash
  ctx.globalAlpha = fade * 0.045;
  ctx.fillStyle = colors.guide;
  ctx.fillRect(box.x, top, w, h);

  ctx.globalAlpha = fade * 0.78;
  ctx.strokeStyle = colors.guide;
  ctx.lineWidth = 1;
  ctx.strokeRect(box.x, top, w, h);

  // Corner registration handles
  const hs = 4;
  ctx.fillStyle = colors.stroke;
  const corners = [
    [box.x, top],
    [box.x + w, top],
    [box.x, top + h],
    [box.x + w, top + h],
  ];
  corners.forEach(([cx, cy]) => {
    ctx.fillRect(cx - hs / 2, cy - hs / 2, hs, hs);
    ctx.strokeRect(cx - hs / 2, cy - hs / 2, hs, hs);
  });

  // Compact grayscale dimension badge
  if (w > 54) {
    const label = `${Math.round(w)}×${Math.round(h)}`;
    ctx.font = '500 9.5px "Geist Mono", monospace';
    const tw = ctx.measureText(label).width + 10;
    ctx.fillStyle = colors.badgeBg;
    ctx.strokeStyle = colors.badgeBorder;
    ctx.lineWidth = 1;
    const badgeY = Math.max(4, top - 18);
    ctx.fillRect(box.x, badgeY, tw, 15);
    ctx.strokeRect(box.x, badgeY, tw, 15);
    ctx.fillStyle = colors.badgeText;
    ctx.textBaseline = 'middle';
    ctx.fillText(label, box.x + 5, badgeY + 7.5);
  }

  ctx.restore();
}

function drawTypingCaret(ctx, box, colors, localT, scrollY) {
  const top = box.y - scrollY;
  const typeP = clamp(localT / 0.82, 0, 1);
  const fade = localT > 0.85 ? clamp((1 - localT) / 0.15, 0, 1) : 1;
  const caretX = box.x + Math.min(box.w, box.w * typeP);

  ctx.save();
  ctx.globalAlpha = fade * 0.25;
  ctx.strokeStyle = colors.guide;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(box.x, top + box.h);
  ctx.lineTo(caretX, top + box.h);
  ctx.stroke();

  ctx.globalAlpha = fade * 0.9;
  ctx.strokeStyle = colors.fill;
  ctx.lineWidth = 1.75;
  ctx.beginPath();
  ctx.moveTo(caretX, top + 2);
  ctx.lineTo(caretX, top + box.h - 2);
  ctx.stroke();
  ctx.restore();
}

function drawDragGuide(ctx, box, colors, localT, scrollY) {
  const top = box.y - scrollY;
  const moveP = minJerk(clamp(localT / 0.78, 0, 1));
  const fade = localT > 0.82 ? clamp((1 - localT) / 0.18, 0, 1) : 1;
  const startX = box.x + 24;
  const startY = top + 16;
  const curX = lerp(startX, box.x, moveP);
  const curY = lerp(startY, top, moveP);

  ctx.save();
  ctx.globalAlpha = fade * 0.5;
  ctx.strokeStyle = colors.guide;
  ctx.setLineDash([3, 3]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(curX, curY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeRect(curX, curY, box.w, box.h);
  ctx.restore();
}

function drawConnectionTrace(ctx, box, colors, localT, scrollY) {
  const top = box.y - scrollY;
  const traceP = easeOutCubic(clamp(localT / 0.82, 0, 1));
  const fade = localT > 0.85 ? clamp((1 - localT) / 0.15, 0, 1) : 1;

  const x1 = box.x;
  const y1 = top + box.h / 2;
  const x2 = box.x + box.w * traceP;
  const y2 = top + box.h / 2;

  ctx.save();
  ctx.globalAlpha = fade * 0.7;
  ctx.strokeStyle = colors.guide;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.fillStyle = colors.fill;
  ctx.beginPath();
  ctx.arc(x2, y2, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawClickRipple(ctx, x, y, colors, ageProgress) {
  if (ageProgress < 0 || ageProgress > 0.35) return;
  const p = ageProgress / 0.35;
  ctx.save();
  ctx.globalAlpha = (1 - p) * 0.6;
  ctx.strokeStyle = colors.guide;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(x, y, 4 + p * 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Renders all active section construction tasks and collaborative cursors onto the overlay canvas
 * using monochromatic high-contrast tones adapted to each section's light or dark surface.
 */
export function renderSwarmCanvas(ctx, viewport, scrollY, timeSec, activePlans, compactMode) {
  ctx.clearRect(0, 0, viewport.w, viewport.h);

  activePlans.forEach((plan) => {
    const p = plan.progress;
    if (p <= 0.005 || p >= 0.995) return;

    const isLight = plan.surface === 'light';
    const fadeOut = p > 0.88 ? clamp((1 - p) / 0.12, 0, 1) : clamp(p / 0.08, 0, 1);

    plan.tasks.forEach((task) => {
      if (p < task.start || p > task.end + 0.12) return;
      const localT = clamp((p - task.start) / Math.max(task.end - task.start, 0.01), 0, 1);
      const top = task.box.y - scrollY;
      if (top > viewport.h + 140 || top + task.box.h < -140) return;

      const colors = getCursorColors(task.agent, isLight);

      if (task.kind === 'frame') {
        drawSelectionFrame(ctx, task.box, colors, localT, scrollY);
      } else if (task.kind === 'type') {
        drawTypingCaret(ctx, task.box, colors, localT, scrollY);
      } else if (task.kind === 'drag') {
        drawDragGuide(ctx, task.box, colors, localT, scrollY);
      } else if (task.kind === 'connect') {
        drawConnectionTrace(ctx, task.box, colors, localT, scrollY);
      }

      drawClickRipple(ctx, task.box.x, top, colors, localT);
    });

    plan.tracks.forEach((track, idx) => {
      if (compactMode && idx >= 3) return;

      const pos = sampleTrack(track.frames, p);
      const prev = sampleTrack(track.frames, Math.max(0, p - 0.02));
      const shake = handTremor(timeSec, idx + plan.seed);
      const x = pos.x + shake.x;
      const y = pos.y + shake.y - scrollY;

      if (y < -48 || y > viewport.h + 48) return;

      const colors = getCursorColors(track.agent, isLight);
      const lean = clamp((pos.x - prev.x) / 140, -0.22, 0.22);
      ctx.save();
      ctx.globalAlpha = fadeOut;
      drawArrowPointer(ctx, x, y, colors, lean, compactMode ? 0.9 : 1);
      drawAgentTag(ctx, track.agent.id, x + 13, y + 18, colors, compactMode);
      ctx.restore();
    });
  });
}
