import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScopeRing } from '../components/motifs/index.js';
import ScatterStatement from '../components/motion/ScatterStatement.jsx';
import { ArrowLine } from '../components/motifs/index.js';
import { ALPHA, D, E, OFFSET, PROGRESS, SCALE, T, reveal } from '../lib/motion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const beats = [
  {
    label: 'AI',
    degreeLeft: '180',
    degreeRight: '270',
    claim: 'AI NOW FINDS SIGNAL, BUT TRUST STILL DEPENDS ON PEOPLE.',
    words: [
      { text: 'AI', col: 2, row: 3, align: 'left' },
      { text: 'SIGNAL', col: 7, row: 5, align: 'right' },
    ],
  },
  {
    label: 'WEB',
    degreeLeft: '180',
    degreeRight: '270',
    claim: 'WEB STACKS SHIP FASTER WITHOUT FORGETTING WHERE THE CODE RAN.',
    words: [
      { text: 'WEB', col: 2, row: 3, align: 'left' },
      { text: 'STACKS', col: 7, row: 5, align: 'right' },
    ],
  },
  {
    label: 'APPS',
    degreeLeft: '180',
    degreeRight: '270',
    claim: 'APPS CONNECT WORK, BUT OWNERSHIP STAYS LOCAL.',
    words: [
      { text: 'APPS', col: 2, row: 3, align: 'left' },
      { text: 'LOCAL', col: 7, row: 5, align: 'right' },
    ],
  },
];

