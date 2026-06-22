import { Eyebrow } from '../components/Eyebrow';
import { Check } from '../components/icons/Check';
import { signalsSection, persuasionSection, type EngineSection } from '../data/agents';
import copy from '../data/copy';

function EngineGroupsCard({ section }: { section: EngineSection }) {
  return (
    <div className="engine-section">
      <span className="engine-eyebrow">{section.eyebrow}</span>

      <div className="engine-header">
        <div className="engine-stat-wrap">
          <span className="engine-stat">{section.stat}</span>
          <span className="engine-stat-label">{section.statLabel}</span>
        </div>
        <div className="engine-text">
          <h3 className="engine-title">{section.title}</h3>
          <p className="engine-subhead">{section.subhead}</p>
        </div>
      </div>

      <div className="engine-divider" />

      <div className="engine-groups">
        {section.groups.map((group) => (
          <div key={group.name} className="engine-group">
            <div className="engine-group-header">
              <Check size={14} className="engine-group-check" />
              <span className="engine-group-name">{group.name}</span>
            </div>
            <span className="engine-group-count">
              {group.count} {section.statLabel === 'signals' ? 'signals' : 'techniques'}
            </span>
            <ul className="engine-group-items">
              {group.items.map((item) => (
                <li key={item} className="engine-group-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AgentsSection() {
  return (
    <section id="product" className="product-section">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <Eyebrow>{copy.agents.eyebrow}</Eyebrow>

          <h2
            style={{
              fontSize: 'var(--text-display-lg)',
              fontWeight: 'var(--weight-bold)',
              marginBottom: 8,
              color: 'var(--text-primary)',
            }}
          >
            {copy.agents.h2}
          </h2>

          <p
            style={{
              fontSize: 'var(--text-body-lg)',
              color: 'var(--text-secondary)',
              maxWidth: 640,
              margin: '0 auto',
            }}
          >
            {copy.agents.subhead}
          </p>
        </div>

        <div className="product-card">
          <EngineGroupsCard section={signalsSection} />

          <div className="engine-between-divider" />

          <EngineGroupsCard section={persuasionSection} />
        </div>
      </div>

      <div className="product-circles" aria-hidden="true" />
    </section>
  );
}
