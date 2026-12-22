import { useMemo, useState } from 'react';
import worldData from '../data/worldDots.json';
import './GlobalPresenceMap.css';

function buildArcPath(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);
  const midX = (from.x + to.x) / 2;
  const lift = Math.min(130, Math.max(26, dist * 0.26));
  const midY = (from.y + to.y) / 2 - lift;
  return `M ${from.x} ${from.y} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${to.x} ${to.y}`;
}

export default function GlobalPresenceMap({ compact = false, showHeader = true }) {
  const [activeId, setActiveId] = useState(null);

  const hub = useMemo(() => worldData.nodes.find((n) => n.isHub), []);
  const clients = useMemo(() => worldData.nodes.filter((n) => !n.isHub), []);
  const activeNode = useMemo(
    () => worldData.nodes.find((n) => n.id === activeId) || null,
    [activeId]
  );

  const arcs = useMemo(
    () =>
      clients.map((node, i) => ({
        id: node.id,
        d: buildArcPath(hub, node),
        delay: `${(i * 0.43).toFixed(2)}s`,
      })),
    [hub, clients]
  );

  return (
    <section
      className={`gpm-section${compact ? ' gpm-compact' : ''}`}
      aria-label="Global client presence map"
    >
      {showHeader && (
        <div className="gpm-header">
          <div>
            <p className="gpm-eyebrow">Global Presence</p>
            <h2 className="gpm-title">Engineered in India. Trusted worldwide.</h2>
          </div>
          <div className="gpm-badges">
            <span className="gpm-badge">
              <span className="gpm-dot-orange" />
              HQ: India
            </span>
            <span className="gpm-badge">
              <span className="gpm-dot-cyan" />
              10 Client Countries
            </span>
          </div>
        </div>
      )}

      <div className="gpm-card">
        {activeNode && (
          <div className="gpm-tooltip" role="status">
            <div className="gpm-tooltip-top">
              <span className="gpm-tooltip-name">{activeNode.name}</span>
              <span className="gpm-tooltip-tag">{activeNode.isHub ? 'HQ' : 'Client'}</span>
            </div>
            <div className="gpm-tooltip-meta">
              {activeNode.region} • {activeNode.tz}
            </div>
          </div>
        )}

        <svg
          className="gpm-svg"
          viewBox={`0 0 ${worldData.width} ${worldData.height}`}
          role="img"
          aria-label="World map showing India connected to Canada, USA, UK, Germany, Switzerland, Saudi Arabia, UAE, Japan, Singapore, and Australia"
        >
          <defs>
            <radialGradient id="gpmHubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff7a00" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#ff5a14" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#ff5a14" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gpmNodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a8ebff" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <pattern id="gpmGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="rgba(148, 197, 255, 0.045)"
                strokeWidth="1"
              />
            </pattern>
            <filter id="gpmSoftGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width={worldData.width} height={worldData.height} fill="url(#gpmGrid)" />

          {/* Dotted world landmass */}
          <g opacity="0.88">
            {worldData.dots.map(([x, y], idx) => (
              <circle key={idx} cx={x} cy={y} r="1.95" fill="#2d5b92" />
            ))}
          </g>

          {/* Subtle curved arcs from India to 10 countries */}
          <g>
            {arcs.map((arc) => {
              const isActive = activeId === arc.id;
              const isDim = activeId && activeId !== 'IN' && !isActive;
              return (
                <g key={arc.id}>
                  <path
                    d={arc.d}
                    className={`gpm-arc-base${isActive ? ' is-active' : ''}${isDim ? ' is-dim' : ''}`}
                  />
                  <path
                    d={arc.d}
                    className={`gpm-arc-flow${isActive ? ' is-active' : ''}${isDim ? ' is-dim' : ''}`}
                    style={{ animationDelay: arc.delay }}
                  />
                </g>
              );
            })}
          </g>

          {/* Client country pins */}
          {clients.map((node) => {
            const isActive = activeId === node.id;
            return (
              <g
                key={node.id}
                className="gpm-node"
                onMouseEnter={() => setActiveId(node.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => setActiveId(activeId === node.id ? null : node.id)}
              >
                <circle cx={node.x} cy={node.y} r={isActive ? 17 : 13} fill="url(#gpmNodeGlow)" />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 5.6 : 4.2}
                  fill={isActive ? '#ff9c42' : '#e0f7ff'}
                  stroke={isActive ? '#ff7a00' : '#38bdf8'}
                  strokeWidth="2"
                  filter="url(#gpmSoftGlow)"
                />
                <text
                  x={node.x + node.lx}
                  y={node.y + node.ly}
                  textAnchor={node.anchor}
                  className={`gpm-label${isActive ? ' is-active' : ''}`}
                >
                  {node.name}
                </text>
              </g>
            );
          })}

          {/* India HQ Hub */}
          {hub && (
            <g
              className="gpm-node"
              onMouseEnter={() => setActiveId(hub.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(activeId === hub.id ? null : hub.id)}
            >
              <circle cx={hub.x} cy={hub.y} r="30" fill="url(#gpmHubGlow)" />
              <circle
                cx={hub.x}
                cy={hub.y}
                r="14"
                fill="none"
                stroke="#ff7a00"
                strokeWidth="1.8"
                className="gpm-hub-pulse"
              />
              <circle
                cx={hub.x}
                cy={hub.y}
                r="14"
                fill="none"
                stroke="#ff7a00"
                strokeWidth="1.5"
                className="gpm-hub-pulse"
                style={{ animationDelay: '1.3s' }}
              />
              <circle cx={hub.x} cy={hub.y} r="9" fill="#d94e14" opacity="0.95" />
              <circle
                cx={hub.x}
                cy={hub.y}
                r="5.5"
                fill="#ff7a00"
                stroke="#ffffff"
                strokeWidth="2.4"
              />
              <text
                x={hub.x + hub.lx}
                y={hub.y + hub.ly}
                textAnchor={hub.anchor}
                className="gpm-label is-hub"
              >
                {hub.name}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="gpm-footer">
        <p className="gpm-caption">
          Based in <strong>India</strong>, working with clients in ten countries.
        </p>
        <div className="gpm-chips">
          {clients.map((node) => (
            <button
              key={node.id}
              type="button"
              className={`gpm-chip${activeId === node.id ? ' is-active' : ''}`}
              onMouseEnter={() => setActiveId(node.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(activeId === node.id ? null : node.id)}
            >
              {node.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
