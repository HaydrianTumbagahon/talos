import { useRef } from 'react';
import { CheckerIcon, Sunburst } from '../motifs/index.js';
import CardSurface from './CardSurface.jsx';
import { useCardReveal } from './useCardReveal.js';

export function SpecCard({ title, rows = [], to, href, children, className = '', ...props }) {
  const root = useRef(null);
  useCardReveal(root);

  return (
    <CardSurface
      rootRef={root}
      className={`spec-card ${className}`.trim()}
      href={href}
      to={to}
      {...props}
    >
      <span className="spec-card__burst-wrap" aria-hidden="true">
        <Sunburst className="spec-card__burst" duty={0.5} fill="var(--color-ray)" />
      </span>
      <header className="spec-card__heading">
        <h3 className="t-card-title">{title}</h3>
        <CheckerIcon className="spec-card__checker" size={28} />
      </header>
      {children && <div className="spec-card__content">{children}</div>}
      <dl className="spec-card__rows">
        {rows.map(({ label, value }, index) => (
          <div className="spec-card__row" key={`${label}-${index}`}>
            <dt className="t-micro">{label}</dt>
            <dd className="t-micro">{value}</dd>
          </div>
        ))}
      </dl>
    </CardSurface>
  );
}
