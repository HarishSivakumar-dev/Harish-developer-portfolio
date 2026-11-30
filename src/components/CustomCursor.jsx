import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CustomCursor.css';

/**
 * Monochromatic adaptive oval cursor.
 * Uses difference blending across light (#C3C3C3 / #EFEEE9) and dark (#070707 / #131312) grounds,
 * expanding into a focal oval lens over portraits and interactive controls.
 */
export default function CustomCursor() {
  const cursorRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState('default');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced) {
      return undefined;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerSupport = () => {
      const fine = mq.matches;
      setEnabled(fine);
      document.documentElement.classList.toggle('has-oval-cursor', fine);
    };

    syncPointerSupport();
    mq.addEventListener('change', syncPointerSupport);

    return () => {
      mq.removeEventListener('change', syncPointerSupport);
      document.documentElement.classList.remove('has-oval-cursor');
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return undefined;

    const targetPos = { x: -100, y: -100 };
    const currentPos = { x: -100, y: -100 };
    let rafId = null;

    const resolveVariant = (node) => {
      if (!(node instanceof Element)) return 'default';
      if (node.closest('[data-cursor="zoom"]')) return 'zoom';
      if (node.closest('input, textarea, select')) return 'text';
      if (node.closest('a, button, [role="button"], [role="tab"], label')) return 'interactive';
      return 'default';
    };

    const onPointerMove = (e) => {
      targetPos.x = e.clientX;
      targetPos.y = e.clientY;
      if (currentPos.x < -50) {
        currentPos.x = e.clientX;
        currentPos.y = e.clientY;
      }
      setVisible(true);
      setVariant(resolveVariant(e.target));
    };

    const onPointerLeave = () => setVisible(false);
    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);

    const tick = () => {
      currentPos.x += (targetPos.x - currentPos.x) * 0.24;
      currentPos.y += (targetPos.y - currentPos.y) * 0.24;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.x}px, ${currentPos.y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={`oval-cursor is-${variant} ${visible ? 'is-visible' : ''} ${
        pressed ? 'is-pressed' : ''
      } no-print`}
      aria-hidden="true"
    >
      <div className="oval-cursor__body">
        <span className="oval-cursor__core" />
      </div>
    </div>
  );
}

