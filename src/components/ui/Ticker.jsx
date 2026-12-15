import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TransitionLink } from '../motion/TransitionProvider.jsx';
import { D, E } from '../../lib/motion.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Ticker({ items = [], motion = true, className = '' }) {
  const root = useRef(null);
  const track = useRef(null);
  const tweenRef = useRef(null);

  useGSAP(
    () => {
      if (!motion) return undefined;
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const ticker = gsap.to(track.current, {
          xPercent: -50,
          duration: D.ticker,
          ease: E.none,
          repeat: -1,
          paused: true,
        });
        tweenRef.current = ticker;
        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => ticker.paused(!self.isActive),
        });
        ticker.paused(!trigger.isActive);
        return () => {
          trigger.kill();
          ticker.kill();
          tweenRef.current = null;
        };
      });
      return () => media.revert();
    },
    { scope: root, dependencies: [items, motion] },
  );

  const pause = () => tweenRef.current?.pause();
  const play = () => tweenRef.current?.play();

  return (
    <div
      ref={root}
      className={`ticker ${className}`.trim()}
      aria-label="Latest headlines"
      onMouseEnter={pause}
      onMouseLeave={play}
      onFocusCapture={pause}
      onBlurCapture={play}
    >
      <div ref={track} className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__copy" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
            {items.slice(0, 8).map((item, index) => (
              <TransitionLink
                key={`${item.id ?? index}-${copy}`}
                className="ticker__item"
                to={item.to ?? `/journal/${item.id ?? 'devto-123'}`}
                tabIndex={copy === 1 ? -1 : 0}
              >
                {item.title}
              </TransitionLink>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
