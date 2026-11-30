import React, { useState } from 'react';
import './ArchitectureDiagramSVG.css';

export default function ArchitectureDiagramSVG({ diagram, orderStart = 4 }) {
  const [selectedNodeId, setSelectedNodeId] = useState(
    () => diagram.nodes[1]?.id || diagram.nodes[0]?.id
  );

  const selectedNode =
    diagram.nodes.find((n) => n.id === selectedNodeId) || diagram.nodes[0];

  return (
    <div
      className="arch-svg-box"
      data-swarm-node
      data-swarm-kind="frame"
      data-swarm-order={orderStart}
    >
      <div className="arch-svg-box__head">
        <span className="caption-3 arch-svg-box__title">{diagram.title}</span>
        <span className="caption-4 arch-svg-box__hint">Select node to trace</span>
      </div>

      <div
        className="arch-svg-canvas"
        data-swarm-node
        data-swarm-kind="connect"
        data-swarm-order={orderStart + 1}
      >
        <svg
          className="arch-svg-lines"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {diagram.edges.map(([fromId, toId]) => {
            const from = diagram.nodes.find((n) => n.id === fromId);
            const to = diagram.nodes.find((n) => n.id === toId);
            if (!from || !to) return null;
            const isLinked = fromId === selectedNodeId || toId === selectedNodeId;
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isLinked ? '#F3F2ED' : 'rgba(243, 242, 237, 0.22)'}
                strokeWidth={isLinked ? 0.55 : 0.32}
                strokeDasharray={isLinked ? '1.4 1.2' : undefined}
              />
            );
          })}
        </svg>

        {diagram.nodes.map((node) => {
          const isSelected = node.id === selectedNodeId;
          const isNeighbor = diagram.edges.some(
            ([a, b]) =>
              (a === selectedNodeId && b === node.id) ||
              (b === selectedNodeId && a === node.id)
          );

          return (
            <button
              key={node.id}
              type="button"
              className={`arch-svg-node ${isSelected ? 'is-selected' : ''} ${
                isNeighbor ? 'is-neighbor' : ''
              }`}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
              }}
              onMouseEnter={() => setSelectedNodeId(node.id)}
              onClick={() => setSelectedNodeId(node.id)}
            >
              <span className="caption-5 arch-svg-node__layer">{node.layer}</span>
              <span className="title-4 arch-svg-node__label">{node.label}</span>
            </button>
          );
        })}
      </div>

      <div className="arch-svg-inspector">
        <span className="title-4 arch-svg-inspector__title">{selectedNode.label}</span>
        <p className="body-6 arch-svg-inspector__info">{selectedNode.info}</p>
      </div>
    </div>
  );
}
