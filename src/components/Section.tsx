import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type SectionProps = {
  bg?: 'white' | 'cream' | 'navy' | 'blue';
  rounded?: boolean;
  padding?: boolean;
  id?: string;
  children: ReactNode;
};

const bgMap: Record<string, string> = {
  white: 'var(--bg-canvas)',
  cream: 'var(--bg-cream)',
  navy: 'var(--bg-navy)',
  blue: 'var(--bg-blue)',
};

const darkBgs = new Set(['navy', 'blue']);

export default function Section({
  bg = 'white',
  rounded = false,
  padding = false,
  id,
  children,
}: SectionProps) {
  const bgValue = bgMap[bg] ?? bgMap.white;
  const isDark = darkBgs.has(bg);
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={reduceMotion ? {} : { opacity: 0, y: 40 }}
      whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        background: bgValue,
        color: isDark ? 'var(--text-on-dark)' : undefined,
      }}
      className={
        [
          rounded ? 'section-rounded' : '',
          padding ? 'section-padding' : '',
        ]
          .filter(Boolean)
          .join(' ') || undefined
      }
    >
      {children}
    </motion.section>
  );
}
