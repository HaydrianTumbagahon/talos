import { useRef } from 'react';
import { useIdleMotion } from './useIdleMotion.js';
import { D, E } from '../../lib/motion.js';

export function Sunburst({
  rays = 36,
  duty = 0.5,
  fill = 'var(--color-ray)',
  idle = true,
  className,
}) {
  const root = useRef(null);
  useIdleMotion(
    root,
    { rotate: 0, transformOrigin: '50% 50%' },
    { rotate: 360, duration: D.idleRotation, ease: E.none, repeat: -1 },
    idle,
  );

  const step = 360 / rays;
  const half = (step * duty) / 2;
  const point = (angle) => {
    const radians = (angle * Math.PI) / 180;
    return `${50 + 50 * Math.cos(radians)} ${50 + 50 * Math.sin(radians)}`;
  };

  return (
    <svg
      ref={root}
      aria-hidden="true"
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-sunburst
    >
      {Array.from({ length: rays }, (_, index) => {
        const center = index * step;
        return (
          <path
            key={index}
            d={`M50 50L${point(center - half)}L${point(center + half)}Z`}
            fill={fill}
          />
        );
      })}
    </svg>
  );
}
