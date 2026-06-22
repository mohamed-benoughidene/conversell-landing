import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';

const navItems: { label: string; id: string }[] = [
  { label: 'Why Conversell?', id: 'why' },
  { label: 'Product', id: 'product' },
  { label: 'Install', id: 'install' },
  { label: 'Platform', id: 'platform' },
  { label: 'Pricing', id: 'pricing' },
];

function LucideMenu() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h16" />
      <path d="M4 12h16" />
      <path d="M4 19h16" />
    </svg>
  );
}

function LucideX() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

export default function NavBar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 88], [0, 1]);
  const navColor = useTransform(
    scrollY,
    [0, 88],
    ['#FFFFFF', 'var(--text-primary)']
  );
  const navTop = useTransform(scrollY, [0, 88], [0, 14]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = !!useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  useEffect(() => {
    const ids = navItems.map((i) => i.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      const firstItem = drawerRef.current?.querySelector('a');
      requestAnimationFrame(() => firstItem?.focus());
    } else {
      hamburgerRef.current?.focus();
    }
  }, [menuOpen]);

  const handleNavClick = useCallback((id: string) => {
    setMenuOpen(false);
    document.body.style.overflow = '';
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <motion.nav
      aria-label="Main navigation"
      style={{
        position: 'fixed',
        top: isMobile ? 0 : navTop,
        left: 0,
        right: 0,
        maxWidth: 1000,
        margin: '0 auto',
        zIndex: 'var(--z-nav)',
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <div
        style={{
          padding: '0 var(--space-section-x)',
        }}
      >
        <motion.div
          style={{
            borderRadius: isMobile ? '0px' : 'var(--radius-nav)',
            padding: '0 24px',
            height: 56,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: bgOpacity,
            backdropFilter: bgOpacity,
            border: bgOpacity,
          }}
        >
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: isMobile ? '0px' : 'var(--radius-nav)',
              background: useTransform(
                scrollY,
                [0, 88],
                ['transparent', 'rgba(255,255,255,0.8)']
              ),
              backdropFilter: useTransform(
                scrollY,
                [0, 88],
                ['blur(0px)', 'blur(10px)']
              ),
              WebkitBackdropFilter: useTransform(
                scrollY,
                [0, 88],
                ['blur(0px)', 'blur(10px)']
              ),
              border: useTransform(
                scrollY,
                [0, 88],
                ['1px solid transparent', '1px solid var(--border-subtle)']
              ),
            }}
          />

          {/* Brand */}
          <motion.span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: 'var(--font-sans)',
              fontWeight: 'var(--weight-bold)',
              fontSize: 18,
              letterSpacing: '0.1em',
              color: navColor,
              position: 'relative',
              zIndex: 1,
            }}
          >
            <img
              src="/assets/icon.svg"
              alt=""
              width={26}
              height={26}
              aria-hidden="true"
              style={{ display: 'block', flexShrink: 0 }}
            />
            CONVERSELL
          </motion.span>

          {/* Desktop nav links */}
          <motion.div
            style={{
              display: 'flex',
              gap: 24,
              alignItems: 'center',
              position: 'relative',
              zIndex: 1,
              color: navColor,
            }}
            className="nav-links-desktop"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                style={{
                  fontSize: 14,
                  fontFamily: 'var(--font-sans)',
                  textDecoration: 'none',
                  transition: 'opacity var(--transition-default)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = '0.7';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = '1';
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.div>

          {/* Hamburger (mobile) */}
          <button
            ref={hamburgerRef}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-haspopup="true"
            aria-controls="mobile-menu"
            className="hamburger"
            style={{
              position: 'relative',
              zIndex: 1,
              width: 44,
              height: 44,
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              touchAction: 'manipulation',
              borderRadius: 8,
              transition: 'opacity 0.15s ease, background 0.15s ease, transform 0.15s ease',
            }}
          >
            <motion.span style={{ display: 'flex', color: navColor }}>
              <LucideMenu />
            </motion.span>
          </button>
        </motion.div>
      </div>

      <style>{`
        .hamburger {
          display: none;
        }
        .hamburger:active {
          opacity: 0.6;
          background: rgba(0,0,0,0.05);
          transform: scale(0.95);
        }
        @media (max-width: 767px) {
          .nav-links-desktop {
            display: none !important;
          }
          .hamburger {
            display: flex;
          }
          .mobile-nav-item:active {
            background: var(--bg-cream);
            border-radius: 8px;
          }
        }
      `}</style>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              prefersReducedMotion ? { duration: 0 } : { duration: 0.15 }
            }
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 'var(--z-overlay)',
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setMenuOpen(false);
            }}
          >
            <div
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.4)',
                backdropFilter: 'blur(2px)',
              }}
            />
            <motion.div
              initial={
                prefersReducedMotion ? { x: 0 } : { x: '100%' }
              }
              animate={{ x: 0 }}
              exit={
                prefersReducedMotion ? { x: 0 } : { x: '100%' }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', damping: 25, stiffness: 300 }
              }
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                bottom: 0,
                width: '75%',
                maxWidth: 320,
                background: '#FFFFFF',
                padding: '24px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                boxShadow: '-4px 0 24px rgba(0,0,0,0.1)',
                overscrollBehavior: 'contain',
                overflowY: 'auto',
                outline: 'none',
              }}
              tabIndex={-1}
            >
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation"
                style={{
                  alignSelf: 'flex-end',
                  width: 44,
                  height: 44,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: 12,
                  color: 'var(--text-primary)',
                }}
              >
                <LucideX />
              </button>
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="mobile-nav-item"
                  style={{
                    fontSize: 16,
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-sans)',
                    textDecoration: 'none',
                    padding: '12px 0',
                    borderBottom: '1px solid var(--border-subtle)',
                    fontWeight:
                      activeSection === item.id
                        ? 'var(--weight-bold)'
                        : 'var(--weight-regular)',
                  }}
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
