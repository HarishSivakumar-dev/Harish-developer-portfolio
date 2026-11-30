import React, { useRef, useState } from 'react';
import { ArrowUpRight, CaretDown, CaretUp } from '@phosphor-icons/react';
import { PROJECTS_DATA } from '../data/portfolioContent';
import { useSectionSwarm } from '../swarm/useSectionSwarm';
import { swarmOrchestrator } from '../swarm/SwarmOrchestrator';
import { ScrollTrigger } from '../utils/smoothScroll';
import ArchitectureDiagramSVG from './ArchitectureDiagramSVG';
import './ProjectsSection.css';

function ProjectUnit({ project }) {
  const unitRef = useRef(null);
  const [decisionsOpen, setDecisionsOpen] = useState(project.layout === 'flagship');

  useSectionSwarm(`project-${project.id}`, unitRef, {
    durationSec: project.layout === 'flagship' ? 9.2 : 8.0,
    seed: Number(project.index) * 2 + 4,
  });

  const handleToggleDecisions = () => {
    setDecisionsOpen((prev) => !prev);
    setTimeout(() => {
      swarmOrchestrator.measureAll();
      ScrollTrigger.refresh();
    }, 60);
  };

  return (
    <article
      ref={unitRef}
      data-surface="light"
      className={`project-unit project-unit--${project.layout}`}
      aria-labelledby={`proj-title-${project.id}`}
    >
      <div
        className="project-unit__meta"
        data-swarm-node
        data-swarm-kind="frame"
        data-swarm-order="0"
      >
        <div className="project-unit__meta-left">
          <span className="caption-3">{project.index}</span>
          <span className="caption-4">{project.subtitle}</span>
        </div>
        <div className="project-unit__meta-right">
          <span className="caption-4">{project.period}</span>
          <span
            className={`project-status-badge caption-3 ${
              project.status === 'Implemented' ? 'is-live' : 'is-spec'
            }`}
          >
            {project.status}
          </span>
        </div>
      </div>

      <div className="project-unit__grid">
        <div className="project-unit__copy">
          <h3
            id={`proj-title-${project.id}`}
            className="heading-3"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            {project.name}
          </h3>

          <p
            className="body-3"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="2"
          >
            {project.description}
          </p>

          <div
            className="project-metrics-row"
            data-swarm-node
            data-swarm-kind="drag"
            data-swarm-order="3"
          >
            {project.metrics.map((metric) => (
              <span key={metric} className="project-metric-pill caption-3">
                {metric}
              </span>
            ))}
          </div>

          <div
            className="project-problem-solution"
            data-swarm-node
            data-swarm-kind="frame"
            data-swarm-order="4"
          >
            <div className="project-ps-card">
              <span className="caption-3">Challenge</span>
              <p className="body-6">{project.problem}</p>
            </div>
            <div className="project-ps-card">
              <span className="caption-3 accent-secondary">Architecture</span>
              <p className="body-6">{project.solution}</p>
            </div>
          </div>

          <div
            className="project-decisions-box"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="5"
          >
            <button
              type="button"
              className="project-decisions-btn button-sm"
              aria-expanded={decisionsOpen}
              onClick={handleToggleDecisions}
            >
              <span>Engineering decisions ({project.engineeringDecisions.length})</span>
              {decisionsOpen ? (
                <CaretUp size={16} weight="regular" aria-hidden="true" />
              ) : (
                <CaretDown size={16} weight="regular" aria-hidden="true" />
              )}
            </button>

            {decisionsOpen && (
              <ul className="project-decisions-list">
                {project.engineeringDecisions.map((item) => (
                  <li key={item} className="body-6">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div
            className="project-unit__footer"
            data-swarm-node
            data-swarm-kind="drag"
            data-swarm-order="6"
          >
            <div className="project-stack-list">
              {project.stack.map((tech) => (
                <span key={tech} className="project-stack-chip caption-4">
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="swarm-btn swarm-btn--primary button-sm"
            >
              <span>Source repository</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="project-unit__diagram">
          <ArchitectureDiagramSVG diagram={project.diagram} orderStart={6} />
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const headerRef = useRef(null);

  useSectionSwarm('projects-header', headerRef, {
    durationSec: 5.8,
    seed: 7,
  });

  return (
    <section
      id="projects"
      data-surface="light"
      className="canvas-section projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="canvas-container">
        <div ref={headerRef} data-surface="light" className="section-header-stack">
          <span
            className="caption-3 accent-secondary"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="0"
          >
            03 // Engineered Systems
          </span>
          <h2
            id="projects-heading"
            className="heading-2"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            Production architectures and system specs
          </h2>
          <p
            className="body-3"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="2"
          >
            Four backend systems arranged with honest engineering boundaries, verified benchmarks, and interactive service diagrams.
          </p>
        </div>

        <div className="projects-list">
          {PROJECTS_DATA.map((project) => (
            <ProjectUnit key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
