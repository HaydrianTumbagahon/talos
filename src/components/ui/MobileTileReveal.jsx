import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { D, E, S } from '../../lib/motion.js';

gsap.registerPlugin(useGSAP);

function getMobileTileGrid() {
  const columns = 8;
  const size = Math.ceil(window.innerWidth / columns);
  return { columns, size, count: columns * Math.ceil(window.innerHeight / size) };
}

function tileClass(index) {
  if (index % 7 === 0) return 'bg-lilac';
  if (index % 3 === 0) return 'bg-black';
  return index % 2 ? 'bg-blue-500' : 'bg-blue-600';
}

export default function MobileTileReveal() {
  const root = useRef(null);
  const [grid, setGrid] = useState(getMobileTileGrid);

  useEffect(() => {
    const handleResize = () => setGrid(getMobileTileGrid());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const tiles = root.current.querySelectorAll('[data-menu-tile]');
        const reveal = gsap.fromTo(
          tiles,
          { scale: 1.02 },
          {
            scale: 0,
            duration: D.tile,
            ease: E.inOut,
            stagger: { amount: S.tiles, from: 'random' },
          },
        );
        return () => reveal.kill();
      });
      return () => media.revert();
    },
    { scope: root, dependencies: [grid], revertOnUpdate: true },
  );

  return (
    <div
      ref={root}
      className="site-nav__mobile-tiles"
      aria-hidden="true"
      style={{
        gridTemplateColumns: `repeat(${grid.columns}, ${grid.size}px)`,
        gridAutoRows: `${grid.size}px`,
      }}
    >
      {Array.from({ length: grid.count }, (_, index) => (
        <span key={index} className={tileClass(index)} data-menu-tile />
      ))}
    </div>
  );
}
