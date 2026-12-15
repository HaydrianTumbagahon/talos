import { useRef } from 'react';
import { ArrowLine, ConcentricIcon, Sunburst } from '../motifs/index.js';
import CardSurface from './CardSurface.jsx';
import { useCardReveal } from './useCardReveal.js';

export function BlackCard({
  title,
  desk = 'JOURNAL',
  date,
  to,
  href,
  children,
  className = '',
  ...props
}) {
  const root = useRef(null);
  useCardReveal(root);

  return (
    <CardSurface
      rootRef={root}
      className={`black-card ${className}`.trim()}
      href={href}
      to={to}
      {...props}
    >
      <Sunburst className="black-card__burst" duty={0.5} fill="var(--color-ray)" />
      <ConcentricIcon className="black-card__mark" size={60} tile={false} />
      <div className="black-card__labels t-micro">
        <span>{desk}</span>
        {date && <span>{date}</span>}
      </div>
      <div className="black-card__copy">
        <h3 className="t-display-md">{title}</h3>
        {children}
      </div>
      <ArrowLine className="black-card__arrow" orientation="vertical" />
    </CardSurface>
  );
}
