import { useRef } from 'react';
import { ScopeRing } from '../motifs/index.js';
import { Photo } from './Photo.jsx';
import CardSurface from './CardSurface.jsx';
import { useCardReveal } from './useCardReveal.js';

export function PhotoCard({
  title,
  src,
  alt = title,
  seed = 'talos-feature',
  width = 800,
  height = 450,
  to,
  href,
  className = '',
  ...props
}) {
  const root = useRef(null);
  useCardReveal(root);

  return (
    <CardSurface
      rootRef={root}
      className={`photo-card ${className}`.trim()}
      href={href}
      to={to}
      {...props}
    >
      <Photo
        alt={alt}
        className="photo-card__image"
        height={height}
        seed={seed}
        src={src}
        width={width}
      />
      <ScopeRing className="photo-card__ring" size={240} numeral="26" />
      <h3 className="t-statement photo-card__title">{title}</h3>
    </CardSurface>
  );
}
