import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ALPHA,
  D,
  E,
  OFFSET,
  RING_CIRCUMFERENCE,
  S,
  SCALE,
  T,
  whenRevealed,
} from '../lib/motion.js';
import { cancelHeroResolve, resolveHeroPhoto } from '../lib/heroPhoto.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useHeroMotion(root) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const photo = root.current.querySelector('[data-hero-photo]');
        const photoField = root.current.querySelector('[data-layer="photo"]');
        const rings = [...root.current.querySelectorAll('.hero-poster__ring')];
        const ringCircles = [...root.current.querySelectorAll('[data-ring]')];
        const ringTicks = [...root.current.querySelectorAll('[data-tick], [data-crosshair]')];
        const words = [...root.current.querySelectorAll('[data-word]')];
        const titleLines = [
          ...root.current.querySelectorAll('.stacked-title:not(.stacked-title--blue) .stack-line'),
        ];
        const panel = root.current.querySelector('[data-layer="panel"]');
        const blackCard = root.current.querySelector('[data-layer="black-card"]');
        const spec = root.current.querySelector('.hero-spec');
        const sawtooth = root.current.querySelector('[data-sawtooth]');
        const blueBar = root.current.querySelector('.hero-poster__blue-bar');
        const lensStars = [...root.current.querySelectorAll('.hero-poster__lens-row')];
        const dither = root.current.querySelector('[data-dither-bar]');
        const pixelMosaic = root.current.querySelector('[data-pixel-mosaic]');

        gsap.set(photoField, { clipPath: 'inset(0 100% 0 0)' });
        gsap.set(photo, { scale: SCALE.photoStart, transformOrigin: '50% 50%' });
        gsap.set(sawtooth, { scaleY: 0, transformOrigin: 'bottom' });
        gsap.set(blueBar, { scaleY: 0, transformOrigin: 'bottom' });
        gsap.set(ringCircles, {
          strokeDasharray: RING_CIRCUMFERENCE,
          strokeDashoffset: RING_CIRCUMFERENCE,
        });
        gsap.set(ringTicks, { autoAlpha: 0 });
        gsap.set(words, { y: OFFSET.word, autoAlpha: 0 });
        gsap.set(titleLines, {
          xPercent: (index) => (index % 2 === 0 ? -OFFSET.titlePercent : OFFSET.titlePercent),
        });
        gsap.set(panel, { clipPath: 'inset(0 0 0 100%)' });
        gsap.set(blackCard, { yPercent: -100, autoAlpha: 0 });
        gsap.set(spec, { clipPath: 'inset(100% 0 0 0)', autoAlpha: 0 });
        gsap.set(lensStars, { scaleX: SCALE.starStart, transformOrigin: '50% 50%' });
        gsap.set(dither, { autoAlpha: 0 });
        gsap.set(pixelMosaic, { autoAlpha: 0 });

        const intro = gsap.timeline({ paused: true });
        intro
          .call(() => resolveHeroPhoto(photoField, photo), null, T.start)
          .to(photoField, { clipPath: 'inset(0)', duration: D.text, ease: E.out }, T.start)
          .to(photo, { scale: 1, duration: D.photo, ease: E.out }, T.start)
          .to(sawtooth, { scaleY: 1, duration: D.base, ease: E.out }, T.heroSawtooth)
          .to(blueBar, { scaleY: 1, duration: D.base, ease: E.out }, T.heroSawtooth)
          .to(
            ringCircles,
            { strokeDashoffset: 0, duration: D.base, stagger: S.rings, ease: E.out },
            T.heroRings,
          )
          .to(
            ringTicks,
            { autoAlpha: 1, duration: D.micro, ease: E.step4, stagger: S.ticks },
            T.heroRings,
          )
          .to(
            titleLines,
            { xPercent: 0, duration: D.text, ease: E.out, stagger: S.lines },
            T.heroTitle,
          )
          .to(
            pixelMosaic,
            { autoAlpha: ALPHA.mosaic, duration: D.micro, ease: E.step4 },
            T.heroTitle,
          )
          .to(panel, { clipPath: 'inset(0)', duration: D.base, ease: E.out }, T.heroPanel)
          .to(lensStars, { scaleX: 1, duration: D.base, ease: E.out, stagger: S.lens }, T.heroWords)
          .to(
            words,
            { y: 0, autoAlpha: 1, duration: D.statement, ease: E.out, stagger: S.words },
            T.heroWords,
          )
          .to(
            blackCard,
            { yPercent: 0, autoAlpha: 1, duration: D.text, ease: E.out },
            T.heroBlackCard,
          )
          .to(
            spec,
            { clipPath: 'inset(0)', autoAlpha: 1, duration: D.base, ease: E.out },
            T.heroSpec,
          )
          .to(dither, { autoAlpha: 1, duration: D.micro, ease: E.step }, T.heroSpec);

        let introStarted = false;
        const startIntro = () => {
          introStarted = true;
          intro.timeScale(1).play(T.start);
        };
        const removeRevealListener = whenRevealed(startIntro);

        const replayTrigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => {
            if (!introStarted) startIntro();
            else intro.timeScale(1).play();
          },
          onEnterBack: () => intro.timeScale(1).play(),
          onLeave: () => {
            if (!root.current?.isConnected) return;
            gsap.to(rings, {
              scale: SCALE.starLow,
              autoAlpha: 0,
              duration: D.base,
              ease: E.in,
              overwrite: true,
            });
            gsap.to(titleLines, {
              xPercent: (index) => (index % 2 === 0 ? -OFFSET.titlePercent : OFFSET.titlePercent),
              duration: D.base,
              ease: E.in,
              overwrite: true,
            });
          },
          onLeaveBack: () => {
            if (!root.current?.isConnected) return;
            gsap.to(rings, {
              scale: 1,
              autoAlpha: 1,
              duration: D.base,
              ease: E.out,
              overwrite: true,
            });
            gsap.to(titleLines, { xPercent: 0, duration: D.base, ease: E.out, overwrite: true });
          },
        });

        return () => {
          cancelHeroResolve(photoField);
          removeRevealListener();
          replayTrigger.kill();
          intro.kill();
        };
      });

      mm.add(
        { wide: '(min-width: 768px)', ok: '(prefers-reduced-motion: no-preference)' },
        (context) => {
          if (!root.current || !context.conditions.wide || !context.conditions.ok) return undefined;
          const photo = root.current.querySelector('[data-layer="photo"]');
          const panel = root.current.querySelector('[data-layer="panel"]');
          const rings = root.current.querySelector('[data-layer="rings"]');
          const scatter = [...root.current.querySelectorAll('[data-scatter-statement]')];
          const marks = [
            ...root.current.querySelectorAll('[data-pixel-mosaic], [data-tick], [data-sawtooth]'),
          ];

          const parallax = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
          parallax
            .to(photo, { yPercent: -6, ease: E.none }, T.start)
            .to(panel, { yPercent: 4, ease: E.none }, T.start)
            .to(scatter, { yPercent: -14, ease: E.none }, T.start)
            .to(marks, { yPercent: -24, ease: E.none }, T.start)
            .to(rings, { yPercent: 0, ease: E.none }, T.start);

          return () => parallax.scrollTrigger?.kill();
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );
}
