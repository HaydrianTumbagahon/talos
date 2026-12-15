import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFeed } from '../lib/data.js';
import { batchReveal, D, E } from '../lib/motion.js';
import { ArticleCard } from '../components/ui/ArticleCard.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { ErrorState } from '../components/ui/ErrorState.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { Button } from '../components/ui/Button.jsx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function LatestFeed() {
  const root = useRef(null);
  const grid = useRef(null);
  const feed = useFeed('all');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const sunburst = root.current.querySelector('[data-latest-feed-sunburst]');
        if (sunburst) {
          gsap.set(sunburst, { rotate: -45, scale: 0.8, transformOrigin: '50% 50%' });
          gsap.to(sunburst, { rotate: 0, scale: 1, duration: D.text, ease: E.out });
        }

        if (grid.current) {
          batchReveal(grid.current, '[data-feed-card]');
        }
        return () => {};
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [feed.status, feed.data] },
  );

  const items = feed.status === 'ready' ? feed.data.slice(0, 9) : [];

  return (
    <section
      ref={root}
      className="latest-feed"
      data-section
      data-archetype="F"
      aria-labelledby="latest-feed-title"
    >
      <div className="latest-feed__sunburst" data-latest-feed-sunburst aria-hidden="true" />
      <SectionHeader
        number="09 / 10"
        title="LATEST FEED"
        claim="NINE CURRENT STORIES FROM THE SIX DESKS"
      />

      {feed.status === 'loading' && (
        <div ref={grid} className="latest-feed__grid" aria-busy="true">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <Skeleton
              key={item}
              variant={item === 0 ? 'card-black' : 'card-spec'}
              surface="black"
            />
          ))}
        </div>
      )}

      {feed.status === 'error' && <ErrorState section="LATEST FEED" retry={feed.retry} />}

      {feed.status === 'ready' && items.length === 0 && (
        <EmptyState hint="NO CURRENT STORIES FROM THE DATA FILE." />
      )}

      {feed.status === 'ready' && items.length > 0 && (
        <div ref={grid} className="latest-feed__grid">
          {items.map((article, index) => (
            <div key={article.id} data-feed-card>
              <ArticleCard article={article} index={index} />
            </div>
          ))}
        </div>
      )}

      <div className="latest-feed__more">
        <Button variant="outline" to="/journal">
          OPEN JOURNAL
        </Button>
      </div>
    </section>
  );
}
