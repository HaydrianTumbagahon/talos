import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { D, E, S } from '../../lib/motion.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const variants = [
  'card-spec',
  'card-photo',
  'card-black',
  'row',
  'reader',
  'chart',
  'carousel',
  'gallery',
  'hero-stat',
];

function Block({ className = '', width }) {
  return (
    <span
      className={`skeleton__block ${className}`.trim()}
      style={width ? { width } : undefined}
      data-skeleton-block
    />
  );
}

function SkeletonContent({ variant }) {
  if (variant === 'card-spec') {
    return (
      <>
        <Block className="skeleton__title" width="72%" />
        <div className="skeleton__checker">
          <Block />
          <Block />
        </div>
        <Block className="skeleton__line" width="90%" />
        <Block className="skeleton__line" width="60%" />
      </>
    );
  }
  if (variant === 'card-photo' || variant === 'card-black') {
    return (
      <>
        <Block className="skeleton__media bg-check-seam" />
        <Block className="skeleton__title" width="80%" />
        <Block className="skeleton__line" width="60%" />
      </>
    );
  }
  if (variant === 'row') {
    return (
      <div className="skeleton__row">
        <Block className="skeleton__title" width="48%" />
        <Block className="skeleton__line" width="24%" />
        <Block className="skeleton__line" width="16%" />
      </div>
    );
  }
  if (variant === 'reader') {
    return (
      <>
        <Block className="skeleton__title" width="84%" />
        <Block className="skeleton__line" width="60%" />
        <div className="skeleton__paragraph">
          <Block className="skeleton__line" width="100%" />
          <Block className="skeleton__line" width="90%" />
          <Block className="skeleton__line" width="60%" />
        </div>
      </>
    );
  }
  if (variant === 'chart') {
    return (
      <div className="skeleton__chart">
        {[90, 72, 60, 44, 28].map((width) => (
          <Block key={width} className="skeleton__bar" width={`${width}%`} />
        ))}
      </div>
    );
  }
  if (variant === 'carousel' || variant === 'gallery') {
    return (
      <div className={`skeleton__tiles skeleton__tiles--${variant}`}>
        {[0, 1, 2].map((item) => (
          <Block key={item} className="skeleton__media bg-check-seam" />
        ))}
      </div>
    );
  }
  return (
    <>
      <Block className="skeleton__stat" width="48%" />
      <Block className="skeleton__line" width="72%" />
      <Block className="skeleton__line" width="44%" />
    </>
  );
}

export function Skeleton({ variant = 'card-spec', surface = 'black', className = '' }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const blocks = [...root.current.querySelectorAll('[data-skeleton-block]')];
        const pulse = gsap.to(blocks, {
          opacity: 0.55,
          duration: D.skeletonPulse,
          ease: E.step4,
          repeat: -1,
          yoyo: true,
          stagger: S.skeletonBlocks,
          paused: true,
        });
        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => pulse.paused(!self.isActive),
        });
        pulse.paused(!trigger.isActive);

        return () => {
          trigger.kill();
          pulse.kill();
        };
      });

      return () => media.revert();
    },
    { scope: root },
  );

  const validVariant = variants.includes(variant) ? variant : 'card-spec';

  return (
    <div
      ref={root}
      aria-busy="true"
      className={`skeleton skeleton--${validVariant} ${className}`.trim()}
      data-skeleton={validVariant}
      data-surface={surface}
    >
      <span className="sr-only">LOADING</span>
      <div className="skeleton__shape" aria-hidden="true">
        <SkeletonContent variant={validVariant} />
      </div>
    </div>
  );
}
