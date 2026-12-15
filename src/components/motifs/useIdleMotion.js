import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useIdleMotion(scope, from, to, enabled = true) {
  useGSAP(
    () => {
      if (!enabled) return undefined;
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const target = scope.current;
        if (!target) return undefined;

        const tween = gsap.fromTo(target, from, { ...to, paused: true });
        const trigger = ScrollTrigger.create({
          trigger: target,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => tween.paused(!self.isActive),
        });
        tween.paused(!trigger.isActive);

        return () => {
          trigger.kill();
          tween.kill();
        };
      });

      return () => media.revert();
    },
    { scope, dependencies: [enabled] },
  );
}
