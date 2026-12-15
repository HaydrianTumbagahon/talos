import { ErrorState } from './ErrorState.jsx';
import { Skeleton } from './Skeleton.jsx';
import { StaleBadge } from './StaleBadge.jsx';

export function HeroSpec({ feed }) {
  if (feed.status === 'loading') {
    return (
      <div className="hero-spec" data-spec="loading">
        <Skeleton variant="hero-stat" surface="lilac" />
      </div>
    );
  }

  if (feed.status === 'error') {
    return (
      <div className="hero-spec" data-spec="error">
        <ErrorState section="LIVE JOURNAL" retry={feed.retry} />
      </div>
    );
  }

  if (feed.status === 'empty' || !feed.data?.length) {
    return (
      <div className="hero-spec" data-spec="empty">
        <p className="t-card-title">NO JOURNAL SIGNAL</p>
        <p className="t-micro">*** 0 ARTICLES ***</p>
      </div>
    );
  }

  return (
    <article className="hero-spec" data-spec="ready" aria-label="Live journal sync">
      <header className="hero-spec__header">
        <p className="t-card-title">LIVE JOURNAL</p>
        <span className="hero-spec__count t-numeral tnum">{feed.data.length}</span>
      </header>
      <dl className="hero-spec__rows">
        <div>
          <dt className="t-micro">ARTICLES</dt>
          <dd className="t-micro tnum">{feed.data.length}</dd>
        </div>
        <div>
          <dt className="t-micro">LAST SYNC</dt>
          <dd>
            <StaleBadge generatedAt={feed.meta?.generatedAt} stale={Boolean(feed.meta?.stale)} />
          </dd>
        </div>
      </dl>
    </article>
  );
}
