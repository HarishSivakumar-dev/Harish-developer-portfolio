import React, { useRef, useState } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { FAQ_ITEMS } from '../data/portfolioContent';
import { useSectionSwarm } from '../swarm/useSectionSwarm';
import { swarmOrchestrator } from '../swarm/SwarmOrchestrator';
import { ScrollTrigger } from '../utils/smoothScroll';
import './FaqSection.css';

export default function FaqSection() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  useSectionSwarm('faq', sectionRef, {
    durationSec: 7.4,
    seed: 10,
  });

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
    setTimeout(() => {
      swarmOrchestrator.measureAll();
      ScrollTrigger.refresh();
    }, 60);
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      data-surface="light"
      className="canvas-section faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="canvas-container">
        <div className="section-header-stack">
          <span
            className="caption-3 accent-secondary"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="0"
          >
            05 // Technical Clarifications
          </span>
          <h2
            id="faq-heading"
            className="heading-2"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            Questions for hiring and freelance teams
          </h2>
          <p
            className="body-3"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="2"
          >
            Direct answers covering engineering trade offs, security practices, deployment workflow, and current availability.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
                data-swarm-node
                data-swarm-kind="frame"
                data-swarm-order={3 + idx}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(idx)}
                >
                  <span className="title-2 faq-trigger__q">{item.q}</span>
                  <CaretDown
                    size={18}
                    weight="regular"
                    className={`faq-trigger__icon ${isOpen ? 'is-open' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="faq-answer">
                    <p className="body-3">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
