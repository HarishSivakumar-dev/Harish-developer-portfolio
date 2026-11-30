import React, { useRef } from 'react';
import { Certificate } from '@phosphor-icons/react';
import { CERTIFICATIONS_LIST, EXPERIENCE_TIMELINE } from '../data/portfolioContent';
import { useSectionSwarm } from '../swarm/useSectionSwarm';
import './ExperienceSection.css';

export default function ExperienceSection() {
  const sectionRef = useRef(null);

  useSectionSwarm('experience', sectionRef, {
    durationSec: 8.6,
    seed: 9,
  });

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-surface="graphite"
      className="canvas-section experience-section"
      aria-labelledby="experience-heading"
    >
      <div className="canvas-container">
        <div className="section-header-stack">
          <span
            className="caption-3 accent-secondary"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="0"
          >
            04 // Execution Timeline
          </span>
          <h2
            id="experience-heading"
            className="heading-2"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            Experience, research, and academics
          </h2>
          <p
            className="body-3"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="2"
          >
            Chronological log of freelance backend engineering work, research awards, technical competitions, and university coursework.
          </p>
        </div>

        <div className="experience-layout">
          <div className="experience-timeline-grid">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <article
                key={item.commit}
                className="experience-card"
                data-swarm-node
                data-swarm-kind="drag"
                data-swarm-order={3 + idx}
              >
                <div className="experience-card__top">
                  <span className="experience-card__status caption-3">{item.status}</span>
                  <span className="caption-4">{item.period}</span>
                </div>
                <h3 className="title-2">{item.title}</h3>
                <span className="caption-1">{item.org}</span>
                <p className="body-6">{item.summary}</p>
              </article>
            ))}
          </div>

          <div
            className="experience-certs-panel"
            data-swarm-node
            data-swarm-kind="frame"
            data-swarm-order="12"
          >
            <div className="experience-certs-head">
              <Certificate size={18} weight="regular" className="accent-primary" aria-hidden="true" />
              <span className="title-3">Verified Credentials</span>
            </div>

            <div className="experience-certs-grid">
              {CERTIFICATIONS_LIST.map((cert) => (
                <div key={cert.title} className="experience-cert-card">
                  <span className="title-4">{cert.title}</span>
                  <span className="caption-2">{cert.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
