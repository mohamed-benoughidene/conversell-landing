import { motion } from 'framer-motion';
import type { ReactNode, MouseEvent } from 'react';

type ButtonProps = {
  variant?: 'primary' | 'ghost';
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
};

const baseStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: 48,
  padding: '18px 20px',
  gap: 8,
  borderRadius: 'var(--radius-button, 10px)',
  fontSize: 16,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  border: 'none',
  fontFamily: 'inherit',
  lineHeight: 1,
  transition: 'background 0.2s ease, color 0.2s ease, border-color 0.2s ease',
};

const variants: Record<string, React.CSSProperties> = {
  primary: {
    background: 'var(--bg-navy, #17181A)',
    color: 'var(--text-on-dark, #FFFFFF)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-secondary, #888887)',
    border: '1px solid var(--border-subtle, #E4E3E1)',
  },
};

export default function Button({
  variant = 'primary',
  children,
  href,
  onClick,
  className,
}: ButtonProps) {
  const style: React.CSSProperties = {
    ...baseStyle,
    ...variants[variant],
  };

  if (href) {
    const isExternal =
      href.startsWith('http://') || href.startsWith('https://');
    return (
      <motion.a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={className}
        style={style}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={className}
      style={style}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
