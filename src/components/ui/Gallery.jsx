import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { batchReveal } from '../../lib/motion.js';
import { getLenis } from '../motion/runtime.js';
import { Star4 } from '../motifs/index.js';
import { Photo } from './Photo.jsx';

export function Lightbox({ items = [], index = 0, onClose }) {
  const root = useRef(null);
  const closeRef = useRef(null);
  const openerRef = useRef(document.activeElement);
  const [active, setActive] = useState(index);

  useEffect(() => {
    const opener = openerRef.current;
    getLenis()?.stop();
    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose?.();
      }
      if (event.key === 'ArrowLeft')
        setActive((current) => (current - 1 + items.length) % items.length);
      if (event.key === 'ArrowRight') setActive((current) => (current + 1) % items.length);
      if (event.key === 'Tab') {
        const focusable = [...root.current.querySelectorAll('button:not(:disabled), a[href]')];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      getLenis()?.start();
      opener?.focus?.({ preventScroll: true });
    };
  }, [items.length, onClose]);

  if (items.length === 0) return null;
  const item = items[active];

  return (
    <div
      ref={root}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Hardware gallery"
    >
      <button
        ref={closeRef}
        type="button"
        className="lightbox__close"
        aria-label="Close gallery"
        onClick={onClose}
      >
        ×
      </button>
      <div className="lightbox__frame">
        <Photo
          src={item.src}
          alt={item.alt ?? item.caption}
          seed={item.seed ?? `talos-gallery-${active}`}
          width={item.width ?? 1200}
          height={item.height ?? 800}
          loading="eager"
        />
      </div>
      <div className="lightbox__controls">
        <button
          type="button"
          className="lightbox__arrow"
          aria-label="Previous image"
          onClick={() => setActive((active - 1 + items.length) % items.length)}
        >
          ←
        </button>
        <span className="t-numeral lightbox__counter tnum">
          {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="lightbox__arrow"
          aria-label="Next image"
          onClick={() => setActive((active + 1) % items.length)}
        >
          →
        </button>
      </div>
      <p className="t-micro lightbox__caption">{item.caption}</p>
    </div>
  );
}

export function Gallery({ items = [], className = '' }) {
  const root = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        if (root.current) batchReveal(root.current, '[data-gallery-item]');
      });
      return () => media.revert();
    },
    { scope: root, dependencies: [items] },
  );

  return (
    <>
      <div ref={root} className={`gallery ${className}`.trim()}>
        {items.map((item, index) => (
          <button
            key={item.id ?? index}
            type="button"
            className={`gallery__item gallery__item--${item.aspect ?? '1:1'}`}
            data-gallery-item
            aria-label={`Open ${item.caption ?? `image ${index + 1}`}`}
            onClick={() => setLightboxIndex(index)}
          >
            <Photo
              src={item.src}
              alt={item.alt ?? item.caption}
              seed={item.seed ?? `talos-gallery-${index}`}
              width={item.width ?? 800}
              height={item.height ?? 800}
            />
            {index === 1 && <Star4 className="gallery__accent" size={48} />}
          </button>
        ))}
      </div>
      {lightboxIndex !== null && (
        <Lightbox items={items} index={lightboxIndex} onClose={closeLightbox} />
      )}
    </>
  );
}
