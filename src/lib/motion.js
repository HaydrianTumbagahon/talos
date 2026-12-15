import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const D = {
  micro: 0.25,
  base: 0.6,
  text: 1,
  section: 1.4,
  tile: 0.45,
  statement: 0.8,
  photo: 1.2,
  preloaderCount: 1.1,
  preloaderExpand: 0.7,
  preloaderStripes: 0.48,
  preloaderFade: 0.3,
  preloaderDither: 0.18,
  crossfade: 0.1,
  transitionOut: 0.35,
  idleBlink: 0.6,
  idleStar: 1.2,
  idleRotation: 60,
  footerRotation: 12,
  skeletonPulse: 1.2,
  ticker: 28,
  pixelStep: 0.09,
};
export const E = {
  out: 'expo.out',
  inOut: 'power3.inOut',
  in: 'power3.in',
  step: 'steps(6)',
  step4: 'steps(4)',
  step1: 'steps(1)',
  none: 'none',
};
export const S = {
  chars: 0.02,
  words: 0.05,
  lines: 0.08,
  cards: 0.12,
  tiles: 0.5,
  rings: 0.3,
  ticks: 0.04,
  lens: 0.02,
  transition: 0.02,
  preloader: 0.02,
  preloaderBlocks: 0.012,
  skeletonBlocks: 0.06,
  footerLines: 0.15,
};
export const OFFSET = { y: 60, x: 80, word: 24, titlePercent: 12, transition: 30 };
export const ALPHA = { idle: 0.3, dim: 0.35, dither: 0.05, pulse: 0.55, mosaic: 0.55 };
export const SCALE = {
  starLow: 0.9,
  starHigh: 1.1,
  ringRest: 0.95,
  photoStart: 1.15,
  cardStart: 0.8,
  starStart: 0.4,
  tile: 1.02,
};
export const RING_CIRCUMFERENCE = 2 * Math.PI * 228;
export const T = {
  start: 0,
  heroSawtooth: 0.2,
  heroRings: 0.4,
  heroTitle: 0.6,
  heroPanel: 0.8,
  heroWords: 1.2,
  heroBlackCard: 1.6,
  heroSpec: 2,
  footerDither: 0.2,
  footerBaseline: 0.4,
  footerRing: 0.6,
  takeoverStars: 0.35,
  takeoverStatement: 0.2,
  readerMeta: 0.2,
  readerBody: 0.3,
  beatStart: 0,
  beatSecond: 1,
  beatThird: 2,
};
export const PROGRESS = { beatSecond: 0.34, beatThird: 0.67 };
export const TRIGGER = { start: 'top 80%', end: 'bottom 20%' };

export function reveal(
  trigger,
  targets,
  { y = OFFSET.y, duration = D.text, stagger = S.words, ease = E.out } = {},
) {
  gsap.set([...targets], { y, autoAlpha: 0 });
  const play = (dir) =>
    gsap.fromTo(
      [...targets],
      { y: dir * y, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration, stagger, ease, overwrite: true },
    );
  const hide = (dir) =>
    gsap.to([...targets], {
      y: -dir * y * 0.5,
      autoAlpha: 0,
      duration: D.base,
      ease: E.in,
      overwrite: true,
    });

  return ScrollTrigger.create({
    trigger,
    start: TRIGGER.start,
    end: TRIGGER.end,
    onEnter: () => play(1),
    onEnterBack: () => play(-1),
    onLeave: () => hide(1),
    onLeaveBack: () => hide(-1),
  });
}

export function splitReveal(
  trigger,
  el,
  { unit = 'lines', stagger = S.lines, duration = D.text } = {},
) {
  let timeline;
  SplitText.create(el, {
    type: 'chars,words,lines',
    mask: 'lines',
    autoSplit: true,
    onSplit(self) {
      timeline?.kill();
      timeline = gsap
        .timeline({ paused: true })
        .fromTo(self[unit], { yPercent: 110 }, { yPercent: 0, duration, stagger, ease: E.out });
    },
  });
  return ScrollTrigger.create({
    trigger,
    start: TRIGGER.start,
    end: TRIGGER.end,
    onEnter: () => timeline.timeScale(1).play(),
    onEnterBack: () => timeline.timeScale(1).play(),
    onLeave: () => timeline.timeScale(2).reverse(),
    onLeaveBack: () => timeline.timeScale(2).reverse(),
  });
}

export function batchReveal(grid, itemSelector) {
  const items = grid.querySelectorAll(itemSelector);
  if (items.length === 0) return [];

  gsap.set([...items], { y: OFFSET.y, autoAlpha: 0 });

  const intro = (batch, direction) =>
    gsap.fromTo(
      batch,
      { y: direction * OFFSET.y, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: D.base,
        stagger: batch.length > 1 && batch.length <= 24 ? S.cards : 0,
        ease: E.out,
        overwrite: true,
        onComplete: () => {
          batch.forEach((item) => {
            if (!item.hasAttribute('data-load-more-new')) return;
            item.focus({ preventScroll: true });
            item.removeAttribute('data-load-more-new');
          });
        },
      },
    );
  const outro = (batch) =>
    gsap.to(batch, { autoAlpha: 0, duration: D.micro, ease: E.none, overwrite: true });

  return ScrollTrigger.batch(items, {
    start: TRIGGER.start,
    end: TRIGGER.end,
    batchMax: 24,
    onEnter: (batch) => intro(batch, 1),
    onEnterBack: (batch) => intro(batch, -1),
    onLeave: outro,
    onLeaveBack: outro,
  });
}

export function whenRevealed(fn) {
  if (document.documentElement.dataset.covering !== 'true') {
    fn();
    return () => {};
  }
  window.addEventListener('page:reveal', fn, { once: true });
  return () => window.removeEventListener('page:reveal', fn);
}
