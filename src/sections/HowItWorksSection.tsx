import { Eyebrow } from '../components/Eyebrow';
import howItWorks from '../data/howItWorks';

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      style={{
        background: 'var(--bg-canvas)',
        padding: 'var(--space-section-y) 0',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-narrow-max)',
          margin: '0 auto',
          padding: '0 var(--space-section-x)',
        }}
      >
        <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
        <h2
          style={{
            fontSize: 'var(--text-display-lg)',
            fontWeight: 'var(--weight-bold)',
            marginBottom: 48,
            textAlign: 'center',
          }}
        >
          {howItWorks.h2}
        </h2>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
          }}
        >
          {howItWorks.steps.map((step, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 24,
                alignItems: 'flex-start',
                background: 'var(--bg-cream)',
                borderRadius: 'var(--radius-card)',
                padding: 28,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: 'var(--bg-navy)',
                  borderRadius: 'var(--radius-icon-tile)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: 'var(--text-on-dark)',
                  fontSize: 18,
                  fontWeight: 'var(--weight-bold)',
                }}
              >
                {step.number}
              </div>
              <div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 'var(--weight-semibold)',
                    marginBottom: 8,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: 16,
                    color: 'var(--text-tertiary)',
                    lineHeight: 1.6,
                  }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
