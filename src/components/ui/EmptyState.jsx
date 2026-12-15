import { Star4 } from '../motifs/index.js';
import { Button } from './Button.jsx';

export function EmptyState({ hint = 'NO ITEMS MATCH THIS DESK.', onClear, className = '' }) {
  return (
    <section className={`empty-state ${className}`.trim()}>
      <Star4 className="empty-state__star" size={48} />
      <h2 className="t-display-md">NOTHING HERE YET</h2>
      <p className="t-micro">{hint}</p>
      {onClear && (
        <Button variant="link" onClick={onClear}>
          CLEAR FILTERS
        </Button>
      )}
    </section>
  );
}
