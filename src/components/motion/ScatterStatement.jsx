const alignments = {
  left: { justify: 'start', text: 'left' },
  center: { justify: 'center', text: 'center' },
  right: { justify: 'end', text: 'right' },
};

export default function ScatterStatement({ words, label, className = '' }) {
  const accessibleLabel = label ?? words.map((word) => word.text).join(' ');

  return (
    <p
      aria-label={accessibleLabel}
      className={`t-statement scatter-statement ${className}`.trim()}
      data-scatter-statement
    >
      {words.map(({ text, col = 1, row = 1, span = 1, align = 'left' }, index) => {
        const alignment = alignments[align] ?? alignments.left;
        return (
          <span
            key={`${text}-${col}-${row}-${index}`}
            style={{
              '--word-col': col,
              '--word-row': row,
              '--word-span': span,
              '--word-justify': alignment.justify,
              '--word-align': alignment.text,
            }}
            data-word
            data-col={col}
            data-row={row}
          >
            {text}
          </span>
        );
      })}
    </p>
  );
}
