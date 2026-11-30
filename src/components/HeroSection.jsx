import React, { useRef } from 'react';
import { ArrowDown, GitBranch } from '@phosphor-icons/react';
import { PROFILE_META } from '../data/portfolioContent';
import profileImg from '../assets/profile.jpg';
import PortraitZoomFrame from './PortraitZoomFrame';
import { useSectionSwarm } from '../swarm/useSectionSwarm';
import { scrollToSectionId } from '../utils/smoothScroll';
import './HeroSection.css';

export default function HeroSection() {
  const sectionRef = useRef(null);

  useSectionSwarm('hero', sectionRef, {
    durationSec: 8.4,
    seed: 1,
    autoTrigger: true,
  });

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-surface="light"
      className="hero-section"
      aria-label="Introduction"
    >
      <div className="canvas-container hero-canvas">
        {/* Top Left/Right Asymmetric Identity Row */}
        <div className="hero-top-meta">
          <div
            className="hero-identity-left"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="0"
          >
            <div className="hero-nameplate heading-4">HARISH SIVAKUMAR</div>
            <span className="hero-badge caption-3">{PROFILE_META.roleTitle}</span>
          </div>

          <div
            className="hero-identity-right"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            <span className="hero-location caption-4">{PROFILE_META.location}</span>
            <span className="hero-availability caption-2">Backend · Microservices · Cloud</span>
          </div>
        </div>

        {/* Lower Screen Grid: Left Display Title | Center-Bottom Portrait | Right Narrative & CTA */}
        <div className="hero-asymmetric-stage">
          <div className="hero-col-left">
            <h1
              className="hero-headline heading-2"
              data-swarm-node
              data-swarm-kind="type"
              data-swarm-order="2"
            >
              {PROFILE_META.heroLines.map((line) => (
                <span key={line} className="hero-headline__line">
                  {line}
                </span>
              ))}
            </h1>

            <div
              className="hero-proof-row"
              data-swarm-node
              data-swarm-kind="type"
              data-swarm-order="3"
            >
              <GitBranch size={16} weight="regular" aria-hidden="true" />
              <span className="caption-2">{PROFILE_META.heroProof}</span>
            </div>
          </div>

          <figure
            className="hero-center-portrait"
            data-swarm-node
            data-swarm-kind="frame"
            data-swarm-order="4"
          >
            <PortraitZoomFrame
              src={profileImg}
              alt="Harish Sivakumar monochrome studio portrait"
              className="hero-center-portrait__zoom"
              imgClassName="hero-center-portrait__img"
              zoomScale={1.85}
            />
          </figure>

          <div className="hero-col-right">
            <p
              className="hero-subheadline body-3"
              data-swarm-node
              data-swarm-kind="type"
              data-swarm-order="5"
            >
              I engineer predictable Java and Spring Boot backends across Nginx gateways, stateless security boundaries, Redis state caches, and Kafka streams.
            </p>

            <div
              className="hero-cta-wrap"
              data-swarm-node
              data-swarm-kind="drag"
              data-swarm-order="6"
            >
              <a
                href="#projects"
                className="swarm-btn swarm-btn--primary button-md"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSectionId('projects');
                }}
              >
                <span>Inspect system builds</span>
                <ArrowDown size={16} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
