import copy from '../data/copy';

export default function FooterSection() {
  return (
    <footer
      id="footer"
      style={{
        background: 'var(--bg-canvas)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-max-width)',
          margin: '0 auto',
          padding: '48px var(--space-section-x)',
        }}
      >
        {/* Top: columns */}
        <div
          className="footer-layout"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 32,
            marginBottom: 32,
          }}
        >
          {/* Sitemap */}
          <div>
            <p
              style={{
                fontSize: 14,
                fontWeight: 'var(--weight-semibold)',
                color: 'var(--text-secondary)',
                marginBottom: 16,
              }}
            >
              Sitemap
            </p>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {copy.footer.sitemap.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="footer-link"
                  style={{
                    fontSize: 14,
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color =
                      'var(--text-accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color =
                      'var(--text-primary)';
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{
                fontSize: 14,
                fontWeight: 'var(--weight-semibold)',
                color: 'var(--text-secondary)',
                marginBottom: 16,
              }}
            >
              Contact
            </p>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {copy.footer.contact.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="footer-link"
                  style={{
                    fontSize: 14,
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color =
                      'var(--text-accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color =
                      'var(--text-primary)';
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom: copyright */}
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: 'var(--text-tertiary)',
            }}
          >
            {copy.footer.copyright}
          </span>
          <span
            style={{
              fontSize: 12,
              color: 'var(--text-tertiary)',
            }}
          >
            Built remotely
          </span>
        </div>
      </div>
    </footer>
  );
}
