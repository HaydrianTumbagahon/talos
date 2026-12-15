import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFeed } from '../lib/data.js';
import { D, E, S, splitReveal } from '../lib/motion.js';
import { Carousel } from '../components/ui/Carousel.jsx';
import { ArticleCard } from '../components/ui/ArticleCard.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { ErrorState } from '../components/ui/ErrorState.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function LatestJournal() {
  const root = useRef(null);
  const feed = useFeed('all');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const heading = root.current.querySelector('[data-latest-heading]');
        const carousel = root.current.querySelector('.carousel__track');
        if (!heading) return undefined;
        const headingTrigger = splitReveal(root.current, heading, {
          unit: 'lines',
          stagger: S.lines,
        });
        if (!carousel) return () => headingTrigger.kill();
        gsap.set(carousel, { clipPath: 'inset(0 100% 0 0)', autoAlpha: 0 });
        const reveal = gsap.timeline({ paused: true });
        reveal.to(
          carousel,
          { clipPath: 'inset(0)', autoAlpha: 1, duration: D.text, ease: E.out },
          0,
        );

        const triggerState = ScrollTrigger.create({
          trigger: root.current,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => reveal.timeScale(1).play(),
          onEnterBack: () => reveal.timeScale(1).play(),
          onLeave: () => reveal.timeScale(2).reverse(),
          onLeaveBack: () => reveal.timeScale(2).reverse(),
        });

        return () => {
          headingTrigger.kill();
          triggerState.kill();
          reveal.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [feed.status] },
  );

  const items = feed.status === 'ready' ? feed.data.slice(0, 8) : [];

  return (
    <section
      ref={root}
      className="latest-journal"
      data-section
      data-archetype="carousel"
      aria-labelledby="latest-journal-title"
    >
      <div data-latest-heading>
        <SectionHeader
          number="04 / 10"
          title="LATEST JOURNAL"
          claim="STORIES MOVING THROUGH THE CURRENT STACK"
        />
      </div>

      {feed.status === 'loading' && (
        <div className="latest-journal__loading" aria-busy="true">
          {[0, 1, 2].map((item) => (
            <Skeleton key={item} variant="card-photo" surface="black" />
          ))}
        </div>
      )}

      {feed.status === 'error' && <ErrorState section="LATEST JOURNAL" retry={feed.retry} />}

      {feed.status === 'ready' && items.length === 0 && (
        <EmptyState hint="NO JOURNAL STORIES HAVE ARRIVED." />
      )}

      {feed.status === 'ready' && items.length > 0 && (
        <Carousel
          items={items}
          renderSlide={(article, index) => <ArticleCard article={article} index={index} />}
        />
      )}
    </section>
  );
}
