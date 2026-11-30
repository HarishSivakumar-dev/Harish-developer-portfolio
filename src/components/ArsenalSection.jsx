import React, { useRef, useState } from 'react';
import { HERO_GRAPH, TECHNICAL_ARSENAL } from '../data/portfolioContent';
import { useSectionSwarm } from '../swarm/useSectionSwarm';
import './ArsenalSection.css';

export default function ArsenalSection() {
  const sectionRef = useRef(null);
  const [activeClusterId, setActiveClusterId] = useState('backend');
  const [selectedTech, setSelectedTech] = useState(TECHNICAL_ARSENAL[0].items[1]);
  const [activeNodeId, setActiveNodeId] = useState('core');

  useSectionSwarm('stack', sectionRef, {
    durationSec: 8.6,
    seed: 5,
  });

  const activeCluster =
    TECHNICAL_ARSENAL.find((c) => c.id === activeClusterId) || TECHNICAL_ARSENAL[0];
  const activeGraphNode =
    HERO_GRAPH.nodes.find((n) => n.id === activeNodeId) || HERO_GRAPH.nodes[0];

  return (
    <section
      id="stack"
      ref={sectionRef}
      data-surface="light"
      className="canvas-section arsenal-section"
      aria-labelledby="stack-heading"
    >
      <div className="canvas-container">
        <div className="section-header-stack">
          <span
            className="caption-3 accent-secondary"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="0"
          >
            02 // Technical Capabilities
          </span>
          <h2
            id="stack-heading"
            className="heading-2"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            Core stack across runtime layers
          </h2>
          <p
            className="body-3"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="2"
          >
            Select any domain tile or topology node to inspect how services, security gates, and persistence tiers work together.
          </p>
        </div>

        <div className="arsenal-layout-stack">
          <div
            className="arsenal-shell"
            data-swarm-node
            data-swarm-kind="frame"
            data-swarm-order="3"
          >
            <div className="arsenal-tabs" role="tablist" aria-label="Capability domains">
              {TECHNICAL_ARSENAL.map((cluster) => {
                const isSelected = cluster.id === activeClusterId;
                return (
                  <button
                    key={cluster.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`arsenal-tab button-sm ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      setActiveClusterId(cluster.id);
                      setSelectedTech(cluster.items[0]);
                    }}
                  >
                    <span
                      className={`arsenal-tab__dot ${isSelected ? 'is-selected' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{cluster.label}</span>
                    <span className="arsenal-tab__count caption-5">{cluster.items.length}</span>
                  </button>
                );
              })}
            </div>

            <div className="arsenal-workspace">
              <div className="arsenal-items-grid" role="tabpanel">
                {activeCluster.items.map((tech, idx) => {
                  const isTechActive = selectedTech?.name === tech.name;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      className={`arsenal-tile ${isTechActive ? 'is-selected' : ''}`}
                      data-swarm-node
                      data-swarm-kind="drag"
                      data-swarm-order={4 + idx}
                      onClick={() => setSelectedTech(tech)}
                    >
                      <div className="arsenal-tile__top">
                        <span className="title-3">{tech.name}</span>
                        <span className="caption-5">0{idx + 1}</span>
                      </div>
                      <p className="body-6">{tech.detail}</p>
                    </button>
                  );
                })}
              </div>

              <div
                className="arsenal-inspector"
                data-swarm-node
                data-swarm-kind="type"
                data-swarm-order="10"
              >
                <div className="arsenal-inspector__head">
                  <span className="caption-3 accent-secondary">Active Domain: {activeCluster.label}</span>
                  <span className="caption-4">Verified Production Stack</span>
                </div>
                <div className="arsenal-inspector__detail">
                  <span className="heading-6">{selectedTech?.name}</span>
                  <p className="body-3">{selectedTech?.detail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contrasting Dark Graphite System Orchestration Map */}
          <div
            className="topology-card"
            data-swarm-node
            data-swarm-kind="connect"
            data-swarm-order="11"
          >
            <div className="topology-card__head">
              <span className="caption-3 topology-card__title">Runtime System Topology</span>
              <span className="caption-4 topology-card__hint">Select node to inspect</span>
            </div>

            <div className="topology-stage">
              <svg className="topology-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                {HERO_GRAPH.edges.map(([fromId, toId], idx) => {
                  const a = HERO_GRAPH.nodes.find((n) => n.id === fromId);
                  const b = HERO_GRAPH.nodes.find((n) => n.id === toId);
                  if (!a || !b) return null;
                  const isLit = fromId === activeNodeId || toId === activeNodeId;
                  return (
                    <g key={`${fromId}-${toId}`}>
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={isLit ? '#F3F2ED' : 'rgba(243, 242, 237, 0.2)'}
                        strokeWidth={isLit ? '0.6' : '0.32'}
                        strokeDasharray="1.8 1.8"
                      />
                      <circle r="0.9" fill={isLit ? '#FFFFFF' : '#8E8E89'}>
                        <animateMotion
                          dur={`${2.6 + (idx % 3) * 0.65}s`}
                          repeatCount="indefinite"
                          path={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
                        />
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {HERO_GRAPH.nodes.map((node) => {
                const selected = node.id === activeNodeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`topology-node ${selected ? 'is-selected' : ''}`}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    onClick={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                  >
                    <span className="topology-node__tag caption-5">{node.tag}</span>
                    <span className="topology-node__label button-sm">{node.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="topology-inspector">
              <div className="topology-inspector__row">
                <span className="title-4 topology-inspector__title">{activeGraphNode.label}</span>
                <span className="caption-4 topology-inspector__tag">{activeGraphNode.tag}</span>
              </div>
              <p className="body-6 topology-inspector__detail">{activeGraphNode.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
