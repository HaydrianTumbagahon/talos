import { cloneElement, isValidElement, useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { D, E, OFFSET, S, SCALE, T } from '../../lib/motion.js';
import { TransitionContext } from './TransitionContext.js';
import { getLenis } from './runtime.js';
import { TransitionLink } from './TransitionLink.jsx';

export { TransitionLink };

function getTileGrid() {
  const columns = window.innerWidth < 768 ? 8 : 16;
  const size = Math.ceil(window.innerWidth / columns);
  return { columns, size, count: columns * Math.ceil(window.innerHeight / size) };
}

function getTileClass(index) {
  if (index % 7 === 0) return 'bg-lilac';
  if (index % 3 === 0) return 'bg-black';
  return index % 2 ? 'bg-blue-500' : 'bg-blue-600';
}

function setCovering(active) {
  if (active) document.documentElement.dataset.covering = 'true';
  else delete document.documentElement.dataset.covering;
}

function scrollToTop() {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo({ top: 0, behavior: 'auto' });
}

function focusPageHeading() {
  document.querySelector('[data-page] h1')?.focus({ preventScroll: true });
}

function afterPageMount(previousPage, callback) {
  const waitForPage = () => {
    const currentPage = document.querySelector('[data-page]');
    if (!currentPage || currentPage === previousPage) {
      requestAnimationFrame(waitForPage);
      return;
    }
    callback(currentPage);
  };

  requestAnimationFrame(waitForPage);
}

export function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const overlay = useRef(null);
  const busy = useRef(false);
  const resizeTimer = useRef(null);
  const lastLocationKey = useRef(location.key);
  const [grid, setGrid] = useState(getTileGrid);

  useEffect(() => {
    const handleResize = () => {
      if (busy.current) return;
      window.clearTimeout(resizeTimer.current);
      resizeTimer.current = window.setTimeout(() => {
        if (!busy.current) setGrid(getTileGrid());
      }, 200);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.clearTimeout(resizeTimer.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (lastLocationKey.current === location.key) return;
    lastLocationKey.current = location.key;
    if (busy.current) return;

    scrollToTop();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        focusPageHeading();
      }),
    );
  }, [location.key]);

  const go = useCallback(
    (to) => {
      if (busy.current || `${location.pathname}${location.search}` === to) return;
      busy.current = true;
      setCovering(true);
      getLenis()?.stop();

      const finish = () => {
        gsap.set(overlay.current, { pointerEvents: 'none' });
        getLenis()?.start();
        setGrid(getTileGrid());
        busy.current = false;
      };
      const revealPage = () => {
        ScrollTrigger.refresh();
        setCovering(false);
        window.dispatchEvent(new Event('page:reveal'));
      };
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        const previousPage = document.querySelector('[data-page]');
        const outgoing = document.querySelectorAll('[data-out]');
        gsap.to([...outgoing], {
          autoAlpha: 0,
          duration: D.crossfade,
          ease: E.none,
          onComplete: () => {
            navigate(to);
            scrollToTop();
            afterPageMount(previousPage, (currentPage) => {
              revealPage();
              const incoming = currentPage.querySelectorAll('[data-out]');
              gsap.fromTo(
                [...incoming],
                { autoAlpha: 0 },
                {
                  autoAlpha: 1,
                  duration: D.crossfade,
                  ease: E.none,
                  onComplete: () => {
                    focusPageHeading();
                    finish();
                  },
                },
              );
            });
          },
        });
        return;
      }

      const tiles = [...overlay.current.querySelectorAll('[data-tile]')];
      const previousPage = document.querySelector('[data-page]');
      const stagger = { amount: S.tiles, from: 'random' };
      gsap.set(overlay.current, { pointerEvents: 'all' });

      let timeline;
      timeline = gsap
        .timeline({ paused: true, onComplete: finish })
        .to(
          [...document.querySelectorAll('[data-out]')],
          {
            autoAlpha: 0,
            y: -OFFSET.transition,
            duration: D.transitionOut,
            ease: E.in,
            stagger: S.transition,
          },
          0,
        )
        .to(tiles, { scale: SCALE.tile, duration: D.tile, ease: E.inOut, stagger }, T.start)
        .add(() => {
          navigate(to);
          scrollToTop();
          timeline.pause();
          afterPageMount(previousPage, () => {
            revealPage();
            focusPageHeading();
            timeline.play();
          });
        })
        .to(tiles, { scale: 0, duration: D.tile, ease: E.inOut, stagger });

      timeline.play(0);
    },
    [location.pathname, location.search, navigate],
  );
  const routedChildren = isValidElement(children)
    ? cloneElement(children, { routerLocation: location })
    : children;

  return (
    <TransitionContext.Provider value={{ go }}>
      {routedChildren}
      <div
        ref={overlay}
        aria-hidden="true"
        className="transition-cover"
        style={{
          gridTemplateColumns: `repeat(${grid.columns}, ${grid.size}px)`,
          gridAutoRows: `${grid.size}px`,
        }}
      >
        {Array.from({ length: grid.count }, (_, index) => (
          <div
            key={index}
            className={getTileClass(index)}
            data-tile
            style={{ transform: 'scale(0)' }}
          />
        ))}
      </div>
    </TransitionContext.Provider>
  );
}
