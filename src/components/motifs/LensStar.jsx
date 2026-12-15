export function LensStar({ width = 300, height = 60, fill = 'var(--color-black)', className }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      height={height}
      viewBox="0 0 300 60"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-lens-star
    >
      <path
        d="M0 30C90 28 130 20 150 0C170 20 210 28 300 30C210 32 170 40 150 60C130 40 90 32 0 30Z"
        fill={fill}
      />
    </svg>
  );
}
