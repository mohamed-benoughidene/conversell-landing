import { useCallback } from 'react';

interface DemoFollowUpButtonsProps {
  questions: string[];
  onSelect: (question: string) => void;
  disabled?: boolean;
}

export default function DemoFollowUpButtons({ questions, onSelect, disabled }: DemoFollowUpButtonsProps) {
  const handleClick = useCallback((question: string) => {
    if (disabled) return;
    onSelect(question);
  }, [disabled, onSelect]);

  if (!questions || questions.length === 0) return null;

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    padding: '12px 24px',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 14,
    fontWeight: 500,
    color: '#505050',
    padding: '0 16px',
    marginBottom: 4,
  };

  const btnStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    padding: '10px 14px',
    borderRadius: 9999,
    background: 'linear-gradient(rgba(10,66,195,0.03),rgba(10,66,195,0.03))',
    border: '1px solid rgba(10,66,195,0.15)',
    cursor: disabled ? 'default' : 'pointer',
    fontFamily: '"DM Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 14,
    color: '#000000',
    textAlign: 'left',
    height: 44,
    minHeight: 44,
    transition: 'transform 150ms ease',
    lineHeight: 1.25,
    opacity: disabled ? 0.6 : 1,
  };

  const arrowStyle: React.CSSProperties = {
    flexShrink: 0,
    marginLeft: 'auto',
  };

  return (
    <div style={containerStyle}>
      <span style={labelStyle}>Related questions:</span>
      {questions.slice(0, 3).map((q, i) => (
        <button
          key={i}
          style={btnStyle}
          onClick={() => handleClick(q)}
          disabled={disabled}
          aria-label={`Ask: ${q}`}
          onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.background = 'rgba(10,66,195,0.1)'; }}
          onMouseLeave={(e) => { if (!disabled) e.currentTarget.style.background = 'linear-gradient(rgba(10,66,195,0.03),rgba(10,66,195,0.03))'; }}
          onFocus={(e) => { e.currentTarget.style.outline = '2px solid #0a42c3'; e.currentTarget.style.outlineOffset = '2px'; }}
          onBlur={(e) => { e.currentTarget.style.outline = ''; e.currentTarget.style.outlineOffset = ''; }}
        >
          <span>{q}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={arrowStyle}
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      ))}
    </div>
  );
}
