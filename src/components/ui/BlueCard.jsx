import { useRef } from 'react';
import { ExitSign, Sunburst } from '../motifs/index.js';
import CardSurface from './CardSurface.jsx';
import { useCardReveal } from './useCardReveal.js';

export function BlueCard({ title, to, href, children, className = '', ...props }) {
  const root = useRef(null);
  useCardReveal(root);

  return (
    <CardSurface
      rootRef={root}
      className={`blue-card bg-stripes ${className}`.trim()}
      href={href}
      to={to}
      {...props}
    >
      <Sunburst className="blue-card__burst" duty={0.5} fill="var(--color-blue-700)" />
      <div className="blue-card__content">
        <h3 className="t-display-md">{title}</h3>
        {children}
        <ExitSign className="blue-card__exit" surface="blue" />
      </div>
    </CardSurface>
  );
}
