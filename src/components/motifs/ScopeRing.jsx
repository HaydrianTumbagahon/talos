import { useId } from 'react';

export function ScopeRing({
  size = 480,
  numeral = '26',
  labelLeft = '180',
  labelRight = '270',
  ringText,
  className,
}) {
  const id = `scope-ring-${useId().replaceAll(':', '')}`;

  return (
    <svg
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 480 480"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      {ringText && (
        <defs>
          <path id={id} d="M490 240a250 250 0 1 0-500 0a250 250 0 1 0 500 0" />
        </defs>
      )}
      <circle
        cx="240"
        cy="240"
        r="228"
        fill="none"
        stroke="var(--color-blue-500)"
        strokeWidth="12"
        data-ring
      />
      <g fill="var(--color-blue-500)" data-tick>
        <rect x="18" y="236" width="30" height="8" />
        <rect x="432" y="236" width="30" height="8" />
      </g>
      <g fill="none" stroke="var(--color-blue-500)" strokeWidth="3" data-crosshair>
        <path d="M240 206v16m0 36v16m-34-34h16m36 0h16" />
      </g>
      <g fill="none" stroke="var(--color-blue-500)" strokeWidth="3" data-bracket>
        <path d="M90 104V90h14m272 14V90h-14M90 376v14h14m272-14v14h-14" />
      </g>
      <text
        x="263"
        y="251"
        fill="var(--color-blue-500)"
        fontFamily="var(--font-pixel)"
        fontSize="34"
        fontWeight="700"
        data-numeral
      >
        {numeral}
      </text>
      <g fill="var(--color-lilac)" fontFamily="var(--font-mono)" fontSize="12">
        <text x="112" y="354" textAnchor="middle" data-degree-left>
          {labelLeft}
        </text>
        <text x="368" y="354" textAnchor="middle" data-degree-right>
          {labelRight}
        </text>
      </g>
      {ringText && (
        <text
          fill="var(--color-blue-500)"
          fontFamily="var(--font-mono)"
          fontSize="10"
          letterSpacing="0.12em"
        >
          <textPath href={`#${id}`}>{ringText}</textPath>
        </text>
      )}
    </svg>
  );
}
