import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFeed } from '../lib/data.js';
import { batchReveal, D, E } from '../lib/motion.js';
import { Ticker } from '../components/ui/Ticker.jsx';
import { Tag } from '../components/ui/Tag.jsx';
import { ArticleCard } from '../components/ui/ArticleCard.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { ErrorState } from '../components/ui/ErrorState.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { StaleBadge } from '../components/ui/StaleBadge.jsx';
import { Asterisks, DitherBar, LensStar, ScopeRing } from '../components/motifs/index.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const desks = [
  ['all', 'ALL'],
  ['ai', 'AI'],
  ['web', 'WEB'],
  ['apps', 'APPS'],
  ['jobs', 'JOBS'],
  ['audio', 'AUDIO'],
  ['gaming', 'GAMING'],
];

export default function Journal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const deskFilter = searchParams.get('desk') ?? 'all';
  const feed = useFeed('all');
  const grid = useRef(null);
  const opener = useRef(null);
  const openerTitleRef = useRef(null);
  const [showing, setShowing] = useState(12);
  const [firstNewIndex, setFirstNewIndex] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    if (firstNewIndex === null) return;
    const firstNew = grid.current?.querySelector('[data-load-more-new]');
    if (!firstNew) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      firstNew.focus({ preventScroll: true });
      firstNew.removeAttribute('data-load-more-new');
    } else {
      firstNew.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
    setIsLoadingMore(false);
  }, [firstNewIndex, showing]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!opener.current) return undefined;
        const openerTitle = openerTitleRef.current;
        if (openerTitle) {
          gsap.set(openerTitle, { yPercent: 110, autoAlpha: 0 });
          gsap.to(openerTitle, {
            yPercent: 0,
            autoAlpha: 1,
            duration: D.text,
            ease: E.out,
          });
        }
      });
      return () => mm.revert();
    },
    { scope: opener },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!grid.current) return undefined;
        batchReveal(grid.current, '[data-journal-card]');
      });
      return () => mm.revert();
    },
    { scope: grid, dependencies: [deskFilter, showing, feed.status, feed.data] },
  );

  const items =
    feed.status === 'ready'
      ? deskFilter === 'all'
        ? feed.data
        : feed.data.filter((article) => article.desk === deskFilter)
      : [];
  const visible = items.slice(0, showing);

  const setDesk = (slug) => {
    setShowing(12);
    setFirstNewIndex(null);
    setIsLoadingMore(false);
    if (slug === 'all') setSearchParams({}, { replace: false });
    else setSearchParams({ desk: slug }, { replace: false });
  };

  const loadMore = () => {
    setFirstNewIndex(showing);
    setIsLoadingMore(true);
    setShowing((current) => Math.min(items.length, current + 12));
  };

  const tickerItems =
    feed.status === 'ready'
      ? feed.data.slice(0, 8).map((article) => ({
          id: article.id,
          title: article.title,
          to: `/journal/${article.id}`,
        }))
      : [{ id: 'journal', title: 'SYNCING THE JOURNAL', to: '/journal' }];

  return (
    <main className="journal-page" data-page>
      <Ticker motion={false} items={tickerItems} className="journal-page__ticker" />
      <header className="journal-opener" ref={opener}>
        <div className="journal-opener__scope" aria-hidden="true">
          <ScopeRing size={220} numeral="26" ringText="TALOS *** JOURNAL *** 2026" />
        </div>
        <div className="journal-opener__copy">
          <p className="t-micro">TALOS / CONTINUOUS FEED</p>
          <h1 ref={openerTitleRef} className="t-display-lg" tabIndex={-1}>
            JOURNAL
          </h1>
          <LensStar width={300} height={60} fill="var(--color-black)" />
        </div>
        <DitherBar className="journal-opener__dither" blocks={32} />
        <Asterisks className="journal-opener__marks" />
      </header>

      <section className="journal-page__content" data-out>
        <div className="journal-page__meta">
          {feed.status === 'ready' && (
            <StaleBadge generatedAt={feed.meta?.generatedAt} stale={Boolean(feed.meta?.stale)} />
          )}
          {feed.status === 'loading' && <span className="t-micro">SYNCING SIGNAL ***</span>}
        </div>

        <nav className="journal-filters" aria-label="Filter journal by desk">
          {desks.map(([slug, label]) => (
            <Tag
              key={slug}
              pressed={deskFilter === slug}
              onClick={() => setDesk(slug)}
              aria-pressed={deskFilter === slug}
            >
              {label}
            </Tag>
          ))}
        </nav>

        {feed.status === 'loading' && (
          <div className="journal-grid" aria-busy="true">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
              <Skeleton
                key={item}
                variant={item === 0 ? 'card-black' : 'card-spec'}
                surface="black"
              />
            ))}
          </div>
        )}

        {feed.status === 'error' && <ErrorState section="JOURNAL" retry={feed.retry} />}

        {feed.status === 'ready' && items.length === 0 && (
          <EmptyState hint="NO STORIES MATCH THIS DESK." onClear={() => setDesk('all')} />
        )}

        {feed.status === 'ready' && items.length > 0 && (
          <>
            <div ref={grid} className="journal-grid" aria-busy={isLoadingMore}>
              {visible.map((article, index) => (
                <div
                  key={article.id}
                  className="journal-grid__card"
                  data-journal-card
                  data-load-more-new={index === firstNewIndex ? 'true' : undefined}
                  tabIndex={index === firstNewIndex ? -1 : undefined}
                >
                  <ArticleCard article={article} index={index} />
                </div>
              ))}
            </div>
            <div className="journal-page__load-more">
              <button
                type="button"
                className="ui-button ui-button--outline ui-button--md"
                disabled={showing >= items.length}
                onClick={loadMore}
              >
                <span className="ui-button__label">
                  {showing >= items.length ? 'ALL ITEMS SHOWN' : 'LOAD MORE'}
                </span>
                {showing < items.length && (
                  <span className="ui-button__arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </button>
              <span className="t-micro tnum" role="status" aria-live="polite" aria-atomic="true">
                SHOWING {visible.length} / {items.length}
              </span>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
