import { useRef } from 'react';
import { useIdleMotion } from './useIdleMotion.js';
import { D, E, SCALE } from '../../lib/motion.js';

export function Star4({ size = 100, fill = 'var(--color-lilac)', className }) {
  const root = useRef(null);
  useIdleMotion(
    root,
    { scale: SCALE.starLow },
    { scale: SCALE.starHigh, duration: D.idleStar, ease: E.inOut, repeat: -1, yoyo: true },
  );

  return (
    <svg
      ref={root}
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 100 100"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-star
    >
      <path
        d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z"
        fill={fill}
      />
    </svg>
  );
}
