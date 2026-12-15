import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { splitReveal, whenRevealed } from '../../lib/motion.js';

gsap.registerPlugin(useGSAP);

export default function SplitHeading({ children, className = 't-display-lg', as = 'h1' }) {
  const heading = useRef(null);
  const Heading = as;

  useGSAP(
    (_, contextSafe) => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        let trigger;
        let frame;
        const start = contextSafe(() => {
          trigger = splitReveal(heading.current, heading.current, { unit: 'lines' });
        });
        const scheduleStart = () => {
          frame = requestAnimationFrame(start);
        };
        const removeRevealListener = whenRevealed(scheduleStart);

        return () => {
          removeRevealListener();
          cancelAnimationFrame(frame);
          trigger?.kill();
        };
      });

      return () => media.revert();
    },
    { scope: heading },
  );

  return (
    <Heading
      ref={heading}
      aria-label={children}
      className={className}
      tabIndex={-1}
      data-split-heading
    >
      {children}
    </Heading>
  );
}
