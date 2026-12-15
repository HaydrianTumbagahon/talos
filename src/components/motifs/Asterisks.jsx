import { useRef } from 'react';
import { useIdleMotion } from './useIdleMotion.js';
import { ALPHA, D, E } from '../../lib/motion.js';

export function Asterisks({ color = 'var(--color-lilac)', className }) {
  const root = useRef(null);
  useIdleMotion(
    root,
    { opacity: 1 },
    { opacity: ALPHA.idle, duration: D.idleBlink, ease: E.step1, repeat: -1, yoyo: true },
  );

  return (
    <span
      ref={root}
      aria-hidden="true"
      className={className}
      style={{ color, fontFamily: 'var(--font-mono)', fontSize: '14px', lineHeight: 1 }}
      data-asterisks
    >
      ***
    </span>
  );
}
