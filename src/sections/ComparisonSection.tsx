import { useRef, useEffect, useState } from 'react';

import { ShoppingCart } from '../components/icons/ShoppingCart';
import { DollarSign } from '../components/icons/DollarSign';
import { Check } from '../components/icons/Check';
import { RotateCcw } from '../components/icons/RotateCcw';
import { Eyebrow } from '../components/Eyebrow';
import copy from '../data/copy';

const iconMap = {
  'shopping-cart': ShoppingCart,
  'dollar-sign': DollarSign,
  activity: RotateCcw,
} as const;

function useOnScreen(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function animStyle(index: number, visible: boolean): React.CSSProperties {
  const delay = index * 150;
  return {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
  };
}

export default function ComparisonSection() {
  const { ref, visible } = useOnScreen();
  const why = copy.why;

  return (
    <section id="why" ref={ref}>
      {/* Header */}
      <div style={{ background: 'var(--bg-cream)', paddingTop: 'var(--space-section-y)', paddingBottom: 80 }}>
        <div
          style={{
            maxWidth: 'var(--content-max-width)',
            margin: '0 auto',
            padding: '0 var(--space-section-x)',
          }}
        >
          <Eyebrow>{why.eyebrow}</Eyebrow>
          <h2
            style={{
              fontSize: 'var(--text-display-lg)',
              fontWeight: 'var(--weight-bold)',
              marginBottom: 8,
            }}
          >
            {why.h2}
          </h2>
          <p
            style={{
              fontSize: 'var(--text-body-lg)',
              color: 'var(--text-secondary)',
              marginBottom: 48,
            }}
          >
            {why.subhead}
          </p>
        </div>
      </div>

      {/* Stat strip */}
      <div
        className="why-strip"
        style={{
          background: 'var(--bg-navy)',
          color: 'var(--text-on-dark)',
          padding: '80px 0',
          position: 'relative',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--content-max-width)',
            margin: '0 auto',
            padding: '0 var(--space-section-x)',
          }}
        >
          <div
            className="why-stats-grid"
            style={{ display: 'flex', gap: 0 }}
          >
            {why.stats.map((stat, i) => {
              const Icon = iconMap[stat.icon as keyof typeof iconMap];
              const isHero = i === 0;
              return (
                <div key={stat.label} style={{ flex: isHero ? 1.4 : 1, borderRight: i < why.stats.length - 1 ? '1px solid rgba(255,255,255,0.15)' : 'none', paddingRight: i < why.stats.length - 1 ? 32 : 0, paddingLeft: i > 0 ? 32 : 0, ...animStyle(i, visible) }}>
                  <div style={{ marginBottom: 16, opacity: isHero ? 1 : 0.6 }}>
                    <Icon size={isHero ? 28 : 20} />
                  </div>
                  <div
                    style={{
                      fontSize: isHero ? 48 : 36,
                      fontWeight: 'var(--weight-bold)',
                      lineHeight: 1,
                      marginBottom: 8,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 'var(--weight-semibold)',
                      marginBottom: 4,
                    }}
                  >
                    {stat.label}
                  </div>
                  <div
                    style={{
                      fontSize: isHero ? 15 : 13,
                      opacity: 0.6,
                      lineHeight: 1.5,
                    }}
                  >
                    {stat.description}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Comparison grid */}
      <div
        style={{
          background: 'var(--bg-cream)',
          paddingTop: 64,
          paddingBottom: 'var(--space-section-y)',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--content-max-width)',
            margin: '0 auto',
            padding: '0 var(--space-section-x)',
          }}
        >
          <div
            className="comparison-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '0.8fr 1.2fr',
              gap: 12,
            }}
          >
            {/* Without */}
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 'var(--weight-semibold)',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  color: 'var(--text-tertiary)',
                  marginBottom: 16,
                  padding: '0 24px',
                }}
              >
                Without Conversell
              </div>
              {why.without.map((text, i) => (
                <div
                  key={text}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '16px 24px',
                    ...animStyle(i, visible),
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      background: 'var(--bg-canvas)',
                      borderRadius: 'var(--radius-icon-tile)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--text-tertiary)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
                  </div>
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 'var(--weight-medium)',
                      color: 'var(--text-tertiary)',
                    }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* With */}
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 'var(--weight-semibold)',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  color: 'var(--text-accent)',
                  marginBottom: 16,
                  padding: '0 24px',
                }}
              >
                With Conversell
              </div>
              {why.with.map((item, i) => (
                <div
                  key={item.text}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '16px 24px',
                    ...animStyle(i, visible),
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      background: 'var(--bg-blue)',
                      borderRadius: 'var(--radius-icon-tile)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--text-on-dark)',
                    }}
                  >
                    <Check size={16} />
                  </div>
                  <div
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 'var(--weight-medium)' }}>
                      {item.text}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontFamily: 'var(--font-mono)',
                        background: 'var(--bg-blue-tint)',
                        color: 'var(--text-accent)',
                        padding: '4px 8px',
                        borderRadius: 4,
                        whiteSpace: 'nowrap',
                        fontWeight: 'var(--weight-semibold)',
                        letterSpacing: '0.3px',
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
