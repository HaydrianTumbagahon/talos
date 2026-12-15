export function Barcode({ width = 28, height = 110, fill = 'var(--color-lilac)', className }) {
  const widths = [1, 4, 2, 1, 6, 2, 3, 1, 2, 1, 3, 2];
  let x = 0;

  const bars = widths.map((barWidth, index) => {
    const bar = { x, width: barWidth, key: index };
    x += barWidth;
    return bar;
  });

  return (
    <svg
      aria-hidden="true"
      className={className}
      height={height}
      viewBox="0 0 28 110"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-barcode
    >
      {bars.map((bar) => (
        <rect key={bar.key} x={bar.x} y="0" width={bar.width} height="110" fill={fill} />
      ))}
    </svg>
  );
}
