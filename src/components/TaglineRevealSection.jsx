import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TAGLINE_COPY } from '../data/portfolioContent';
import { useSectionSwarm } from '../swarm/useSectionSwarm';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './TaglineRevealSection.css';

/**
 * B11 Mandatory Tagline Reveal Section:
 * Words start muted (~28% opacity) and illuminate word by word in reading order
 * as the block scrolls across the viewport trigger zone, after the cursor swarm constructs it.
 */
export default function TaglineRevealSection() {
  const sectionRef = useRef(null);
  const blockRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useSectionSwarm('tagline', sectionRef, {
    durationSec: 6.4,
    seed: 6,
  });

  const words = useMemo(() => {
    const tokens = [];
    TAGLINE_COPY.lines.forEach((line, lineIdx) => {
      line.split(' ').forEach((word, wordIdx) => {
        tokens.push({
          key: `${lineIdx}-${wordIdx}`,
          word,
          isLastInLine: wordIdx === line.split(' ').length - 1,
        });
      });
    });
    return tokens;
  }, []);

  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      return undefined;
    }

    let rafId = null;

    const measureWords = () => {
      rafId = null;
      const el = blockRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.78;
      const endY = vh * 0.28;
      const rawProgress = (startY - rect.top) / Math.max(1, startY - endY + rect.height * 0.45);
      const clamped = Math.max(0, Math.min(1, rawProgress));
      const nextLit = Math.round(clamped * words.length);
      setLitCount((prev) => (prev === nextLit ? prev : nextLit));
    };

    const scheduleMeasure = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(measureWords);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          scheduleMeasure();
        }
      },
      { threshold: [0, 0.2, 0.5, 0.8, 1] }
    );

    if (blockRef.current) {
      observer.observe(blockRef.current);
    }

    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    scheduleMeasure();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleMeasure);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, words.length]);

  return (
    <section
      id="tagline"
      ref={sectionRef}
      data-surface="dark"
      className="canvas-section tagline-section"
      aria-label="Engineering Thesis"
    >
      <div className="canvas-container">
        <div ref={blockRef} className="tagline-frame">
          <span
            className="caption-3 accent-secondary"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="0"
          >
            {TAGLINE_COPY.eyebrow}
          </span>

          <p
            className="tagline-display heading-2"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            {words.map((item, index) => {
              const isLit = prefersReduced || index < litCount;
              return (
                <React.Fragment key={item.key}>
                  <span className={`tagline-word ${isLit ? 'is-lit' : ''}`}>
                    {item.word}
                  </span>
                  {item.isLastInLine ? <br /> : ' '}
                </React.Fragment>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
