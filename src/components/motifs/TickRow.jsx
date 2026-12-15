export function TickRow({ width = 160, color = 'var(--color-lilac)', className }) {
  const ticks = [0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <svg
      aria-hidden="true"
      className={className}
      height="16"
      viewBox="0 0 160 16"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-tick-row
    >
      {ticks.map((tick) => (
        <rect
          key={tick}
          x={tick * 20}
          y={tick % 2 === 0 ? 2 : 12}
          width="8"
          height="2"
          fill={color}
          data-tick
        />
      ))}
    </svg>
  );
}
