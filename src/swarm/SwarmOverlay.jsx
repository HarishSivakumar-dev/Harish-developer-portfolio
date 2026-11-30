import React, { useEffect, useRef } from 'react';
import { renderSwarmCanvas } from './cursorRenderer';
import { swarmOrchestrator } from './SwarmOrchestrator';
import { ScrollTrigger, getLenisScrollY } from '../utils/smoothScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './SwarmOverlay.css';

export default function SwarmOverlay() {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updateEnv = () => {
      swarmOrchestrator.setEnvironment({
        reducedMotion: prefersReduced,
        compactMode: window.innerWidth < 768,
      });
      swarmOrchestrator.measureAll();
      ScrollTrigger.refresh();
    };
    updateEnv();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        swarmOrchestrator.measureAll();
        ScrollTrigger.refresh();
      });
    }

    window.addEventListener('resize', updateEnv, { passive: true });

    let frameId;
    const fitCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return { ctx, w, h };
    };

    const tick = (now) => {
      swarmOrchestrator.step(now);
      const fitted = fitCanvas();
      if (fitted?.ctx) {
        const plans = swarmOrchestrator.getActivePlans();
        renderSwarmCanvas(
          fitted.ctx,
          { w: fitted.w, h: fitted.h },
          getLenisScrollY(),
          now / 1000,
          plans,
          window.innerWidth < 768
        );
      }
      frameId = requestAnimationFrame(tick);
    };

    if (!prefersReduced) {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('resize', updateEnv);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [prefersReduced]);

  return <canvas ref={canvasRef} className="swarm-canvas-overlay no-print" aria-hidden="true" />;
}
