import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLine, DitherBar } from '../motifs/index.js';
import { useIdleMotion } from '../motifs/useIdleMotion.js';
import { getLenis } from '../motion/runtime.js';
import { Button } from './Button.jsx';
import { D, E, S, T } from '../../lib/motion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Footer() {
  const root = useRef(null);
  const topIcon = useRef(null);
  useIdleMotion(
    topIcon,
    { rotate: 0, transformOrigin: '50% 50%' },
    { rotate: 360, duration: D.footerRotation, ease: E.none, repeat: -1 },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const closing = root.current.querySelector('.site-footer__closing');
        const dither = [...root.current.querySelectorAll('[data-dither-block]')];
        const baseline = root.current.querySelector('.site-footer__baseline');
        const top = root.current.querySelector('.site-footer__top');

        gsap.set(closing, { yPercent: 110, autoAlpha: 0 });
        gsap.set(dither, { opacity: 0.05 });
        gsap.set(baseline, { scaleX: 0, transformOrigin: 'left' });
        gsap.set(top, { autoAlpha: 0, scale: 0.8, transformOrigin: '50% 50%' });

        const intro = gsap.timeline({ paused: true });
        intro
          .to(
            closing,
            { yPercent: 0, autoAlpha: 1, duration: D.text, stagger: S.footerLines, ease: E.out },
            0,
          )
          .to(
            dither,
            {
              opacity: 1,
              duration: D.micro,
              stagger: { each: S.preloaderBlocks, from: 'start' },
              ease: E.step,
            },
            T.footerDither,
          )
          .to(baseline, { scaleX: 1, duration: D.base, ease: E.out }, T.footerBaseline)
          .to(top, { scale: 1, autoAlpha: 1, duration: D.base, ease: E.out }, T.footerRing);

        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => intro.timeScale(1).play(),
          onEnterBack: () => intro.timeScale(1).play(),
          onLeave: () => intro.timeScale(2).reverse(),
          onLeaveBack: () => intro.timeScale(2).reverse(),
        });

        return () => {
          trigger.kill();
          intro.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const goToTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={root} className="site-footer">
      <p className="t-serif site-footer__closing">
        STUCK IN
        <span>LEGACY CODE.</span>
      </p>
      <div className="site-footer__dither">
        <DitherBar blocks={48} />
      </div>
      <div className="site-footer__baseline" />
      <div className="site-footer__bottom">
        <div className="site-footer__credits t-micro">
          <span>TALOS IS A FICTIONAL COMPANY — DEMO PROJECT</span>
          <span>MADE BY HADES.DEV</span>
          <span>INSPIRED BY THE &quot;NOSTALGIA&quot; POSTER BY ECHO</span>
        </div>
        <ArrowLine className="site-footer__arrow" />
        <Button
          aria-label="Back to top"
          className="site-footer__top"
          circle
          iconRef={topIcon}
          onClick={goToTop}
          size="lg"
          variant="outline"
        />
      </div>
    </footer>
  );
}
