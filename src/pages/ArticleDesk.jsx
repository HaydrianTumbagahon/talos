import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFeed } from '../lib/data.js';
import { batchReveal, D, E } from '../lib/motion.js';
import { ArticleCard } from '../components/ui/ArticleCard.jsx';
import { Carousel } from '../components/ui/Carousel.jsx';
import { Gallery } from '../components/ui/Gallery.jsx';
import { Tag } from '../components/ui/Tag.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { ErrorState } from '../components/ui/ErrorState.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import DeskOpener from './DeskOpener.jsx';
import { mediaItems } from './deskData.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ArticleDesk({ slug }) {
  const root = useRef(null);
  const feed = useFeed(slug);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTag = searchParams.get('tag') ?? 'all';
  const [showing, setShowing] = useState(12);
  const [firstNewIndex, setFirstNewIndex] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    if (firstNewIndex === null) return;
    const firstNew = root.current?.querySelector('[data-load-more-new]');
    if (!firstNew) return;
    firstNew.scrollIntoView({ block: 'center', behavior: 'auto' });
    firstNew.focus({ preventScroll: true });
    setIsLoadingMore(false);
  }, [firstNewIndex, showing]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const opener = root.current.querySelector('[data-desk-opener]');
        const cardTriggers = root.current.querySelector('[data-desk-card]')
          ? batchReveal(root.current, '[data-desk-card]')
          : [];
        if (opener) gsap.set(opener, { clipPath: 'inset(100% 0 0 0)', autoAlpha: 0 });
        const intro = gsap.timeline({ paused: true });
        if (opener)
          intro.to(
            opener,
            { clipPath: 'inset(0)', autoAlpha: 1, duration: D.base, ease: E.out },
            0,
          );
        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => intro.play(),
          onEnterBack: () => intro.play(),
          onLeave: () => intro.reverse(),
          onLeaveBack: () => intro.reverse(),
        });
        return () => {
          trigger.kill();
          intro.kill();
          cardTriggers.forEach((cardTrigger) => cardTrigger.kill());
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [feed.status, selectedTag] },
  );

  const data = feed.status === 'ready' ? feed.data : [];
  const tags = [...new Set(data.flatMap((article) => article.tags ?? []).filter(Boolean))].slice(
    0,
    8,
  );
  const activeTag = selectedTag === 'all' ? null : selectedTag;
  const filtered = activeTag
    ? data.filter((article) =>
        (article.tags ?? []).some((tag) => tag.toLowerCase() === activeTag.toLowerCase()),
      )
    : data;
  const visible = filtered.slice(0, showing);

  const setFilter = (tag) => {
    setShowing(12);
    setFirstNewIndex(null);
    setIsLoadingMore(false);
    if (tag === 'all') setSearchParams({}, { replace: false });
    else setSearchParams({ tag }, { replace: false });
  };

  const loadMore = () => {
    setFirstNewIndex(showing);
    setIsLoadingMore(true);
    setShowing((current) => Math.min(filtered.length, current + 12));
  };

  const deskMedia = mediaItems[slug];
  const carouselItems = feed.status === 'ready' ? feed.data.slice(0, 6) : [];

  return (
    <div ref={root} className="desk-route" data-page data-out>
      <DeskOpener slug={slug} />
      <main className="desk-page">
        <h2 className="sr-only">{slug.toUpperCase()} STORIES</h2>
        <nav className="desk-page__filters" aria-label={`Filter ${slug} stories`}>
          <Tag pressed={selectedTag === 'all'} onClick={() => setFilter('all')}>
            ALL
          </Tag>
          {tags.map((tag) => (
            <Tag key={tag} pressed={selectedTag === tag} onClick={() => setFilter(tag)}>
              {tag.toUpperCase()}
            </Tag>
          ))}
        </nav>

        {feed.status === 'loading' && (
          <div className="desk-page__grid" aria-busy="true">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <Skeleton
                key={item}
                variant={item === 0 ? 'card-black' : 'card-spec'}
                surface="black"
              />
            ))}
          </div>
        )}

        {feed.status === 'error' && <ErrorState section={slug.toUpperCase()} retry={feed.retry} />}

        {feed.status === 'ready' && filtered.length === 0 && (
          <EmptyState hint="NO STORIES MATCH THIS FILTER." onClear={() => setFilter('all')} />
        )}

        {feed.status === 'ready' && filtered.length > 0 && (
          <div className="desk-page__grid" aria-busy={isLoadingMore}>
            {visible.map((article, index) => (
              <div
                key={article.id}
                className="desk-page__card"
                data-desk-card
                data-load-more-new={index === firstNewIndex ? 'true' : undefined}
                tabIndex={index === firstNewIndex ? -1 : undefined}
              >
                <ArticleCard article={article} index={index} />
              </div>
            ))}
          </div>
        )}

        {feed.status === 'ready' && filtered.length > 0 && (
          <div className="desk-page__load-more">
            <button
              type="button"
              className="ui-button ui-button--outline ui-button--md"
              disabled={showing >= filtered.length}
              onClick={loadMore}
            >
              <span className="ui-button__label">
                {showing >= filtered.length ? 'ALL ITEMS SHOWN' : 'LOAD MORE'}
              </span>
            </button>
            <span className="t-micro tnum" role="status" aria-live="polite" aria-atomic="true">
              SHOWING {visible.length} / {filtered.length}
            </span>
          </div>
        )}

        {(slug === 'audio' || slug === 'gaming') && feed.status === 'ready' && (
          <>
            <section className="desk-page__media" aria-label={`${slug} gear gallery`}>
              <Gallery items={deskMedia ?? []} />
            </section>
            <section className="desk-page__carousel" aria-label={`${slug} latest stories`}>
              <Carousel
                items={carouselItems}
                renderSlide={(article, index) => <ArticleCard article={article} index={index} />}
              />
            </section>
          </>
        )}

        {feed.status === 'ready' && (
          <p className="desk-page__stale">
            {feed.meta?.stale ? '*** STALE *** ' : ''}
            LAST SYNC{' '}
            {feed.meta?.generatedAt
              ? String(feed.meta.generatedAt).slice(0, 16).replace('T', ' ')
              : 'UNKNOWN'}{' '}
            UTC
          </p>
        )}
      </main>
    </div>
  );
}
