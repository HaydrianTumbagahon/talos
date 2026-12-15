import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLine, DitherBar } from '../motifs/index.js';
import SplitHeading from '../motion/SplitHeading.jsx';
import { Button } from './Button.jsx';
import { SpecCard } from './SpecCard.jsx';
import { buildReaderHtml } from '../../lib/readerHtml.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ReaderBody({
  title,
  excerpt,
  markdown,
  author,
  source,
  desk,
  publishedAt,
  readingMinutes,
  canonicalUrl,
  hasBody = true,
  related = [],
  className = '',
}) {
  const root = useRef(null);
  const [progress, setProgress] = useState(0);
  const html = buildReaderHtml(markdown ?? '');

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => setProgress(Math.max(0, Math.min(1, self.progress))),
        });
        return () => trigger.kill();
      });

      media.add('(prefers-reduced-motion: reduce)', () => {
        const update = () => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          setProgress(scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 0);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
      });

      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <article ref={root} className={`reader-body ${className}`.trim()}>
      <header className="reader-body__header">
        <SplitHeading as="h2" className="t-display-md">
          {title}
        </SplitHeading>
        {excerpt && <p className="t-statement reader-body__excerpt">{excerpt}</p>}
      </header>
      <div className="reader-body__layout">
        <aside className="reader-body__meta">
          <dl>
            {desk && (
              <>
                <dt className="t-micro">DESK</dt>
                <dd className="t-micro">{desk}</dd>
              </>
            )}
            {publishedAt && (
              <>
                <dt className="t-micro">DATE</dt>
                <dd className="t-micro tnum">{publishedAt}</dd>
              </>
            )}
            {source && (
              <>
                <dt className="t-micro">SOURCE</dt>
                <dd className="t-micro">{source}</dd>
              </>
            )}
            {readingMinutes != null && (
              <>
                <dt className="t-micro">READ</dt>
                <dd className="t-micro tnum">{readingMinutes} MIN</dd>
              </>
            )}
          </dl>
          <ArrowLine
            className="reader-body__progress"
            orientation="vertical"
            progress={progress}
            startLabel="START"
            endLabel="END"
          />
        </aside>
        {hasBody ? (
          <div className="reader-body__markdown" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <aside className="reader-body__attribution">
            <SpecCard
              title={source ?? 'SOURCE'}
              rows={[
                ...(author ? [{ label: 'AUTHOR', value: author }] : []),
                ...(source ? [{ label: 'SOURCE', value: source }] : []),
              ]}
            >
              {excerpt && <p className="t-body">{excerpt}</p>}
            </SpecCard>
            {canonicalUrl && (
              <Button variant="blue" href={canonicalUrl} target="_blank" rel="noopener noreferrer">
                READ ORIGINAL
              </Button>
            )}
          </aside>
        )}
      </div>
      <footer className="reader-body__end">
        <div className="reader-body__dither">
          <DitherBar blocks={48} />
        </div>
        {author && <p className="t-micro">AUTHOR / {author}</p>}
        {source && <p className="t-micro">SOURCE / {source}</p>}
        {related.length > 0 && (
          <div className="reader-body__related">
            {related.slice(0, 3).map((item, index) => (
              <SpecCard
                key={item.id ?? index}
                title={item.title}
                to={`/journal/${item.id ?? 'devto-123'}`}
                rows={[
                  { label: 'SOURCE', value: item.source ?? 'TALOS' },
                  { label: 'DESK', value: item.desk?.toUpperCase() ?? 'JOURNAL' },
                ]}
              />
            ))}
          </div>
        )}
      </footer>
    </article>
  );
}
