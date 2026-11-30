import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './PortraitZoomFrame.css';

const LENS_WIDTH = 132;
const LENS_HEIGHT = 132;

/**
 * Localized cursor-following optical oval loupe.
 * Keeps the underlying portrait completely still while magnifying only the
 * region inside the monochrome oval lens anchored at the cursor position.
 */
export default function PortraitZoomFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  zoomScale = 1.85,
  loading,
}) {
  const frameRef = useRef(null);
  const lensRef = useRef(null);
  const zoomImgRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [isActive, setIsActive] = useState(false);

  const stateRef = useRef({
    active: false,
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    w: 0,
    h: 0,
  });

  useEffect(() => {
    if (prefersReduced) return undefined;

    let rafId = null;

    const tick = () => {
      const s = stateRef.current;
      if (s.active && lensRef.current && zoomImgRef.current && s.w > 0 && s.h > 0) {
        s.curX += (s.targetX - s.curX) * 0.28;
        s.curY += (s.targetY - s.curY) * 0.28;

        lensRef.current.style.transform = `translate3d(${s.curX - LENS_WIDTH / 2}px, ${
          s.curY - LENS_HEIGHT / 2
        }px, 0)`;

        zoomImgRef.current.style.width = `${s.w}px`;
        zoomImgRef.current.style.height = `${s.h}px`;
        zoomImgRef.current.style.transform = `translate3d(${
          LENS_WIDTH / 2 - s.curX * zoomScale
        }px, ${LENS_HEIGHT / 2 - s.curY * zoomScale}px, 0) scale(${zoomScale})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, zoomScale]);

  const updatePointerTarget = (e, snap = false) => {
    if (prefersReduced || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

    const s = stateRef.current;
    s.w = rect.width;
    s.h = rect.height;
    s.targetX = x;
    s.targetY = y;
    if (snap || !s.active) {
      s.curX = x;
      s.curY = y;
    }
    s.active = true;
    if (!isActive) setIsActive(true);
  };

  const handlePointerLeave = () => {
    stateRef.current.active = false;
    setIsActive(false);
  };

  return (
    <div
      ref={frameRef}
      data-cursor="zoom"
      className={`portrait-loupe-host ${className}`}
      onPointerEnter={(e) => updatePointerTarget(e, true)}
      onPointerMove={(e) => updatePointerTarget(e, false)}
      onPointerLeave={handlePointerLeave}
    >
      <img src={src} alt={alt} loading={loading} className={imgClassName} />

      {!prefersReduced && (
        <div
          ref={lensRef}
          className={`portrait-loupe-lens ${isActive ? 'is-active' : ''}`}
          style={{ width: `${LENS_WIDTH}px`, height: `${LENS_HEIGHT}px` }}
          aria-hidden="true"
        >
          <img
            ref={zoomImgRef}
            src={src}
            alt=""
            className={`portrait-loupe-zoom-img ${imgClassName}`}
          />
          <span className="portrait-loupe-rim" />
        </div>
      )}
    </div>
  );
}
