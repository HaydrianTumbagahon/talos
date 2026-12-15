import { useRef } from 'react';
import { useIdleMotion } from './useIdleMotion.js';
import { ALPHA, D, E } from '../../lib/motion.js';

export function RegMark({ size = 11, color = 'var(--color-lilac)', className }) {
  const root = useRef(null);
  useIdleMotion(
    root,
    { opacity: 1 },
    { opacity: ALPHA.idle, duration: D.idleBlink, ease: E.step1, repeat: -1, yoyo: true },
  );

  return (
    <svg
      ref={root}
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 11 11"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-reg-mark
    >
      <path d="M5.5 0v11M0 5.5h11" fill="none" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}
