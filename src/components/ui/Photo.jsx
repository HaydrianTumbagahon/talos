import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { D, E, TRIGGER } from '../../lib/motion.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PHOTO_REVEAL_DURATION = 1.2;

export function Photo({
  src,
  alt = '',
  seed = 'talos-photo',
  width = 800,
  height = 450,
  loading = 'lazy',
  className = '',
  ...props
}) {
  const root = useRef(null);
  const fallbackSrc = `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
  const [fallbackSource, setFallbackSource] = useState(null);
  const [failedSource, setFailedSource] = useState(null);
  const imageSrc = src && fallbackSource !== src ? src : fallbackSrc;
  const failed = failedSource === imageSrc;

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const photo = root.current;
        if (
          photo?.closest(
            '[data-section], [data-journal-card], [data-desk-card], [data-feed-card], [data-article-card], [data-gallery-item], [data-carousel-slide]',
          )
        ) {
          return undefined;
        }
        gsap.set(photo, { clipPath: 'inset(0 100% 0 0)', scale: 1.15, autoAlpha: 0 });

        const reveal = (from) =>
          gsap.fromTo(
            photo,
            { clipPath: from, scale: 1.15, autoAlpha: 0 },
            {
              clipPath: 'inset(0)',
              scale: 1,
              autoAlpha: 1,
              duration: PHOTO_REVEAL_DURATION,
              ease: E.out,
              overwrite: true,
            },
          );
        const hide = () =>
          gsap.to(photo, { autoAlpha: 0, duration: D.base, ease: E.in, overwrite: true });

        return ScrollTrigger.create({
          trigger: photo,
          start: TRIGGER.start,
          end: TRIGGER.end,
          onEnter: () => reveal('inset(0 100% 0 0)'),
          onEnterBack: () => reveal('inset(100% 0 0 0)'),
          onLeave: hide,
          onLeaveBack: hide,
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  const handleError = () => {
    if (src && imageSrc === src) {
      setFallbackSource(src);
      return;
    }
    setFailedSource(imageSrc);
  };

  return (
    <figure
      ref={root}
      className={`photo ${className}`.trim()}
      style={{ aspectRatio: `${width} / ${height}` }}
      {...props}
    >
      {failed ? (
        <div
          className="photo__failed bg-check-seam"
          role={alt ? 'img' : undefined}
          aria-label={alt || undefined}
          aria-hidden={alt ? undefined : 'true'}
        />
      ) : (
        <img
          src={imageSrc}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          onError={handleError}
        />
      )}
    </figure>
  );
}
