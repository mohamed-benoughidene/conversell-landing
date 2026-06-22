import { AnimatePresence, motion } from 'framer-motion';
import { useHeroScrollVisibility } from '../hooks/useHeroScrollVisibility';

function SparkleIcon() {
  return (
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
      style={{ flexShrink: 0 }}
    >
      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
    </svg>
  );
}

export default function GlassLauncher({ onClick: _onClick }: { onClick?: () => void }) {
  const handleClick = _onClick ?? (() => {
    const el = document.querySelector('#hero');
    if (el) {
      document.body.style.overflow = '';
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });
  const { isHeroVisible, heroRef } = useHeroScrollVisibility();

  return (
    <>
      <div ref={heroRef} style={{ position: 'absolute', top: 0, left: 0, width: 1, height: 1, pointerEvents: 'none', opacity: 0 }} />
      <AnimatePresence>
        {!isHeroVisible && (
          <motion.button
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }}
            onClick={handleClick}
            aria-label="Try the demo"
            style={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              height: 40,
              padding: '0 18px',
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: 9999,
              background: '#ffffff',
              color: '#17181A',
              cursor: 'pointer',
              fontFamily: '"DM Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontSize: 14,
              fontWeight: 500,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.05)',
              transition: 'box-shadow 0.2s ease, transform 0.15s ease',
              whiteSpace: 'nowrap',
              pointerEvents: 'auto',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.05)';
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.95)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = '';
            }}
            onFocus={(e) => {
              e.currentTarget.style.outline = '2px solid #2882E9';
              e.currentTarget.style.outlineOffset = '3px';
            }}
            onBlur={(e) => {
              e.currentTarget.style.outline = '';
            }}
          >
            <SparkleIcon />
            <span>Try the demo</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
