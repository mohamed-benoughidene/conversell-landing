import Section from '../components/Section';
import { Eyebrow } from '../components/Eyebrow';
import { Sparkle } from '../components/icons/Sparkle';
import copy from '../data/copy';

export default function PlatformSection() {
  return (
    <Section bg="white" id="platform">
      <div
        style={{
          maxWidth: 'var(--content-narrow-max)',
          margin: '0 auto',
          padding: 'var(--space-section-y) var(--space-section-x)',
          textAlign: 'center',
        }}
      >
        <Eyebrow>{copy.platform.eyebrow}</Eyebrow>
        <h2
          style={{
            fontSize: 'var(--text-display-lg)',
            fontWeight: 'var(--weight-bold)',
            marginBottom: 8,
          }}
        >
          {copy.platform.h2}
        </h2>
        <p
          style={{
            fontSize: 'var(--text-body-lg)',
            color: 'var(--text-secondary)',
            marginBottom: 48,
          }}
        >
          {copy.platform.subhead}
        </p>

        <div
          className="platform-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}
        >
          {copy.platform.cards.map((card, i) => (
            <div
              key={i}
              style={{
                background: 'var(--bg-cream)',
                borderRadius: 'var(--radius-card)',
                padding: 28,
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  background: 'var(--bg-navy)',
                  borderRadius: 'var(--radius-icon-tile)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                  color: '#FFFFFF',
                }}
              >
                {i === 0 && <Sparkle size={16} />}
                {i === 1 && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                )}
                {i === 2 && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="8" width="6" height="12" rx="1" />
                    <rect x="16" y="8" width="6" height="12" rx="1" />
                    <path d="M5 8V5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" />
                    <line x1="12" y1="2" x2="12" y2="8" />
                  </svg>
                )}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 'var(--weight-semibold)',
                  marginBottom: 8,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: 'var(--text-tertiary)',
                  lineHeight: 1.6,
                }}
              >
                {card.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
