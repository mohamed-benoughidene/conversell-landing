import type { ReactNode } from 'react';

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={className}
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        fontWeight: 400,
        textTransform: 'uppercase',
        color: 'var(--text-accent)',
        letterSpacing: '0.24px',
        marginBottom: 12,
        background: 'var(--bg-blue-tint)',
        padding: '6px 12px',
        borderRadius: 4,
        display: 'inline-block',
      }}
    >
      {children}
    </p>
  );
}