export default function PinnedQuestion() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (!root.current) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const beatElements = [...root.current.querySelectorAll('[data-beat]')];
        const ringElements = beatElements.map((beat) =>
          beat.querySelector('.pinned-question__ring'),
        );
        const copyElements = beatElements.map((beat) =>
          beat.querySelector('.pinned-question__copy'),
        );

        gsap.set(ringElements, {
          autoAlpha: ALPHA.dim,
          scale: SCALE.ringRest,
          transformOrigin: '50% 50%',
        });
        gsap.set(ringElements[0], { autoAlpha: 1, scale: 1 });
        gsap.set(copyElements, { autoAlpha: ALPHA.dim });
        gsap.set(copyElements[0], { autoAlpha: 1 });

        beatElements.forEach((beat) => {
          gsap.set([...beat.querySelectorAll('[data-word]')], { y: OFFSET.word, autoAlpha: 0 });
        });

        const degreeForBeat = (beatIndex) => {
          const values = [
            ['180', '270'],
            ['200', '260'],
            ['210', '250'],
          ];
          return values[beatIndex] ?? values[0];
        };

        const setBeatState = (beatIndex) => {
          ringElements.forEach((ring, index) => {
            gsap.set(ring, {
              autoAlpha: index === beatIndex || beatIndex === 2 ? 1 : ALPHA.dim,
              scale: index === beatIndex ? 1 : SCALE.ringRest,
            });
            const degreeLeft = ring.querySelector('[data-degree-left]');
            const degreeRight = ring.querySelector('[data-degree-right]');
            if (degreeLeft)
              degreeLeft.textContent = degreeForBeat(index === beatIndex ? beatIndex : 0)[0];
            if (degreeRight)
              degreeRight.textContent = degreeForBeat(index === beatIndex ? beatIndex : 0)[1];
          });
          copyElements.forEach((copy, index) => {
            gsap.set(copy, { autoAlpha: index === beatIndex || beatIndex === 2 ? 1 : ALPHA.dim });
          });
        };

        setBeatState(0);

        const timeline = gsap.timeline({ paused: true });
        const pinTrigger = ScrollTrigger.create({
          trigger: root.current,
          pin: root.current,
          start: 'top top',
          end: '+=300%',
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnter: () => setBeatState(0),
          onEnterBack: () => setBeatState(0),
          onLeave: () => {
            if (!root.current?.isConnected) return;
            gsap.to(ringElements, {
              scale: SCALE.ringRest,
              autoAlpha: ALPHA.dim,
              duration: D.base,
              ease: E.in,
            });
          },
          onLeaveBack: () => {
            if (!root.current?.isConnected) return;
            gsap.to(ringElements, { scale: 1, autoAlpha: 1, duration: D.base, ease: E.out });
          },
          onUpdate: (self) => {
            if (!root.current?.isConnected) return;
            const beatIndex =
              self.progress < PROGRESS.beatSecond ? 0 : self.progress < PROGRESS.beatThird ? 1 : 2;
            setBeatState(beatIndex);
            timeline.progress(self.progress);
          },
        });

        timeline
          .to(
            ringElements[0].querySelector('[data-crosshair]'),
            { rotation: 90, transformOrigin: '50% 50%' },
            T.beatStart,
          )
          .to(
            [...ringElements[0].querySelectorAll('[data-tick]')],
            { opacity: ALPHA.idle, duration: D.micro, ease: E.step4 },
            T.beatStart,
          )
          .to(
            [...beatElements[0].querySelectorAll('[data-word]')],
            { y: 0, autoAlpha: 1, duration: D.text, ease: E.out },
            T.beatStart,
          )
          .to(ringElements[1], { autoAlpha: 1, scale: 1 }, T.beatSecond)
          .to(ringElements[0], { autoAlpha: ALPHA.dim, scale: SCALE.ringRest }, T.beatSecond)
          .to(
            ringElements[1].querySelector('[data-crosshair]'),
            { rotation: 90, transformOrigin: '50% 50%' },
            T.beatSecond,
          )
          .to(
            [...ringElements[1].querySelectorAll('[data-tick]')],
            { opacity: ALPHA.idle, duration: D.micro, ease: E.step4 },
            T.beatSecond,
          )
          .to(
            [...beatElements[1].querySelectorAll('[data-word]')],
            { y: 0, autoAlpha: 1, duration: D.text, ease: E.out },
            T.beatSecond,
          )
          .to(ringElements, { autoAlpha: 1, scale: 1 }, T.beatThird)
          .to(
            ringElements[2].querySelector('[data-crosshair]'),
            { rotation: 90, transformOrigin: '50% 50%' },
            T.beatThird,
          )
          .to(
            [...ringElements[2].querySelectorAll('[data-tick]')],
            { opacity: ALPHA.idle, duration: D.micro, ease: E.step4 },
            T.beatThird,
          )
          .to(
            [...beatElements[2].querySelectorAll('[data-word]')],
            { y: 0, autoAlpha: 1, duration: D.text, ease: E.out },
            T.beatThird,
          )
          .to(
            [...root.current.querySelectorAll('[data-arrow-progress], [data-arrow-head]')],
            { scaleX: 1, duration: D.base, ease: E.out },
            T.beatThird,
          );

        return () => {
          pinTrigger.kill();
          timeline.kill();
        };
      });

      mm.add('(max-width: 1023px)', () => {
        if (!root.current) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        const triggers = [...root.current.querySelectorAll('[data-beat]')].map((beat) =>
          reveal(beat, [
            beat.querySelector('.pinned-question__ring'),
            beat.querySelector('.pinned-question__copy'),
          ]),
        );
        return () => triggers.forEach((trigger) => trigger.kill());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="pinned-question"
      data-section
      data-archetype="C"
      aria-labelledby="pinned-question-title"
    >
      <header className="pinned-question__header">
        <p className="t-micro">03 / 10</p>
        <h2 id="pinned-question-title" className="t-display-lg">
          WHAT CHANGED SINCE 2008.
        </h2>
      </header>
      <div className="pinned-question__beats">
        {beats.map((beat, index) => (
          <article className="pinned-question__beat" key={beat.label} data-beat={index + 1}>
            <div className="pinned-question__ring" data-ring-index={index + 1}>
              <ScopeRing
                size={480}
                numeral={beat.label}
                labelLeft={beat.degreeLeft}
                labelRight={beat.degreeRight}
                ringText={`TALOS *** ${beat.label} *** 2026`}
              />
              <ScatterStatement
                words={beat.words}
                label={beat.label}
                className="pinned-question__statement"
              />
            </div>
            <div className="pinned-question__copy">
              <p className="t-numeral tnum">0{index + 1}</p>
              <p className="t-statement">{beat.claim}</p>
              <ArrowLine orientation="horizontal" startLabel="LEGACY" endLabel="NOW" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
