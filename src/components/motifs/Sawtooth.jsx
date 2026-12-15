import { useId } from 'react';

export function Sawtooth({ width = 208, height = 78, pitch = 26, length = 100, className }) {
  const patternId = `sawtooth-${useId().replaceAll(':', '')}`;
  const middle = pitch / 2;
  const patternWidth = length + pitch / 6;
  const inset = patternWidth - length;
  const rows = Math.ceil(height / pitch);
  const opacity = [0.6, 0.4, 0.2];

  return (
    <svg
      aria-hidden="true"
      className={className}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-sawtooth
    >
      <defs>
        <pattern
          id={`${patternId}-one`}
          width={patternWidth}
          height={pitch}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M0 0H${length}L${patternWidth} ${middle}L${length} ${pitch}H0Z`}
            fill="var(--color-grain-1)"
          />
          <path d={`M0 0L${inset} ${middle}L0 ${pitch}Z`} fill="var(--color-black)" />
        </pattern>
        <pattern
          id={`${patternId}-two`}
          width={patternWidth}
          height={pitch}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M0 0H${length}L${patternWidth} ${middle}L${length} ${pitch}H0Z`}
            fill="var(--color-grain-2)"
          />
          <path d={`M0 0L${inset} ${middle}L0 ${pitch}Z`} fill="var(--color-black)" />
        </pattern>
      </defs>
      {Array.from({ length: rows }, (_, row) => (
        <rect
          key={row}
          x="0"
          y={row * pitch}
          width={width}
          height={pitch}
          fill={`url(#${patternId}-${row % 2 === 0 ? 'one' : 'two'})`}
          opacity={opacity[Math.min(row, opacity.length - 1)]}
          data-sawtooth-row
        />
      ))}
    </svg>
  );
}
