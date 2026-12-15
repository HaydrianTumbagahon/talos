import { RegMark } from '../motifs/index.js';
import { Button } from './Button.jsx';
import { StaleBadge } from './StaleBadge.jsx';

export function ErrorState({
  section = 'THIS SECTION',
  retry,
  stale = false,
  generatedAt,
  children,
  className = '',
}) {
  if (stale && children) {
    return (
      <div className={`error-state error-state--stale ${className}`.trim()}>
        <StaleBadge generatedAt={generatedAt} stale />
        {children}
      </div>
    );
  }

  return (
    <section className={`error-state ${className}`.trim()} role="alert">
      <div className="error-state__marks" aria-hidden="true">
        <RegMark />
        <RegMark />
        <RegMark />
      </div>
      <h2 className="t-display-md">SIGNAL LOST</h2>
      <p className="t-micro">*** COULD NOT LOAD {section.toUpperCase()} ***</p>
      <Button variant="outline" onClick={retry} disabled={!retry}>
        RETRY
      </Button>
    </section>
  );
}
