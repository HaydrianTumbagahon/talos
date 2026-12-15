export function ArrowLine({
  orientation = 'horizontal',
  progress = 1,
  startLabel = 'THEN',
  endLabel = 'NOW',
  className,
}) {
  const amount = Math.max(0, Math.min(1, Number(progress) || 0));
  const vertical = orientation === 'vertical';

  return (
    <svg
      aria-hidden="true"
      className={className}
      height={vertical ? 240 : 48}
      viewBox={vertical ? '0 0 48 240' : '0 0 240 48'}
      width={vertical ? 48 : 240}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-arrow-line={orientation}
    >
      <g transform={vertical ? 'translate(0 240) rotate(-90)' : undefined}>
        <text
          x={vertical ? '207' : '0'}
          y="28"
          fill="var(--color-lilac)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          data-arrow-label
        >
          {startLabel}
        </text>
        <text
          x={vertical ? '0' : '207'}
          y="28"
          fill="var(--color-lilac)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          data-arrow-label
        >
          {endLabel}
        </text>
        <line x1="48" y1="24" x2="196" y2="24" stroke="var(--color-lilac-dim)" strokeWidth="1.5" />
        <line
          x1="48"
          y1="24"
          x2="196"
          y2="24"
          stroke="var(--color-blue-500)"
          strokeWidth="1.5"
          strokeDasharray="148"
          strokeDashoffset={148 * (1 - amount)}
          data-arrow-progress
        />
        <path
          d="m54 18-6 6 6 6"
          fill="none"
          stroke="var(--color-lilac)"
          strokeWidth="1.5"
          data-arrow-head
        />
      </g>
    </svg>
  );
}
