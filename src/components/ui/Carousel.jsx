import { useId, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Button } from './Button.jsx';
import { D, E, S } from '../../lib/motion.js';

export function Carousel({ items = [], renderSlide, className = '' }) {
  const trackRef = useRef(null);
  const trackId = useId();
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set([...trackRef.current.querySelectorAll('[data-carousel-slide]')], {
          clipPath: 'inset(100% 0 0 0)',
          autoAlpha: 0,
        });
        const reveal = gsap.to([...trackRef.current.querySelectorAll('[data-carousel-slide]')], {
          clipPath: 'inset(0)',
          autoAlpha: 1,
          duration: D.base,
          stagger: S.cards,
          ease: E.out,
        });
        return () => reveal.kill();
      });
      return () => media.revert();
    },
    { scope: trackRef, dependencies: [items] },
  );

  const getSlides = () => [...trackRef.current.querySelectorAll('[data-carousel-slide]')];

  const scrollToIndex = (index) => {
    if (!trackRef.current || items.length === 0) return;
    const next = Math.max(0, Math.min(items.length - 1, index));
    const slide = getSlides()[next];
    slide?.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'start' });
    setActive(next);
  };

  const handleScroll = () => {
    if (!trackRef.current) return;
    const trackLeft = trackRef.current.getBoundingClientRect().left;
    const slides = getSlides();
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const current = Math.abs(slide.getBoundingClientRect().left - trackLeft);
      if (current < distance) {
        distance = current;
        nearest = index;
      }
    });
    setActive(nearest);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToIndex(active - 1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToIndex(active + 1);
    }
  };

  return (
    <section
      className={`carousel ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label="Latest journal stories"
      tabIndex="0"
      onKeyDown={handleKeyDown}
    >
      <div
        id={trackId}
        ref={trackRef}
        className="carousel__track"
        data-lenis-prevent
        onScroll={handleScroll}
      >
        {items.map((item, index) => (
          <article
            key={item.id ?? index}
            className="carousel__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            aria-current={index === active ? 'true' : undefined}
            data-carousel-slide
          >
            {renderSlide ? renderSlide(item, index) : null}
          </article>
        ))}
      </div>
      <div className="carousel__controls">
        <Button
          circle
          aria-label="Previous slide"
          aria-controls={trackId}
          disabled={items.length === 0 || active === 0}
          onClick={() => scrollToIndex(active - 1)}
          variant="outline"
        />
        <span className="t-numeral carousel__counter tnum">
          {String(items.length === 0 ? 0 : active + 1).padStart(2, '0')} /{' '}
          {String(items.length).padStart(2, '0')}
        </span>
        <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          Slide {items.length === 0 ? 0 : active + 1} of {items.length}
        </span>
        <Button
          circle
          aria-label="Next slide"
          aria-controls={trackId}
          disabled={items.length === 0 || active >= items.length - 1}
          onClick={() => scrollToIndex(active + 1)}
          variant="outline"
        />
      </div>
    </section>
  );
}
