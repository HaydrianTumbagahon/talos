export function StackedTitle({ blue = false }) {
  const Tag = blue ? 'div' : 'h1';
  return (
    <Tag
      className={`stacked-title${blue ? ' stacked-title--blue' : ''}`}
      aria-label={blue ? undefined : 'TALOS'}
      aria-hidden={blue ? 'true' : undefined}
    >
      {['TAL', 'OS'].map((line) => (
        <span className="stack-line" key={line}>
          <span className="squash">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
