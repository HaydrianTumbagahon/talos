export function ConcentricIcon({ size = 156, tile = true, className }) {
  const radii = [10, 22, 34, 46, 58, 70];

  return (
    <svg
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 156 156"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-concentric-icon
    >
      {tile && <rect width="156" height="156" fill="var(--color-blue-500)" />}
      {radii.map((radius, index) => (
        <circle
          key={radius}
          cx="78"
          cy="78"
          r={radius}
          fill="none"
          stroke={index % 2 === 0 ? 'var(--color-lilac)' : 'transparent'}
          strokeWidth="6"
          data-concentric-ring
        />
      ))}
      <text
        x="78"
        y="82"
        fill="var(--color-lilac)"
        fontFamily="var(--font-pixel)"
        fontSize="10"
        fontWeight="700"
        textAnchor="middle"
        data-numeral
      >
        26
      </text>
    </svg>
  );
}
