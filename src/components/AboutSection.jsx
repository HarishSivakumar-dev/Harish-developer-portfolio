import React, { useRef } from 'react';
import { ABOUT_CONTENT } from '../data/portfolioContent';
import profileImg from '../assets/profile.jpg';
import PortraitZoomFrame from './PortraitZoomFrame';
import { useSectionSwarm } from '../swarm/useSectionSwarm';
import './AboutSection.css';

export default function AboutSection() {
  const sectionRef = useRef(null);

  useSectionSwarm('about', sectionRef, {
    durationSec: 8.2,
    seed: 3,
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      data-surface="dark"
      className="canvas-section about-section"
      aria-labelledby="about-heading"
    >
      <div className="canvas-container">
        <div className="section-header-stack">
          <span
            className="caption-3 accent-secondary"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="0"
          >
            01 // Engineer Profile
          </span>
          <h2
            id="about-heading"
            className="heading-2"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            {ABOUT_CONTENT.heading}
          </h2>
          <p
            className="body-3"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="2"
          >
            {ABOUT_CONTENT.lead}
          </p>
        </div>

        <div className="about-editorial-grid">
          <div
            className="about-portrait-card"
            data-swarm-node
            data-swarm-kind="frame"
            data-swarm-order="3"
          >
            <PortraitZoomFrame
              src={profileImg}
              alt="Monochrome editorial portrait of Harish Sivakumar outdoors"
              className="about-portrait-frame"
              imgClassName="about-portrait-img"
              zoomScale={1.85}
              loading="lazy"
            />

            <div className="about-portrait-meta">
              <span className="title-4">Harish Sivakumar</span>
              <span className="caption-4">Salem · Erode, India</span>
            </div>
          </div>

          <div className="about-narrative-col">
            <div
              className="about-copy-card"
              data-swarm-node
              data-swarm-kind="type"
              data-swarm-order="4"
            >
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <p key={idx} className="body-3">
                  {text}
                </p>
              ))}

              <div className="about-facts-list">
                {ABOUT_CONTENT.labels.map((row) => (
                  <div key={row.key} className="about-fact-row">
                    <span className="caption-4">{row.key}</span>
                    <span className="body-5">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-pillars-grid">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                <article
                  key={pillar.title}
                  className="about-pillar-card"
                  data-swarm-node
                  data-swarm-kind="drag"
                  data-swarm-order={5 + idx}
                >
                  <span className="caption-4">0{idx + 1}</span>
                  <h3 className="title-2">{pillar.title}</h3>
                  <p className="body-6">{pillar.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
