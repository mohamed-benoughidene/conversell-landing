import { useRef, useState, useEffect, useCallback } from 'react';
import DemoProductCard from './DemoProductCard';
import type { ProductCard } from './DemoProductCard';

interface DemoProductCarouselProps {
  cards: ProductCard[];
  onAskAbout?: (productId: string, productName: string) => void;
}

export default function DemoProductCarousel({ cards, onAskAbout }: DemoProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    const first = el.children[0] as HTMLElement | undefined;
    const slideWidth = first ? first.offsetWidth : el.clientWidth * 0.75;
    const gap = 12;
    const slide = Math.round(el.scrollLeft / (slideWidth + gap));
    setCurrentSlide(Math.min(slide, cards.length - 1));
  }, [cards.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState);
    return () => el.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const announcer = document.createElement('div');
    announcer.textContent = 'Recommended products carousel added';
    announcer.setAttribute('aria-live', 'polite');
    announcer.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden';
    const container = el.closest('[role="region"]');
    container?.appendChild(announcer);
    const timer = setTimeout(() => announcer.remove(), 3000);
    return () => { clearTimeout(timer); announcer.remove(); };
  }, []);

  const getSlideWidth = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.children[0]) return el?.clientWidth ? el.clientWidth * 0.75 : 0;
    return (el.children[0] as HTMLElement).offsetWidth + 12;
  }, []);

  const scrollBy = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = getSlideWidth();
    el.scrollBy({ left: step * direction, behavior: 'smooth' });
  }, [getSlideWidth]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') scrollBy(-1);
      if (e.key === 'ArrowRight') scrollBy(1);
    };
    el.addEventListener('keydown', handleKey);
    return () => el.removeEventListener('keydown', handleKey);
  }, [scrollBy]);

  const arrowBase: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 2,
    width: 32,
    height: 32,
    border: 'none',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
    fontSize: 20,
    lineHeight: 1,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#000000',
    opacity: 0.85,
    transition: 'opacity 0.2s',
  };

  const trackStyle: React.CSSProperties = {
    display: 'flex',
    gap: 12,
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
    scrollBehavior: 'smooth',
    overscrollBehaviorX: 'contain',
    listStyle: 'none',
    margin: 0,
    padding: '4px 4px 8px',
    WebkitOverflowScrolling: 'touch',
  };

  const dotStyle: React.CSSProperties = {
    width: 8,
    height: 8,
    borderRadius: '50%',
    border: 'none',
    background: '#e8e8e8',
    cursor: 'pointer',
    padding: 18,
  };

  const dotActiveStyle: React.CSSProperties = {
    ...dotStyle,
    background: '#0a42c3',
  };

  return (
    <div
      style={{ position: 'relative', marginTop: 12 }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Recommended products"
      aria-live="polite"
    >
      {!isMobile && canScrollLeft && (
        <button
          style={{ ...arrowBase, left: 4 }}
          onClick={() => scrollBy(-1)}
          aria-label="Previous products"
        >
          ‹
        </button>
      )}
      <div
        ref={trackRef}
        style={trackStyle}
        tabIndex={0}
        role="list"
      >
        {cards.slice(0, 5).map((card, i) => (
          <div
            key={card.productId}
            style={{
              flex: '0 0 calc(85% - 12px)',
              scrollSnapAlign: 'start',
              minWidth: 280,
              maxWidth: 320,
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`Product ${i + 1} of ${Math.min(cards.length, 5)}`}
          >
            <DemoProductCard card={card} onAskAbout={onAskAbout} />
          </div>
        ))}
      </div>
      {!isMobile && canScrollRight && (
        <button
          style={{ ...arrowBase, right: 4 }}
          onClick={() => scrollBy(1)}
          aria-label="Next products"
        >
          ›
        </button>
      )}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 6,
          padding: '8px 0',
        }}
        role="tablist"
        aria-label="Product slides"
      >
        {cards.slice(0, 5).map((_, i) => (
          <button
            key={i}
            style={i === currentSlide ? dotActiveStyle : dotStyle}
            onClick={() => {
              const el = trackRef.current;
              if (el) {
                el.scrollTo({ left: i * getSlideWidth(), behavior: 'smooth' });
              }
            }}
            role="tab"
            aria-selected={i === currentSlide}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
