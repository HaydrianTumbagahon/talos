export function ExitSign({ surface = 'black', width = 60, height = 30, className }) {
  const colors =
    surface === 'blue'
      ? {
          plate: 'var(--color-black)',
          figure: 'var(--color-lilac)',
          box: 'var(--color-lilac)',
          arrow: 'var(--color-black)',
        }
      : {
          plate: 'var(--color-lilac)',
          figure: 'var(--color-black)',
          box: 'var(--color-black)',
          arrow: 'var(--color-lilac)',
        };

  return (
    <svg
      aria-hidden="true"
      className={className}
      height={height}
      viewBox="0 0 60 30"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="square"
      strokeLinejoin="miter"
      data-exit-sign
    >
      <rect x="0" y="0" width="30" height="30" fill={colors.plate} />
      <circle cx="9" cy="8" r="2.5" fill={colors.figure} />
      <path
        d="m9 12 5 3 4-2m-5 0-3 5-4 3m7-8 2 6 5 3m-7-8-4-1-3 2"
        fill="none"
        stroke={colors.figure}
        strokeWidth="2.5"
      />
      <rect x="30" y="0" width="30" height="30" fill={colors.box} />
      <path d="M37 15h15m-6-6 6 6-6 6" fill="none" stroke={colors.arrow} strokeWidth="2.5" />
    </svg>
  );
}
