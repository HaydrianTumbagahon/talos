import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { talosTimeline } from '../data/talos.js';
import { D, E, S, reveal } from '../lib/motion.js';
import { ArrowLine, ConcentricIcon, Sunburst } from '../components/motifs/index.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Timeline({ compact = false }) {
  const root = useRef(null);
  const track = useRef(null);
  const yearRef = useRef(null);
  const [activeYear, setActiveYear] = useState(talosTimeline[0].year);

  useGSAP(
    () => {
      if (compact) return undefined;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        if (!root.current || !track.current) return undefined;

        const eras = [...track.current.querySelectorAll('[data-era]')];
        gsap.set(eras, { autoAlpha: 0.35 });
        gsap.set(eras[0], { autoAlpha: 1 });

        const intro = gsap.timeline({ paused: true });
        intro
          .to(
            root.current.querySelector('[data-timeline-year]'),
            {
              autoAlpha: 1,
              y: 0,
              duration: D.text,
              ease: E.out,
            },
            0,
          )
          .to(
            eras,
            {
              autoAlpha: 1,
              duration: D.base,
              stagger: S.cards,
              ease: E.out,
            },
            0.2,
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

        const pinTrigger = ScrollTrigger.create({
          trigger: root.current,
          pin: root.current,
          start: 'top top',
          end: `+=${talosTimeline.length * 100}%`,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!root.current?.isConnected || !track.current) return;
            const index = Math.min(
              talosTimeline.length - 1,
              Math.floor(self.progress * talosTimeline.length),
            );
            const nextEra = talosTimeline[index];
            setActiveYear(nextEra.year);
            if (yearRef.current) yearRef.current.textContent = String(nextEra.year);
            eras.forEach((era, eraIndex) => {
              gsap.set(era, { autoAlpha: eraIndex === index ? 1 : 0.35 });
            });
            gsap.set(track.current, {
              xPercent: -(index * (80 / (talosTimeline.length - 1))),
            });
          },
        });

        return () => {
          trigger.kill();
          pinTrigger.kill();
          intro.kill();
        };
      });

      mm.add('(max-width: 1023px)', () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        if (!root.current) return undefined;
        const eras = [...root.current.querySelectorAll('[data-era]')];
        const triggers = eras.map((era) => reveal(era, era.querySelectorAll('[data-era-copy]')));
        return () => triggers.forEach((trigger) => trigger.kill());
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [compact] },
  );

  return (
    <section
      ref={root}
      className={`timeline-section${compact ? ' timeline-section--compact' : ''}`}
      data-section
      data-archetype="D"
      aria-labelledby="timeline-title"
    >
      <header className="timeline-section__header">
        <p className="t-micro">{compact ? 'TALOS / THEN → NOW' : '05 / 10'}</p>
        <h2 id="timeline-title" className="t-display-lg">
          WHAT CHANGED SINCE 2008.
        </h2>
        {!compact && (
          <p ref={yearRef} className="timeline-section__year t-numeral tnum" data-timeline-year>
            {activeYear}
          </p>
        )}
      </header>

      <div ref={track} className="timeline-section__track">
        {talosTimeline.map((era, index) => (
          <article className="timeline-era" key={era.year} data-era={era.year}>
            {!compact && (
              <Sunburst className="timeline-era__sunburst" idle={false} fill="var(--color-ray)" />
            )}
            {!compact && <ConcentricIcon className="timeline-era__mark" size={72} tile={false} />}
            <div className="timeline-era__copy" data-era-copy>
              <p className="t-numeral tnum">{era.year}</p>
              <h3 className="t-statement">{era.title}</h3>
              <p className="t-body">{era.text}</p>
            </div>
            {!compact && index < talosTimeline.length - 1 && (
              <ArrowLine className="timeline-era__arrow" />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
