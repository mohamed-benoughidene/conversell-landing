import { useState, useCallback, useRef, useEffect } from 'react';
import DemoProductCard, { type ProductCard } from './demo/DemoProductCard';
import DemoProductCarousel from './demo/DemoProductCarousel';
import DemoProductComparison from './demo/DemoProductComparison';
import scenarios from '../data/demoScenarios';
import { findProduct } from '../data/demoProducts';
import { renderMarkdown } from '../utils/markdown';

interface ChatMessage {
  role: 'visitor' | 'agent';
  text: string;
  productCards?: ProductCard[];
  isFinished?: boolean;
}

interface ChatPanelProps {
  onMinimize: () => void;
  autoPlayId?: string;
  minimal?: boolean;
}

function ArrowUpIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  );
}

function FullViewIcon({ active }: { active: boolean }) {
  if (active) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="4 14 4 20 10 20" />
        <polyline points="20 10 20 4 14 4" />
        <line x1="14" y1="10" x2="20" y2="4" />
        <line x1="4" y1="20" x2="10" y2="14" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="14 4 20 4 20 10" />
      <polyline points="4 14 4 20 10 20" />
      <line x1="14" y1="10" x2="20" y2="4" />
      <line x1="4" y1="20" x2="10" y2="14" />
    </svg>
  );
}

function MinimizeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function LayoutIcon({ side }: { side: boolean }) {
  if (side) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <line x1="4" y1="12" x2="20" y2="12" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="14" height="18" rx="2" />
      <rect x="19" y="5" width="3" height="14" rx="1" />
    </svg>
  );
}

const panelStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  maxWidth: 1080,
  margin: '0 auto',
  background: '#ffffff',
  border: '1px solid #e8e8e8',
  borderRadius: '16px 16px 0 0',
  boxShadow: '0px 0px 1px rgba(0,0,0,0.1), 0px 0px 20px rgba(0,0,0,0.15), 0px 35px 50px -10px rgba(0,0,0,0.2)',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  fontFamily: '"DM Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif',
};

const sidePanelStyle: React.CSSProperties = {
  ...panelStyle,
  position: 'fixed',
  right: 32,
  bottom: 32,
  left: 'auto',
  margin: 0,
  width: 440,
  maxWidth: 'calc(100vw - 40px)',
  height: 537,
  maxHeight: 'calc(100vh - 64px)',
  borderRadius: 16,
  boxShadow: '0px 0px 1px rgba(0,0,0,0.1), 0px 0px 20px rgba(0,0,0,0.15), 0px 35px 50px -10px rgba(0,0,0,0.2)',
};

const headerBtn: React.CSSProperties = {
  width: 44,
  height: 44,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'none',
  border: 'none',
  borderRadius: 8,
  cursor: 'pointer',
  color: '#505050',
  transition: 'transform 0.15s ease, background-color 0.15s ease',
};

const chipBase: React.CSSProperties = {
  height: 44,
  minHeight: 44,
  padding: '0 16px',
  borderRadius: 9999,
  border: '1px solid rgba(10, 66, 195, 0.15)',
  background: 'linear-gradient(rgba(10, 66, 195, 0.03), rgba(10, 66, 195, 0.03))',
  color: '#000',
  fontSize: 14,
  fontFamily: '"DM Sans Variable", sans-serif',
  fontWeight: 500,
  cursor: 'pointer',
  lineHeight: 1.25,
  transition: 'background 0.15s',
};


