import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useJobs } from '../lib/data.js';
import { D, E, S } from '../lib/motion.js';
import { DataChart } from '../components/ui/DataChart.jsx';
import { Tag } from '../components/ui/Tag.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { ErrorState } from '../components/ui/ErrorState.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import DeskOpener from './DeskOpener.jsx';

gsap.registerPlugin(useGSAP);

function JobRow({ job, isNew = false }) {
  return (
    <article className="jobs-row" data-job-row>
      <div>
        <h2
          className="t-statement"
          data-load-more-new={isNew ? 'true' : undefined}
          tabIndex={isNew ? -1 : undefined}
        >
          {job.title}
        </h2>
        <p className="t-micro">
          {job.company} / {job.location}
        </p>
      </div>
      <div className="jobs-row__tags">
        {(job.tags ?? []).slice(0, 4).map((tag) => (
          <span key={tag} className="t-micro">
            {tag}
          </span>
        ))}
      </div>
      <time className="t-micro tnum" dateTime={job.publishedAt ?? undefined}>
        {job.publishedAt ? String(job.publishedAt).slice(0, 10) : 'DATE UNLISTED'}
      </time>
      {job.url && (
        <a
          className="ui-button ui-button--blue ui-button--sm"
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="ui-button__label">APPLY ↗</span>
          <span className="ui-button__arrow" aria-hidden="true">
            →
          </span>
        </a>
      )}
    </article>
  );
}

export default function JobsDesk() {
  const root = useRef(null);
  const jobs = useJobs();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showing, setShowing] = useState(12);
  const [firstNewIndex, setFirstNewIndex] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const selectedTag = searchParams.get('tag') ?? 'all';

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
        const bars = [...root.current.querySelectorAll('[data-chart-bar]')];
        if (bars.length === 0) return undefined;
        gsap.set(bars, { scaleX: 0, transformOrigin: 'left' });
        gsap.to(bars, { scaleX: 1, duration: D.base, stagger: S.cards, ease: E.step });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [jobs.status] },
  );

  if (jobs.status === 'loading') {
    return (
      <div ref={root} className="desk-route" data-page data-out>
        <DeskOpener slug="jobs" />
        <main className="desk-page jobs-desk">
          <div className="jobs-desk__stats">
            {[0, 1, 2].map((item) => (
              <Skeleton key={item} variant="hero-stat" surface="black" />
            ))}
          </div>
          <Skeleton variant="chart" surface="black" />
          <Skeleton variant="chart" surface="black" />
          {[0, 1, 2, 3].map((item) => (
            <Skeleton key={item} variant="row" surface="black" />
          ))}
        </main>
      </div>
    );
  }

  if (jobs.status === 'error') {
    return (
      <div ref={root} className="desk-route" data-page data-out>
        <DeskOpener slug="jobs" />
        <main className="desk-page">
          <ErrorState section="JOBS" retry={jobs.retry} />
        </main>
      </div>
    );
  }

  const listings = jobs.listings ?? [];
  const remoteOnly = selectedTag === 'remote';
  const tagFilter = selectedTag === 'all' || selectedTag === 'remote' ? null : selectedTag;
  const filtered = listings.filter((job) => {
    if (remoteOnly && !job.remote) return false;
    if (tagFilter && !(job.tags ?? []).some((tag) => tag.toLowerCase() === tagFilter.toLowerCase()))
      return false;
    return true;
  });
  const visible = filtered.slice(0, showing);
  const topTags = jobs.stats?.topTags?.slice(0, 6) ?? [];
  const topSkill = topTags[0]?.tag ?? 'TECH';
  const remoteRatio = jobs.stats?.remoteRatio ?? 0;
  const weekLabels = (jobs.stats?.listingsPerWeek ?? []).map((item) => item.week.slice(5));
  const weekValues = (jobs.stats?.listingsPerWeek ?? []).map((item) => item.count);

  const setFilter = (slug) => {
    setShowing(12);
    setFirstNewIndex(null);
    setIsLoadingMore(false);
    if (slug === 'all') setSearchParams({}, { replace: false });
    else setSearchParams({ tag: slug }, { replace: false });
  };

  const loadMore = () => {
    setFirstNewIndex(showing);
    setIsLoadingMore(true);
    setShowing((current) => Math.min(filtered.length, current + 12));
  };

  return (
    <div ref={root} className="desk-route" data-page data-out>
      <DeskOpener slug="jobs" />
      <main className="desk-page jobs-desk">
        <h2 className="sr-only">JOB LISTINGS</h2>
        <div className="jobs-desk__stats" aria-label="Jobs sample statistics">
          <article className="jobs-desk__stat">
            <p className="t-numeral tnum">{jobs.sampleSize}</p>
            <p className="t-micro">SAMPLE SIZE</p>
          </article>
          <article className="jobs-desk__stat">
            <p className="t-numeral tnum">{Math.round(remoteRatio * 100)}%</p>
            <p className="t-micro">REMOTE RATIO</p>
          </article>
          <article className="jobs-desk__stat">
            <p className="t-statement">{topSkill}</p>
            <p className="t-micro">MOST-LISTED SKILL</p>
          </article>
        </div>

        <div className="jobs-desk__charts">
          <DataChart
            variant="bar"
            title="TOP JOB SKILLS"
            labels={topTags.map((item) => item.tag.toUpperCase())}
            values={topTags.map((item) => item.count)}
          />
          <DataChart
            variant="line"
            title="LISTINGS PER WEEK"
            labels={weekLabels}
            values={weekValues}
          />
        </div>

        <nav className="desk-page__filters" aria-label="Filter jobs">
          <Tag pressed={selectedTag === 'all'} onClick={() => setFilter('all')}>
            ALL
          </Tag>
          <Tag pressed={selectedTag === 'remote'} onClick={() => setFilter('remote')}>
            REMOTE
          </Tag>
          {topTags.map((item) => (
            <Tag
              key={item.tag}
              pressed={selectedTag === item.tag}
              onClick={() => setFilter(item.tag)}
            >
              {item.tag.toUpperCase()}
            </Tag>
          ))}
        </nav>

        {filtered.length === 0 ? (
          <EmptyState hint="NO JOBS MATCH THIS FILTER." onClear={() => setFilter('all')} />
        ) : (
          <section className="jobs-desk__rows" aria-label="Job listings" aria-busy={isLoadingMore}>
            {visible.map((job, index) => (
              <JobRow key={job.id} job={job} isNew={index === firstNewIndex} />
            ))}
          </section>
        )}

        {filtered.length > 0 && (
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

        <p className="desk-page__disclaimer t-micro">
          SAMPLE OF {jobs.sampleSize} LISTINGS FROM{' '}
          {(jobs.sources ?? []).join(' AND ') || 'AVAILABLE SOURCES'}. NOT MARKET-WIDE DATA.
        </p>
      </main>
    </div>
  );
}
