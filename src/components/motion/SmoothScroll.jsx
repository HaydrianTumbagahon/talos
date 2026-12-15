import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis, setLenis } from './runtime.js';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }) {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;

    const stopRaf = (current) => {
      gsap.ticker.remove(raf);
      current.off('scroll', ScrollTrigger.update);
      current.destroy();
      if (getLenis() === current) setLenis(null);
    };
    const raf = (time) => lenis?.raf(time * 1000);
    const startLenis = () => {
      if (lenis || preference.matches) return;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: true });
      setLenis(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      if (document.documentElement.dataset.covering === 'true') lenis.stop();
    };
    const stopLenis = () => {
      if (!lenis) return;
      const current = lenis;
      lenis = null;
      stopRaf(current);
    };
    const syncPreference = () => {
      if (preference.matches) stopLenis();
      else startLenis();
    };

    syncPreference();
    preference.addEventListener('change', syncPreference);

    return () => {
      preference.removeEventListener('change', syncPreference);
      stopLenis();
    };
  }, []);

  return children;
}
