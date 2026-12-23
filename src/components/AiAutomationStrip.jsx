import { Link } from 'react-router-dom';

const CAPABILITIES = [
  {
    id: 'agents',
    tag: 'Autonomous',
    title: 'AI Agents & Copilots',
    desc: 'Custom LLM assistants for support, sales qualification, and internal operations with live tool-calling and human handoff.',
    tone: 'orange',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
      </svg>
    ),
  },
  {
    id: 'workflows',
    tag: 'Zero-Touch',
    title: 'Workflow Automation',
    desc: 'Orchestrate CRMs, WhatsApp, email, billing, and APIs end to end — cutting repetitive manual ops by hours every day.',
    tone: 'cyan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="6" height="6" x="3" y="3" rx="1" />
        <rect width="6" height="6" x="15" y="15" rx="1" />
        <path d="M9 6h6a3 3 0 0 1 3 3v6" />
        <path d="M12 18H9a3 3 0 0 1-3-3V9" />
      </svg>
    ),
  },
  {
    id: 'products',
    tag: 'AI-Native',
    title: 'Intelligent Web & Apps',
    desc: 'Modern SaaS, portals, and mobile apps built with semantic search, smart summarization, and real-time personalization.',
    tone: 'orange',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
      </svg>
    ),
  },
  {
    id: 'analytics',
    tag: 'Real-Time',
    title: 'Data Pipelines & RAG',
    desc: 'Private vector search over your company docs, automated reporting, and live performance dashboards built to scale.',
    tone: 'cyan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
];

export default function AiAutomationStrip() {
  return (
    <section className="ai-strip" aria-label="AI Automation capabilities">
      <div className="ai-strip-head">
        <div>
          <p className="ai-strip-eyebrow">AI Automation Suite</p>
          <h2 className="ai-strip-title">Automate workflows. Ship intelligent products faster.</h2>
        </div>
        <Link to="/services-repo/development/ai_development" className="ai-strip-link">
          Explore AI Development →
        </Link>
      </div>

      <div className="ai-strip-grid">
        {CAPABILITIES.map((item) => (
          <article key={item.id} className="ai-card">
            <div className="ai-card-top">
              <div className={`ai-card-icon${item.tone === 'cyan' ? ' cyan' : ''}`}>{item.icon}</div>
              <span className="ai-card-tag">{item.tag}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <Link to="/services-repo/development/ai_development" className="ai-card-foot">
              Learn more →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
