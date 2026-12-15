import { useId, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { D, E, S } from '../../lib/motion.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function DataChart({
  variant = 'bar',
  title = 'TECH DATA',
  labels = [],
  values = [],
  className = '',
}) {
  const root = useRef(null);
  const hatchId = `hatch-${useId().replaceAll(':', '')}`;
  const safeValues = values.map((value) => Number(value) || 0);
  const max = Math.max(...safeValues, 1);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const bars = root.current.querySelectorAll('[data-chart-bar]');
        const lines = root.current.querySelectorAll('[data-chart-line]');
        const barTween = bars.length
          ? gsap.fromTo(
              bars,
              { scaleX: 0, transformOrigin: 'left' },
              { scaleX: 1, duration: D.base, ease: E.step, stagger: S.cards },
            )
          : null;
        const lineTween = lines.length
          ? gsap.fromTo(
              lines,
              { strokeDashoffset: 1000 },
              { strokeDashoffset: 0, duration: D.text, ease: E.out, stagger: S.cards },
            )
          : null;
        return () => {
          barTween?.kill();
          lineTween?.kill();
        };
      });
      return () => media.revert();
    },
    { scope: root, dependencies: [variant, values] },
  );

  const barHeight = 220;
  const chartHeight = 260;
  const chartWidth = 600;

  const linePoints = safeValues
    .map((value, index) => {
      const x =
        safeValues.length === 1 ? chartWidth / 2 : (index / (safeValues.length - 1)) * chartWidth;
      const y = chartHeight - 24 - (value / max) * (chartHeight - 48);
      return `${x},${y}`;
    })
    .join(' ');

  const stepPoints = safeValues
    .map((value, index) => {
      const x =
        safeValues.length === 1 ? chartWidth / 2 : (index / (safeValues.length - 1)) * chartWidth;
      const y = chartHeight - 24 - (value / max) * (chartHeight - 48);
      if (index === 0) return `${x},${y}`;
      const previousX = ((index - 1) / (safeValues.length - 1)) * chartWidth;
      return `${previousX},${y} ${x},${y}`;
    })
    .join(' ');

  return (
    <figure ref={root} className={`data-chart ${className}`.trim()}>
      <figcaption className="t-statement">{title}</figcaption>
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        role="img"
        aria-label={`${title} chart`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id={hatchId}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="8" stroke="var(--color-lilac)" strokeWidth="2" />
          </pattern>
        </defs>
        {[0, 1, 2, 3, 4].map((line) => (
          <line
            key={line}
            x1="0"
            x2={chartWidth}
            y1={40 + line * 44}
            y2={40 + line * 44}
            stroke="var(--color-lilac-dim)"
            strokeWidth="1"
            strokeOpacity="0.2"
          />
        ))}
        {variant === 'bar' ? (
          safeValues.map((value, index) => {
            const height = (value / max) * barHeight;
            const width = chartWidth / Math.max(safeValues.length, 1) - 24;
            const x = index * (chartWidth / Math.max(safeValues.length, 1)) + 12;
            const y = chartHeight - 24 - height;
            return (
              <g key={labels[index] ?? index}>
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  fill={
                    index % 3 === 2
                      ? `url(#${hatchId})`
                      : index % 2 === 0
                        ? 'var(--color-blue-500)'
                        : 'var(--color-lilac)'
                  }
                  data-chart-bar
                />
                <text
                  x={x + width / 2}
                  y={chartHeight - 4}
                  fill="var(--color-lilac)"
                  fontFamily="var(--font-mono)"
                  fontSize="12"
                  textAnchor="middle"
                >
                  {labels[index] ?? index + 1}
                </text>
              </g>
            );
          })
        ) : (
          <polyline
            points={variant === 'step' ? stepPoints : linePoints}
            fill="none"
            stroke={variant === 'step' ? 'var(--color-lilac)' : 'var(--color-blue-500)'}
            strokeWidth="4"
            strokeDasharray="1000"
            strokeLinejoin="miter"
            strokeLinecap="square"
            data-chart-line
          />
        )}
        {variant === 'line' && (
          <polyline
            points={linePoints}
            fill="none"
            stroke={`url(#${hatchId})`}
            strokeWidth="2"
            strokeDasharray="1000"
            data-chart-line
          />
        )}
      </svg>
      <table className="sr-only">
        <caption>{title} data</caption>
        <tbody>
          {labels.map((label, index) => (
            <tr key={label ?? index}>
              <th scope="row">{label}</th>
              <td>{safeValues[index] ?? 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