export default function ChatPanel({ onMinimize, autoPlayId, minimal }: ChatPanelProps) {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'complete'>('idle');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [isFullView, setIsFullView] = useState(false);
  const [isSide, setIsSide] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);
  const [sending, setSending] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);
  const playingRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const mq2 = window.matchMedia('(max-width: 839px)');
    setIsMobile(mq.matches);
    setIsNarrow(mq2.matches);
    const handler = () => { setIsMobile(mq.matches); setIsNarrow(mq2.matches); };
    mq.addEventListener('change', handler);
    mq2.addEventListener('change', handler);
    return () => { mq.removeEventListener('change', handler); mq2.removeEventListener('change', handler); };
  }, []);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isMobile) setIsFullView(true);
  }, [isMobile]);

  const autoPlayedRef = useRef(false);

  const btnHover = useCallback((e: React.MouseEvent) => {
    (e.currentTarget as HTMLElement).style.background = '#f5f5f5';
  }, []);
  const btnLeave = useCallback((e: React.MouseEvent) => {
    (e.currentTarget as HTMLElement).style.background = 'none';
  }, []);
  const btnDown = useCallback((e: React.MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    el.style.background = '#e5e5e5';
    el.style.transform = 'scale(0.95)';
  }, []);
  const btnUp = useCallback((e: React.MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    el.style.background = '';
    el.style.transform = '';
  }, []);

  const playScenario = useCallback(async (scenarioId: string) => {
    const scenario = scenarios.find(s => s.id === scenarioId);
    if (!scenario || playingRef.current) return;

    playingRef.current = true;
    setCompletedIds(prev => new Set(prev).add(scenarioId));
    setPhase('playing');

    for (let t = 0; t < scenario.turns.length; t++) {
      const turn = scenario.turns[t];

      setSending(true);
      setMessages(prev => [...prev, { role: 'visitor', text: turn.visitor }]);
      await new Promise(r => setTimeout(r, 1000));

      setSending(false);
      setMessages(prev => [...prev, {
        role: 'agent',
        text: turn.agent,
        productCards: turn.productCards && turn.productCards.length > 0 ? turn.productCards : undefined,
        isFinished: true,
      }]);

      if (t < scenario.turns.length - 1) {
        await new Promise(r => setTimeout(r, 700));
      }
    }

    playingRef.current = false;
    setPhase('complete');
  }, []);

  useEffect(() => {
    if (autoPlayId && !autoPlayedRef.current) {
      autoPlayedRef.current = true;
      const timer = setTimeout(() => playScenario(autoPlayId), 800);
      return () => clearTimeout(timer);
    }
  }, [autoPlayId, playScenario]);

  const handleSelectScenario = useCallback((id: string) => {
    playScenario(id);
  }, [playScenario]);

  const handleReset = useCallback(() => {
    setMessages([]);
    setPhase('idle');
  }, []);

  const handleAskAbout = useCallback((productId: string, productName: string) => {
    if (playingRef.current) return;
    const product = findProduct(productId);
    if (!product) return;

    playingRef.current = true;
    setPhase('playing');

    const run = async () => {
      setSending(true);
      setMessages(prev => [...prev, { role: 'visitor', text: `Tell me more about the ${productName}` }]);
      await new Promise(r => setTimeout(r, 1000));

      const attributes = product.attributes;
      const isEquipment = attributes['Type'] === 'Equipment';
      const attrLine = isEquipment
        ? `It's made from **${attributes['Material'] || 'premium materials'}** with ${attributes['Grind Settings'] || attributes['Capacity'] || 'great build quality'}.`
        : attributes['Tasting Notes']
          ? `It features **${attributes['Tasting Notes']}** notes with a **${attributes.Body || 'smooth'}** body.`
          : `It's a **${attributes['Roast Level'] || ''}** roast with a **${attributes.Body || 'smooth'}** body.`;

      setSending(false);
      setMessages(prev => [...prev, {
        role: 'agent',
        text: `The **${productName}** is ${product.salePrice ? `on sale at ${product.salePrice} (was ${product.price})` : `priced at ${product.price}`}. ${attrLine} ${product.averageRating ? `Highly rated at ${product.averageRating} stars.` : ''} Would you like to give it a try?`,
        productCards: [product],
        isFinished: true,
      }]);

      playingRef.current = false;
      setPhase('complete');
    };

    run();
  }, []);

  const uncompletedScenarios = scenarios.filter(s => !completedIds.has(s.id));

  const wrapperStyle: React.CSSProperties = minimal
    ? { position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }
    : isFullView
      ? { position: 'fixed', inset: 0, zIndex: 10002, pointerEvents: 'auto' }
      : isSide
        ? { position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 10002 }
        : {
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'auto',
            zIndex: 10002,
          };

  const currentPanelStyle: React.CSSProperties = minimal
    ? { ...panelStyle, borderRadius: 0, border: 'none', boxShadow: 'none', maxWidth: '100%', height: '100%', maxHeight: 'none' }
    : isFullView
      ? { ...panelStyle, position: 'fixed', width: '100vw', height: '100vh', maxWidth: '100vw', maxHeight: '100vh', borderRadius: 0, border: 'none', left: 0, top: 0 }
      : isSide
        ? sidePanelStyle
        : isNarrow
          ? { ...panelStyle, height: '100dvh', maxHeight: '100dvh', borderRadius: 0, border: 'none', maxWidth: '100%' }
          : { ...panelStyle, height: 536, maxHeight: 'calc(100vh - 24px)' };

  return (
    <div style={wrapperStyle}>
      <div style={isSide ? { ...currentPanelStyle, pointerEvents: 'auto' } : currentPanelStyle}>
        <style>{`@keyframes conv-spin{to{transform:rotate(360deg)}}.conv-send-btn:disabled{opacity:0.4!important;cursor:not-allowed!important}@media(width<640px){.ci-hide-mobile{display:none!important}}@media(prefers-reduced-motion:reduce){.conv-send-btn--loading svg{animation:none!important}}`}</style>

        {!minimal && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: isMobile ? '0 10px' : '0 20px',
              height: 48,
              background: '#ffffff',
              borderBottom: '1px solid #e8e8e8',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', gap: 0, alignItems: 'center' }}>
              <button
                className="ci-hide-mobile"
                onClick={() => setIsFullView((v) => !v)}
                aria-label={isFullView ? 'Exit full view' : 'Full view'}
                style={headerBtn}
                onMouseEnter={btnHover}
                onMouseLeave={btnLeave}
                onMouseDown={btnDown}
                onMouseUp={btnUp}
                onFocus={(e) => { e.currentTarget.style.outline = '2px solid #0a42c3'; e.currentTarget.style.outlineOffset = '-2px'; }}
                onBlur={(e) => { e.currentTarget.style.outline = ''; e.currentTarget.style.outlineOffset = ''; }}
              >
                <FullViewIcon active={isFullView} />
              </button>
              <button
                onClick={onMinimize}
                aria-label="Minimize chat"
                style={headerBtn}
                onMouseEnter={btnHover}
                onMouseLeave={btnLeave}
                onMouseDown={btnDown}
                onMouseUp={btnUp}
                onFocus={(e) => { e.currentTarget.style.outline = '2px solid #0a42c3'; e.currentTarget.style.outlineOffset = '-2px'; }}
                onBlur={(e) => { e.currentTarget.style.outline = ''; e.currentTarget.style.outlineOffset = ''; }}
              >
                <MinimizeIcon />
              </button>
            </div>
            <button
              className="ci-hide-mobile"
              onClick={() => { setIsSide((v) => !v); setIsFullView(false); }}
              aria-label={isSide ? 'Switch to centered' : 'Switch to side'}
              style={headerBtn}
              onMouseEnter={btnHover}
              onMouseLeave={btnLeave}
              onMouseDown={btnDown}
              onMouseUp={btnUp}
              onFocus={(e) => { e.currentTarget.style.outline = '2px solid #0a42c3'; e.currentTarget.style.outlineOffset = '-2px'; }}
              onBlur={(e) => { e.currentTarget.style.outline = ''; e.currentTarget.style.outlineOffset = ''; }}
            >
              <LayoutIcon side={isSide} />
            </button>
          </div>
        )}

        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          <div
            ref={messagesRef}
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: isMobile ? 12 : 20,
              padding: isMobile ? '10px 10px 100px' : '20px 40px 100px',
              scrollbarWidth: 'thin',
              scrollbarColor: 'transparent transparent',
              scrollbarGutter: 'stable',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.scrollbarColor = 'rgba(0,0,0,0.2) transparent'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.scrollbarColor = 'transparent transparent'; }}
          >
            {/* Idle state: show scenario pills */}
            {messages.length === 0 && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '8px 0' }}>
                  <p style={{ fontSize: 14, color: '#505050', margin: 0, fontFamily: '"DM Sans Variable", sans-serif', fontWeight: 500 }}>
                    Choose a scenario to see Conversell in action:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {scenarios.map(s => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSelectScenario(s.id)}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(10, 66, 195, 0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'linear-gradient(rgba(10, 66, 195, 0.03), rgba(10, 66, 195, 0.03))'; }}
                        onFocus={(e) => { e.currentTarget.style.outline = '2px solid #0a42c3'; e.currentTarget.style.outlineOffset = '2px'; }}
                        onBlur={(e) => { e.currentTarget.style.outline = ''; e.currentTarget.style.outlineOffset = ''; }}
                        style={chipBase}
                        aria-label={s.summary}
                        title={s.summary}
                      >
                        {s.trigger}
                      </button>
                    ))}
                  </div>
                </div>

              </>
            )}

            {/* Playing / Complete state: show conversation */}
            {messages.map((m, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {m.role === 'visitor' ? (
                  <div
                    style={{
                      alignSelf: 'flex-end',
                      maxWidth: '80%',
                      padding: '10px 14px',
                      fontSize: isMobile ? 14 : 16,
                      background: 'color-mix(in srgb, #0a42c3 10%, transparent)',
                      borderRadius: 12,
                      color: '#000',
                      wordBreak: 'break-word',
                      whiteSpace: 'pre-wrap',
                      lineHeight: 1.5,
                    }}
                  >
                    <span dangerouslySetInnerHTML={{ __html: renderMarkdown(m.text) }} />
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignSelf: 'flex-start',
                      maxWidth: '100%',
                      color: '#000',
                      fontWeight: 400,
                      wordBreak: 'break-word',
                      whiteSpace: 'pre-wrap',
                      lineHeight: 1.5,
                      background: 'none',
                      border: 'none',
                      borderRadius: 0,
                      padding: 0,
                      fontSize: isMobile ? 14 : 16,
                      width: '100%',
                    }}
                  >
                    <span style={{ alignSelf: 'flex-start', display: 'inline-block', textAlign: 'left' }} dangerouslySetInnerHTML={{ __html: renderMarkdown(m.text || ' ') }} />

                    {/* Product cards — rendered after typing finishes */}
                    {m.isFinished && m.productCards && m.productCards.length > 0 && (
                      <div style={{ marginTop: 12, width: '100%' }}>
                        {(() => {
                          const cards = m.productCards!.slice(0, 5);
                          if (cards.length >= 4) {
                            return <DemoProductCarousel cards={cards} onAskAbout={handleAskAbout} />;
                          }
                          if (cards.length >= 2) {
                            return <DemoProductComparison cards={cards} />;
                          }
                          return (
                            <div style={{ maxWidth: 320, width: '100%' }}>
                              <DemoProductCard card={cards[0]} onAskAbout={handleAskAbout} />
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* After scenario completes: show next steps */}
            {phase === 'complete' && (
              <div style={{ marginTop: 4, display: 'flex', flexDirection: 'column', gap: 12, padding: '12px 0' }}>
                {uncompletedScenarios.length > 0 && (
                  <>
                    <p style={{ fontSize: 14, color: '#505050', margin: 0, fontFamily: '"DM Sans Variable", sans-serif', fontWeight: 500 }}>
                      Try another scenario:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {uncompletedScenarios.map(s => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => handleSelectScenario(s.id)}
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(10, 66, 195, 0.1)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'linear-gradient(rgba(10, 66, 195, 0.03), rgba(10, 66, 195, 0.03))'; }}
                          onFocus={(e) => { e.currentTarget.style.outline = '2px solid #0a42c3'; e.currentTarget.style.outlineOffset = '2px'; }}
                          onBlur={(e) => { e.currentTarget.style.outline = ''; e.currentTarget.style.outlineOffset = ''; }}
                          style={chipBase}
                          aria-label={s.summary}
                          title={s.summary}
                        >
                          {s.trigger}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={handleReset}
                    style={{
                      ...chipBase,
                      background: 'none',
                      border: '1px solid #e8e8e8',
                      color: '#505050',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f5f5f5'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; }}
                  >
                    Start over
                  </button>
                </div>
              </div>
            )}
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: (isNarrow || (isSide && !isFullView)) ? 0 : '50%',
              transform: (isNarrow || (isSide && !isFullView)) ? 'none' : 'translateX(-50%)',
              width: (isNarrow || (isSide && !isFullView)) ? '100%' : 800,
              maxWidth: (isNarrow || (isSide && !isFullView)) ? '100%' : 'calc(100% - 40px)',
              pointerEvents: 'auto',
              zIndex: 10,
            }}
          >
            <div
              style={{
                padding: 4,
                flexShrink: 0,
                borderRadius: (isNarrow || (isSide && !isFullView)) ? 0 : '8px 8px 0 0',
                borderLeft: (isNarrow || (isSide && !isFullView)) ? 'none' : `1px solid ${isFullView ? '#d0e4f7' : '#e8e8e8'}`,
                borderRight: (isNarrow || (isSide && !isFullView)) ? 'none' : `1px solid ${isFullView ? '#d0e4f7' : '#e8e8e8'}`,
                borderTop: `1px solid ${isNarrow ? '#d0e4f7' : '#e8e8e8'}`,
                background: '#ffffff',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: isMobile ? '4px 10px' : '4px 8px',
                  border: 'none',
                  background: 'transparent',
                  borderRadius: 8,
                }}
              >
                <textarea
                  placeholder="Pick a scenario above to begin"
                  disabled
                  rows={1}
                  aria-label="Demo chat input (disabled)"
                  style={{
                    flex: 1,
                    border: '1px solid #e8e8e8',
                    borderRadius: 8,
                    background: '#fafafa',
                    padding: isMobile ? '6px' : '6px 10px',
                    minHeight: 44,
                    maxHeight: 120,
                    fontSize: isMobile ? 14 : 16,
                    fontFamily: '"DM Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    color: '#000',
                    lineHeight: 1.35,
                    resize: 'none',
                    outline: 'none',
                    WebkitAppearance: 'none',
                    cursor: 'not-allowed',
                  }}
                />
                <button
                  type="button"
                  disabled
                  className={`conv-send-btn ${sending ? 'conv-send-btn--loading' : ''}`}
                  aria-label={sending ? 'Loading...' : 'Send disabled'}
                  style={{
                    width: 44,
                    height: 44,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: 'none',
                    borderRadius: 8,
                    flexShrink: 0,
                    background: 'none',
                    color: '#0a42c3',
                    opacity: 1,
                    cursor: 'not-allowed',
                  }}
                >
                  {sending ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'conv-spin 1s linear infinite' }}>
                      <circle cx="12" cy="12" r="10" opacity="0.3" />
                      <path d="M12 2a10 10 0 0 1 10 10" />
                    </svg>
                  ) : (
                    <ArrowUpIcon />
                  )}
                </button>
              </div>
              <div
                style={{
                  padding: '4px 16px 10px',
                  fontSize: 12,
                  color: '#737373',
                  textAlign: 'center',
                  userSelect: 'none',
                  flexShrink: 0,
                  fontStyle: 'italic',
                  fontFamily: '"DM Sans Variable", sans-serif',
                  lineHeight: 1.5,
                }}
              >
                ☕ This demo features a coffee shop catalog to showcase Conversell's features
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
