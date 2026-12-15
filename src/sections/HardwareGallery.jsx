import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { D, E } from '../lib/motion.js';
import { Gallery } from '../components/ui/Gallery.jsx';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const hardwareItems = [
  {
    id: 'headphones',
    caption: 'OVER-EAR HEADPHONES',
    alt: 'Grayscale over-ear headphones category',
    seed: 'talos-headphones',
    width: 800,
    height: 800,
    aspect: '1:1',
  },
  {
    id: 'wireless-earphones',
    caption: 'WIRELESS EARPHONES',
    alt: 'Grayscale wireless earphones category',
    seed: 'talos-wireless-earphones',
    width: 800,
    height: 1200,
    aspect: '2:3',
  },
  {
    id: 'desk-monitor',
    caption: 'DESKTOP MONITOR',
    alt: 'Grayscale desktop monitor category',
    seed: 'talos-desktop-monitor',
    width: 1200,
    height: 675,
    aspect: '16:9',
  },
  {
    id: 'input-device',
    caption: 'KEYBOARD OR HANDHELD INPUT',
    alt: 'Grayscale keyboard or handheld input category',
    seed: 'talos-input-device',
    width: 800,
    height: 800,
    aspect: '1:1',
  },
];

export default function HardwareGallery() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const gallery = root.current.querySelector('.gallery');
        if (!gallery) return undefined;
        gsap.set(gallery, { scaleY: 1, transformOrigin: 'top' });

        gsap.set(gallery, { clipPath: 'inset(100% 0 0 0)', autoAlpha: 0 });
        const intro = gsap.timeline({ paused: true });
        intro.to(gallery, {
          clipPath: 'inset(0)',
          autoAlpha: 1,
          duration: D.base,
          ease: E.out,
        });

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

  return (
    <section
      ref={root}
      className="hardware-gallery"
      data-section
      data-archetype="gallery"
      aria-labelledby="hardware-gallery-title"
    >
      <SectionHeader
        number="08 / 10"
        title="HARDWARE FIELD"
        claim="CATEGORY PHOTOS, REAL PRODUCT QUESTIONS"
      />
      <Gallery items={hardwareItems} />
    </section>
  );
}
