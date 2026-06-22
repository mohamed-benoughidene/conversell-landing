import { motion, useReducedMotion } from 'framer-motion';
import Section from '../components/Section';
import ChatPanel from '../components/ChatPanel';
import GlassLauncher from '../components/GlassLauncher';
import copy from '../data/copy';

function ActivityIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function DollarSignIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M12 2v20" />
      <path d="M17 7H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const statIcons: Record<string, React.ReactNode> = {
  activity: <ActivityIcon />,
  'shield-check': <ShieldCheckIcon />,
  'dollar-sign': <DollarSignIcon />,
};

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section bg="navy" padding id="hero">
      {/* Full-bleed background image */}
      <div className="hero-bg-wrap">
        <img
          className="hero-bg"
          src="/hero-bg.jpeg"
          alt=""
          aria-hidden="true"
          loading="eager"
          width="2560"
          height="1440"
          decoding="async"
        />
      </div>

      {/* Dark overlay */}
      <div className="hero-bg-overlay" />

      {/* Centered content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: 'var(--content-max-width)',
          margin: '0 auto',
          padding: '0 var(--space-section-x)',
        }}
      >
        {/* H1 — DM Sans lead + serif italic accent */}
        <motion.h1
          initial={reduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
          style={{
            fontSize: 'var(--text-display-xl)',
            fontWeight: 'var(--weight-semibold)',
            color: 'var(--text-on-dark)',
            letterSpacing: 'var(--tracking-tight)',
            lineHeight: 'var(--leading-tight)',
            marginBottom: 20,
            maxWidth: 900,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          {copy.hero.h1Lead}
          <span className="hero-h1-accent">{copy.hero.h1Accent}</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5, ease: 'easeOut' }}
          style={{
            fontSize: 'var(--text-body-lg)',
            color: 'rgba(255,255,255,0.8)',
            lineHeight: 'var(--leading-body)',
            marginBottom: 32,
            maxWidth: 600,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          {copy.hero.subhead}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5, ease: 'easeOut' }}
          style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}
        >
          <a
            href="https://wordpress.org/plugins/conversell/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 48,
              padding: '18px 24px',
              borderRadius: 'var(--radius-button)',
              fontSize: 16,
              fontWeight: 500,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              border: 'none',
              fontFamily: 'inherit',
              lineHeight: 1,
              background: 'var(--bg-navy)',
              color: 'var(--text-on-dark)',
              textDecoration: 'none',
              transition: 'background 0.2s ease, transform 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#2a2b2d';
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--bg-navy)';
              e.currentTarget.style.transform = '';
            }}
            onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.98)'; }}
            onMouseUp={(e) => { e.currentTarget.style.transform = ''; }}
            onFocus={(e) => { e.currentTarget.style.outline = '2px solid #ffffff'; e.currentTarget.style.outlineOffset = '3px'; }}
            onBlur={(e) => { e.currentTarget.style.outline = ''; }}
          >
            {copy.hero.ctaPrimary}
            <ArrowRightIcon />
          </a>

          <a
            href="#product"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 48,
              padding: '18px 24px',
              borderRadius: 'var(--radius-button)',
              fontSize: 16,
              fontWeight: 500,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              border: '1px solid rgba(255,255,255,0.25)',
              fontFamily: 'inherit',
              lineHeight: 1,
              background: 'transparent',
              color: 'var(--text-on-dark)',
              textDecoration: 'none',
              transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.15s ease',
            }}
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector('#product');
              if (el) {
                document.body.style.overflow = '';
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
              e.currentTarget.style.transform = '';
            }}
            onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.98)'; }}
            onMouseUp={(e) => { e.currentTarget.style.transform = ''; }}
            onFocus={(e) => { e.currentTarget.style.outline = '2px solid #ffffff'; e.currentTarget.style.outlineOffset = '3px'; }}
            onBlur={(e) => { e.currentTarget.style.outline = ''; }}
          >
            {copy.hero.ctaSecondary}
            <ArrowRightIcon />
          </a>
        </motion.div>

        {/* Stats pills */}
        <motion.div
          initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5, ease: 'easeOut' }}
          className="hero-stats-row"
        >
          {copy.hero.stats.map((stat) => (
            <span
              key={stat.label}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '4px 10px',
                borderRadius: 9999,
                background: 'rgba(23, 24, 26, 0.45)',
                color: '#ffffff',
                fontSize: 11,
                fontFamily: 'var(--font-mono)',
                fontWeight: 400,
                letterSpacing: '0.3px',
                textTransform: 'uppercase',
                lineHeight: 1.4,
              }}
            >
              {statIcons[stat.icon]}
              {stat.label}
            </span>
          ))}
        </motion.div>

        {/* Demo frame */}
        <motion.div
          initial={reduceMotion ? {} : { opacity: 0, y: 60 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ delay: 0.9, type: 'spring', stiffness: 80, damping: 15, mass: 0.8 }}
          className="hero-demo-frame"
        >
          <div className="hero-demo-content">
            <ChatPanel minimal onMinimize={() => {}} />
          </div>
        </motion.div>
      </div>

      <GlassLauncher />
    </Section>
  );
}
