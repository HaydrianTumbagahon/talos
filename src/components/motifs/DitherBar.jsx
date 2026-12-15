const opacityLevels = [0.05, 0.24, 0.43, 0.62, 0.81, 1];

export function DitherBar({ blocks = 32, className }) {
  const opacityAt = (index) => {
    const level = Math.min(
      opacityLevels.length - 1,
      Math.floor((index / Math.max(1, blocks - 1)) * opacityLevels.length),
    );
    return { level, opacity: opacityLevels[level] };
  };

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${blocks}, clamp(10px, 1.2vw, 16px))`,
        gridTemplateRows: 'repeat(2, clamp(10px, 1.2vw, 16px))',
        width: 'max-content',
      }}
      data-dither-bar
    >
      {[0, 1].map((row) => {
        const rowBlocks = row === 0 ? blocks : blocks - 1;
        return Array.from({ length: rowBlocks }, (_, index) => {
          const value = opacityAt(index + (row === 1 ? 1 : 0));
          return (
            <span
              key={`${row}-${index}`}
              style={{
                gridRow: row + 1,
                gridColumn: index + (row === 1 ? 2 : 1),
                backgroundColor: 'var(--color-lilac)',
                opacity: value.opacity,
              }}
              data-dither-block
              data-opacity-level={value.level}
            />
          );
        });
      })}
    </div>
  );
}
