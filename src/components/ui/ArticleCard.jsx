import { BlackCard } from './BlackCard.jsx';
import { BlueCard } from './BlueCard.jsx';
import { PhotoCard } from './PhotoCard.jsx';
import { SpecCard } from './SpecCard.jsx';

export function ArticleCard({ article, index = 0, promo = false, className = '' }) {
  const title = article?.title ?? 'UNTITLED TECH NOTE';
  const desk = article?.desk?.toUpperCase() ?? 'JOURNAL';
  const date = article?.publishedAt
    ? new Date(article.publishedAt).toISOString().slice(0, 10)
    : '2026-12-15';
  const to = `/journal/${article?.id ?? 'devto-123'}`;

  if (promo) {
    return (
      <BlueCard className={className} title={title} to={to}>
        <p className="t-micro">{desk} / OPEN STORY</p>
      </BlueCard>
    );
  }

  if (index === 0) {
    return (
      <BlackCard className={className} title={title} desk={desk} date={date} to={to}>
        <p className="t-micro">{article?.excerpt || 'FIELD NOTE FROM THE CURRENT STACK.'}</p>
      </BlackCard>
    );
  }

  if (article?.image) {
    return (
      <PhotoCard
        className={className}
        title={title}
        src={article.image}
        alt={title}
        seed={`talos-${article?.sourceId ?? 'article'}`}
        to={to}
      />
    );
  }

  return (
    <SpecCard
      className={className}
      title={title}
      to={to}
      rows={[
        { label: 'SOURCE', value: article?.source ?? 'TALOS' },
        { label: 'DATE', value: date },
        ...(article?.readingMinutes
          ? [{ label: 'READ', value: `${article.readingMinutes} MIN` }]
          : []),
        { label: 'DESK', value: desk },
      ]}
    />
  );
}
