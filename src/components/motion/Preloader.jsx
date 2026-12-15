import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DitherBar, ScopeRing } from '../motifs/index.js';
import { D, E, S } from '../../lib/motion.js';
import { getLenis } from './runtime.js';

gsap.registerPlugin(useGSAP);

const SESSION_KEY = 'talos-preloader-complete';
function hasCompleted() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function markCompleted() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, 'true');
  } catch {
    return;
  }
}

export default function Preloader() {
  const root = useRef(null);
  const ring = useRef(null);
  const blue = useRef(null);
  const stripes = useRef(null);
  const counter = useRef(null);
  const finished = useRef(false);
  const [playing, setPlaying] = useState(() => !hasCompleted());

  useGSAP(
    () => {
      const releaseCover = () => {
        delete document.documentElement.dataset.covering;
        window.dispatchEvent(new Event('page:reveal'));
      };
      const complete = () => {
        if (finished.current) return;
        finished.current = true;
        markCompleted();
        releaseCover();
        getLenis()?.start();
        setPlaying(false);
      };

      if (!playing) {
        releaseCover();
        return;
      }

      const media = gsap.matchMedia();
      media.add(
        {
          reduced: '(prefers-reduced-motion: reduce)',
          standard: '(prefers-reduced-motion: no-preference)',
        },
        ({ conditions }) => {
          if (hasCompleted()) {
            complete();
            return undefined;
          }

          if (conditions.reduced) {
            const fade = gsap.to(root.current, {
              autoAlpha: 0,
              duration: D.preloaderFade,
              ease: E.none,
              onComplete: complete,
            });
            return () => fade.kill();
          }

          const ringCircle = ring.current.querySelector('[data-ring]');
          const ditherBlocks = [...root.current.querySelectorAll('[data-dither-block]')];
          const stripeColumns = [...stripes.current.querySelectorAll('[data-preloader-stripe]')];
          const circumference = 2 * Math.PI * 228;
          const progress = { value: 0 };

          gsap.set(ringCircle, {
            strokeDasharray: circumference,
            strokeDashoffset: circumference,
          });
          gsap.set(stripes.current, { autoAlpha: 0, scaleY: 1, transformOrigin: 'bottom' });

          const timeline = gsap.timeline({ onComplete: complete });
          timeline
            .to(
              progress,
              {
                value: 100,
                duration: D.preloaderCount,
                ease: E.none,
                onUpdate: () => {
                  counter.current.textContent = String(Math.floor(progress.value)).padStart(2, '0');
                },
              },
              0,
            )
            .to(ringCircle, { strokeDashoffset: 0, duration: D.preloaderCount, ease: E.none }, 0)
            .to(
              ditherBlocks,
              {
                opacity: 1,
                duration: D.preloaderDither,
                ease: E.step,
                stagger: { each: S.preloaderBlocks, from: 'start' },
              },
              0,
            )
            .to(
              blue.current,
              { clipPath: 'circle(100vmax at 50% 50%)', duration: D.preloaderExpand, ease: E.in },
              D.preloaderCount,
            )
            .to(
              ring.current,
              { scale: 4, duration: D.preloaderExpand, ease: E.in, transformOrigin: '50% 50%' },
              D.preloaderCount,
            )
            .set(stripes.current, { autoAlpha: 1, scaleY: 1 }, D.preloaderCount + D.preloaderExpand)
            .set(blue.current, { autoAlpha: 0 }, D.preloaderCount + D.preloaderExpand)
            .to(
              stripeColumns,
              {
                scaleY: 0,
                duration: D.preloaderStripes,
                ease: E.none,
                stagger: S.preloader,
                transformOrigin: 'bottom',
              },
              D.preloaderCount + D.preloaderExpand,
            );

          return () => timeline.kill();
        },
      );

      return () => media.revert();
    },
    { scope: root },
  );

  const ringSize = Math.min(Math.min(window.innerWidth, window.innerHeight) * 0.7, 480);

  return (
    <div ref={root} aria-hidden="true" className="preloader" hidden={!playing}>
      <div ref={blue} className="preloader__blue" />
      <div ref={ring} className="preloader__ring">
        <ScopeRing size={ringSize} numeral="" />
        <span ref={counter} className="t-numeral preloader__counter">
          00
        </span>
      </div>
      <div ref={stripes} className="preloader__stripes">
        {Array.from({ length: 17 }, (_, index) => (
          <span
            key={index}
            style={{
              backgroundColor: index % 2 === 0 ? 'var(--color-blue-500)' : 'var(--color-blue-600)',
            }}
            data-preloader-stripe
          />
        ))}
      </div>
      <div className="preloader__dither">
        <DitherBar blocks={32} />
      </div>
    </div>
  );
}
