export function StaleBadge({ generatedAt, stale = false, className = '' }) {
  const date = generatedAt ? new Date(generatedAt) : null;
  const validDate = date && !Number.isNaN(date.getTime());
  const formattedDate = validDate
    ? `${date.toISOString().slice(0, 16).replace('T', ' ')} UTC`
    : 'UNKNOWN';

  return (
    <span className={`stale-badge t-micro ${className}`.trim()} data-stale={stale || undefined}>
      {stale && <span>*** STALE *** </span>}
      <span className="tnum">LAST SYNC {formattedDate}</span>
    </span>
  );
}
