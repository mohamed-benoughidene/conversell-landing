import { Eyebrow } from '../components/Eyebrow';
import { Upload } from '../components/icons/Upload';
import { Mail } from '../components/icons/Mail';
import { Check } from '../components/icons/Check';
import copy from '../data/copy';

const stepIconMap = {
  'Upload': Upload,
  'Mail': Mail,
  'Check': Check,
} as const;

export default function InstallSection() {
  const steps = copy.install.steps;

  return (
    <section
      id="install"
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
        <div
          style={{
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-section)',
            background: 'var(--bg-canvas)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
            padding: 64,
            textAlign: 'center',
          }}
        >
          <Eyebrow>{copy.install.eyebrow}</Eyebrow>

          <h2
            style={{
              fontSize: 'var(--text-display-lg)',
              fontWeight: 'var(--weight-bold)',
              marginBottom: 16,
            }}
          >
            {copy.install.h2}{' '}
            <span style={{ color: 'var(--text-accent)' }}>
              {copy.install.h2Accent}
            </span>
          </h2>

          <p
            style={{
              fontSize: 'var(--text-body-lg)',
              color: 'var(--text-secondary)',
              marginBottom: 64,
              maxWidth: 600,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            {copy.install.subhead}
          </p>

          <div
            className="install-card-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 48,
            }}
          >
            {steps.map((step, idx) => {
              const IconComponent = stepIconMap[step.icon as keyof typeof stepIconMap];

              return (
                <div
                  key={step.title}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      fontSize: 64,
                      fontWeight: 'var(--weight-bold)',
                      color: 'var(--text-tertiary)',
                      opacity: 0.15,
                      lineHeight: 0.9,
                      fontFamily: 'var(--font-sans)',
                    }}
                    className="install-step-number"
                  >
                    {(idx + 1).toString().padStart(2, '0')}.
                  </span>

                  <div
                    style={{
                      width: 32,
                      height: 32,
                      background: 'var(--bg-navy)',
                      borderRadius: 'var(--radius-icon-tile)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-on-dark)',
                      flexShrink: 0,
                    }}
                  >
                    <IconComponent size={20} />
                  </div>

                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 'var(--weight-semibold)',
                    }}
                  >
                    {step.title}
                    {(step as { pill?: string }).pill && (
                      <span className="install-pill">
                        {(step as { pill?: string }).pill}
                      </span>
                    )}
                  </h3>

                  <p
                    style={{
                      fontSize: 14,
                      color: 'var(--text-tertiary)',
                      lineHeight: 1.5,
                      maxWidth: 280,
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
