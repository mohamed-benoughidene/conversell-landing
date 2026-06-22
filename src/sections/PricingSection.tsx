import { useState } from 'react';
import { Eyebrow } from '../components/Eyebrow';
import { Check } from '../components/icons/Check';
import Section from '../components/Section';
import pricing from '../data/pricing';
import type { PricingTier } from '../data/pricing';
import copy from '../data/copy';

function cloudGradient() {
  return [
    'radial-gradient(ellipse 400px 200px at 50% 100%, rgba(255,255,255,0.35) 0%, transparent 60%)',
    'radial-gradient(ellipse 250px 120px at 20% 70%, rgba(255,255,255,0.2) 0%, transparent 50%)',
    'radial-gradient(ellipse 300px 120px at 70% 60%, rgba(255,255,255,0.15) 0%, transparent 50%)',
    'linear-gradient(180deg, #5b8aff 0%, #2e6bff 100%)',
  ].join(', ');
}

type BillingFrequency = 'monthly' | 'yearly';

function useTierDisplay(tier: PricingTier, frequency: BillingFrequency) {
  const isYearly = frequency === 'yearly';
  const price = isYearly && tier.yearlyPrice ? tier.yearlyPrice : tier.price;
  const period = isYearly && tier.yearlyPeriod ? tier.yearlyPeriod : tier.period;
  const cents = isYearly && tier.yearlyPriceCents ? tier.yearlyPriceCents : tier.priceCents;
  return { price, period, cents };
}

export default function PricingSection() {
  const [frequency, setFrequency] = useState<BillingFrequency>('monthly');

  return (
    <Section bg="navy" id="pricing">
      <div
        style={{
          maxWidth: 'var(--content-max-width)',
          margin: '0 auto',
          padding: 'var(--space-section-y) var(--space-section-x)',
          textAlign: 'center',
        }}
      >
        <Eyebrow>{copy.pricing.eyebrow}</Eyebrow>
        <h2
          style={{
            fontSize: 'var(--text-display-lg)',
            fontWeight: 'var(--weight-bold)',
            color: 'var(--text-on-dark)',
            marginBottom: 8,
          }}
        >
          {copy.pricing.h2}
        </h2>
        <p
          style={{
            fontSize: 'var(--text-body-lg)',
            color: 'rgba(255,255,255,0.55)',
            marginBottom: 40,
          }}
        >
          {copy.pricing.subhead}
        </p>

        <div className="pricing-toggle">
          <div className="pricing-toggle-pills">
            <button
              onClick={() => setFrequency('monthly')}
              className={
                frequency === 'monthly'
                  ? 'pricing-toggle-btn pricing-toggle-btn--active'
                  : 'pricing-toggle-btn'
              }
            >
              Monthly
            </button>
            <button
              onClick={() => setFrequency('yearly')}
              className={
                frequency === 'yearly'
                  ? 'pricing-toggle-btn pricing-toggle-btn--active'
                  : 'pricing-toggle-btn'
              }
            >
              Yearly
            </button>
          </div>
          {frequency === 'yearly' && (
            <span className="pricing-toggle-save">Save ~17%</span>
          )}
        </div>

        <div className="pricing-joined-card">
          {pricing.map((tier) => {
            const display = useTierDisplay(tier, frequency);
            return (
              <div
                key={tier.name}
                className={
                  tier.featured
                    ? 'pricing-tier pricing-tier--featured'
                    : 'pricing-tier'
                }
                style={
                  tier.featured
                    ? {
                        background: cloudGradient(),
                        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.2)',
                      }
                    : undefined
                }
              >
                {tier.featured && (
                  <span className="pricing-badge">Best Value</span>
                )}

                <div className="pricing-tier-title">{tier.name}</div>
                <p className="pricing-tier-desc">{tier.description}</p>
                <div className="pricing-divider" />

                <div className="pricing-tier-price-row">
                  <span
                    className={
                      tier.featured
                        ? 'pricing-tier-price'
                        : 'pricing-tier-price'
                    }
                  >
                    {display.price}
                    {display.cents && (
                      <span
                        className={
                          tier.featured
                            ? 'pricing-tier-cents'
                            : 'pricing-tier-cents'
                        }
                      >
                        {display.cents}
                      </span>
                    )}
                  </span>
                  <span
                    className={
                      tier.featured
                        ? 'pricing-tier-period'
                        : 'pricing-tier-period'
                    }
                  >
                    {display.period}
                  </span>
                </div>

                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div className="pricing-divider" />
                  <div className="pricing-tiers">
                    {tier.features.map((f) => (
                      <div key={f} className="pricing-tier-row">
                        <span
                          className={
                            tier.featured
                              ? 'pricing-tier-icon'
                              : 'pricing-tier-icon'
                          }
                        >
                          <Check size={12} />
                        </span>
                        <span
                          className={
                            tier.featured
                              ? 'pricing-tier-text'
                              : 'pricing-tier-text'
                          }
                        >
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 16,
            marginTop: 32,
            flexWrap: 'wrap',
          }}
        >
          <a
            href="https://wordpress.org/plugins/conversell/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              height: 48,
              padding: '0 28px',
              borderRadius: 'var(--radius-button)',
              background: '#FFFFFF',
              color: 'var(--text-primary)',
              fontSize: 16,
              fontWeight: 500,
              border: 'none',
              fontFamily: 'var(--font-sans)',
              textDecoration: 'none',
              lineHeight: 1,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'opacity 0.2s ease',
            }}
          >
            Install Conversell
          </a>

          <a
            href="#cta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              height: 48,
              padding: '0 28px',
              borderRadius: 'var(--radius-button)',
              background: 'transparent',
              color: 'var(--text-on-dark)',
              fontSize: 16,
              fontWeight: 500,
              border: '1px solid rgba(255, 255, 255, 0.3)',
              fontFamily: 'var(--font-sans)',
              textDecoration: 'none',
              lineHeight: 1,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'background 0.2s ease, border-color 0.2s ease',
            }}
          >
            Get launch updates
          </a>
        </div>

        <p className="pricing-footnote">
          Install from WordPress.org, then subscribe to your tier from the dashboard.
        </p>
      </div>
    </Section>
  );
}
