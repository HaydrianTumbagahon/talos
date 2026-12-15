export function CheckerIcon({ size = 28, className }) {
  const pixels = Array.from({ length: 16 }, (_, index) => {
    const x = index % 4;
    const y = Math.floor(index / 4);
    return { x, y, diagonal: x === y || x + y === 3 };
  });

  return (
    <svg
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 60 28"
      width={(size * 60) / 28}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-checker-icon
    >
      {[0, 32].map((offset, square) => (
        <g key={offset} transform={`translate(${offset} 0)`}>
          <rect width="28" height="28" fill="var(--color-lilac)" />
          {pixels.map((pixel) => {
            const active = square === 0 ? pixel.diagonal : !pixel.diagonal;
            return (
              active && (
                <rect
                  key={`${pixel.x}-${pixel.y}`}
                  x={pixel.x * 7}
                  y={pixel.y * 7}
                  width="7"
                  height="7"
                  fill="var(--color-blue-500)"
                  data-checker-pixel
                />
              )
            );
          })}
        </g>
      ))}
    </svg>
  );
}
