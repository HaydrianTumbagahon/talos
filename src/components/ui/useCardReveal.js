import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { D, E, TRIGGER } from '../../lib/motion.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useCardReveal(scope) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const card = scope.current;
        if (
          !card ||
          card.closest(
            '[data-section], [data-journal-card], [data-desk-card], [data-feed-card], [data-article-card], [data-gallery-item], [data-carousel-slide]',
          )
        ) {
          return undefined;
        }
        gsap.set(card, { clipPath: 'inset(100% 0 0 0)', autoAlpha: 0 });

        const reveal = (from) =>
          gsap.fromTo(
            card,
            { clipPath: from, autoAlpha: 0 },
            { clipPath: 'inset(0)', autoAlpha: 1, duration: D.text, ease: E.out, overwrite: true },
          );
        const hide = (to) =>
          gsap.to(card, {
            clipPath: to,
            autoAlpha: 0,
            duration: D.base,
            ease: E.in,
            overwrite: true,
          });

        return ScrollTrigger.create({
          trigger: card,
          start: TRIGGER.start,
          end: TRIGGER.end,
          onEnter: () => reveal('inset(100% 0 0 0)'),
          onEnterBack: () => reveal('inset(0 0 100% 0)'),
          onLeave: () => hide('inset(0 0 100% 0)'),
          onLeaveBack: () => hide('inset(100% 0 0 0)'),
        });
      });

      return () => media.revert();
    },
    { scope },
  );
}
