import type { ReactNode } from 'react';

type LegalPageProps = {
  title: string;
  children: ReactNode;
  lastUpdated?: string;
};

export default function LegalPage({ title, children, lastUpdated }: LegalPageProps) {
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100vh' }}>
      {/* Navy header bar */}
      <header
        style={{
          background: 'var(--bg-navy)',
          color: 'var(--text-on-dark)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--content-max-width)',
            margin: '0 auto',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <a
            href="#/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--text-on-dark)',
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 'var(--weight-medium)',
              fontFamily: 'var(--font-sans)',
              transition: 'opacity var(--transition-default)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.7'; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
            Back
          </a>

          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: 'var(--font-sans)',
              fontWeight: 'var(--weight-bold)',
              fontSize: 16,
              letterSpacing: '0.1em',
            }}
          >
            <img
              src="/assets/icon.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
              style={{ display: 'block', flexShrink: 0 }}
            />
            CONVERSELL
          </span>

          {/* Spacer to keep the brand centered */}
          <div style={{ width: 60 }} aria-hidden="true" />
        </div>
      </header>

      {/* Content */}
      <main
        style={{
          maxWidth: 780,
          margin: '0 auto',
          padding: '60px 24px 120px',
          fontFamily: 'var(--font-sans)',
          color: 'var(--text-primary)',
        }}
      >
        <h1
          style={{
            fontSize: 'var(--text-display-lg)',
            fontWeight: 'var(--weight-bold)',
            lineHeight: 'var(--leading-snug)',
            marginBottom: 16,
            letterSpacing: 'var(--tracking-tight)',
          }}
        >
          {title}
        </h1>

        {lastUpdated && (
          <p
            style={{
              fontSize: 14,
              color: 'var(--text-secondary)',
              marginBottom: 40,
              fontFamily: 'var(--font-sans)',
            }}
          >
            Last updated: {lastUpdated}
          </p>
        )}

        <div style={{ fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
          {children}
        </div>
      </main>

      {/* Responsive adjustments */}
      <style>{`
        @media (max-width: 767px) {
          .legal-content h1 {
            font-size: 32px !important;
          }
          .legal-content {
            padding: 40px 16px 80px !important;
          }
        }
      `}</style>
    </div>
  );
}
