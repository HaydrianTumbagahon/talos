import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useJobs } from '../lib/data.js';
import { D, E, OFFSET, SCALE, S, T } from '../lib/motion.js';
import { LensStar, Sunburst } from '../components/motifs/index.js';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { ErrorState } from '../components/ui/ErrorState.jsx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function BlueTakeover() {
  const root = useRef(null);
  const jobs = useJobs();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;

        const statement = root.current.querySelector('[data-blue-statement]');
        const strike = root.current.querySelector('[data-blue-strike]');
        const stars = [...root.current.querySelectorAll('[data-lens-star]')];

        if (!statement || !strike) return undefined;
        gsap.set(statement, { y: OFFSET.word, autoAlpha: 0 });
        gsap.set(strike, { scaleX: 0, transformOrigin: 'left' });
        gsap.set(stars, { scaleX: SCALE.starStart, transformOrigin: '50% 50%' });

        const intro = gsap.timeline({ paused: true });
        intro
          .to(strike, { scaleX: 1, duration: D.base, ease: E.out }, T.start)
          .to(statement, { y: 0, autoAlpha: 1, duration: D.text, ease: E.out }, T.takeoverStatement)
          .to(
            stars,
            { scaleX: 1, duration: D.base, stagger: S.lens, ease: E.out },
            T.takeoverStars,
          );

        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => intro.timeScale(1).play(),
          onEnterBack: () => intro.timeScale(1).play(),
          onLeave: () => intro.timeScale(2).reverse(),
          onLeaveBack: () => intro.timeScale(2).reverse(),
        });

        const mmDesktop = gsap.matchMedia();
        mmDesktop.add('(min-width: 1024px)', () => {
          const wipe = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: '+=120%',
              scrub: true,
              pin: false,
            },
          });
          wipe.fromTo(
            root.current,
            { clipPath: 'inset(0 0 0 100%)' },
            { clipPath: 'inset(0)', ease: E.none },
          );
          return () => wipe.scrollTrigger?.kill();
        });

        return () => {
          trigger.kill();
          mmDesktop.revert();
          intro.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const remoteCount =
    jobs.status === 'ready' ? Math.round((jobs.stats?.remoteRatio ?? 0) * jobs.sampleSize) : 0;

  return (
    <section
      ref={root}
      className="blue-takeover bg-stripes"
      data-section
      data-archetype="E"
      aria-labelledby="blue-takeover-title"
    >
      <div className="blue-takeover__checker bg-check-blue" aria-hidden="true" />
      <Sunburst
        className="blue-takeover__sunburst blue-takeover__sunburst--left"
        idle={false}
        fill="var(--color-blue-700)"
      />
      <Sunburst
        className="blue-takeover__sunburst blue-takeover__sunburst--right"
        idle={false}
        fill="var(--color-blue-700)"
      />

      {jobs.status === 'loading' && (
        <div className="blue-takeover__stat" aria-busy="true">
          <Skeleton variant="hero-stat" surface="blue" />
        </div>
      )}

      {jobs.status === 'error' && <ErrorState section="REMOTE JOBS" retry={jobs.retry} />}

      {jobs.status === 'ready' && (
        <div className="blue-takeover__stat">
          <p className="blue-takeover__number t-numeral tnum">{remoteCount}</p>
          <h2 id="blue-takeover-title" className="t-display-md">
            REMOTE LISTINGS THIS WEEK
          </h2>
          <p className="t-micro">
            SAMPLE OF {jobs.sampleSize} LISTINGS FROM{' '}
            {jobs.sources?.join(' AND ') || 'AVAILABLE SOURCES'}
          </p>
        </div>
      )}

      <p className="blue-takeover__statement t-justify" data-blue-statement>
        <span>THE BEST TIME TO BUILD IS</span>
        <span className="blue-takeover__strike" data-blue-strike />
        <span>NOW.</span>
      </p>

      <div className="blue-takeover__lens" aria-label="2008 through 2026">
        {[0, 1, 2].map((row) => (
          <div className="blue-takeover__lens-row" key={row}>
            {[0, 1, 2].map((star) => (
              <LensStar key={star} width={300} height={60} fill="var(--color-black)" />
            ))}
          </div>
        ))}
        <p className="t-micro">
          2008 <span aria-hidden="true">…</span> 2026
        </p>
      </div>
    </section>
  );
}
