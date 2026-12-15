import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useArticle, useFeed } from '../lib/data.js';
import { ReaderBody } from '../components/ui/ReaderBody.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { ErrorState } from '../components/ui/ErrorState.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { SpecCard } from '../components/ui/SpecCard.jsx';
import { Button } from '../components/ui/Button.jsx';
import { ArrowLine, ScopeRing } from '../components/motifs/index.js';
import { D, E, OFFSET, T } from '../lib/motion.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Reader() {
  const { id } = useParams();
  const articleResult = useArticle(id);
  const allFeed = useFeed('all');
  const root = useRef(null);
  const [progress, setProgress] = useState(0);
  const article = articleResult.article;

  useEffect(() => {
    if (article?.title) {
      document.title = `${article.title} — Talos`;
      let description = document.querySelector('meta[name="description"]');
      if (!description) {
        description = document.createElement('meta');
        description.setAttribute('name', 'description');
        document.head.append(description);
      }
      description.setAttribute('content', article.excerpt || 'Talos technology journal article.');
    }
    return () => {
      document.title = 'Talos — Tech Journal (Demo)';
    };
  }, [article]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const opener = root.current.querySelector('[data-reader-opener]');
        const meta = root.current.querySelector('[data-reader-meta]');
        const body = root.current.querySelector('[data-reader-body]');

        if (!opener || !meta || !body) return undefined;
        gsap.set(opener, { clipPath: 'inset(100% 0 0 0)', autoAlpha: 0 });
        gsap.set(meta, { y: OFFSET.word, autoAlpha: 0 });
        gsap.set(body, { y: OFFSET.word, autoAlpha: 0 });

        const intro = gsap.timeline({ paused: true });
        intro
          .to(
            opener,
            { clipPath: 'inset(0)', autoAlpha: 1, duration: D.base, ease: E.out },
            T.start,
          )
          .to(meta, { y: 0, autoAlpha: 1, duration: D.text, ease: E.out }, T.readerMeta)
          .to(body, { y: 0, autoAlpha: 1, duration: D.text, ease: E.out }, T.readerBody);

        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => intro.timeScale(1).play(),
          onEnterBack: () => intro.timeScale(1).play(),
          onLeave: () => intro.timeScale(2).reverse(),
          onLeaveBack: () => intro.timeScale(2).reverse(),
        });

        const progressTrigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => setProgress(Math.max(0, Math.min(1, self.progress))),
        });

        return () => {
          trigger.kill();
          progressTrigger.kill();
          intro.kill();
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const update = () => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          setProgress(scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 0);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [articleResult.status] },
  );

  if (articleResult.status === 'loading') {
    return (
      <main className="reader-page" data-page data-out>
        <div className="reader-page__loading" aria-busy="true">
          <h1 className="sr-only" tabIndex={-1}>
            LOADING ARTICLE
          </h1>
          <Skeleton variant="reader" surface="black" />
          <Skeleton variant="reader" surface="black" />
        </div>
      </main>
    );
  }

  if (articleResult.status === 'error') {
    return (
      <main className="reader-page" data-page>
        <section className="reader-page__content" data-out>
          <h1 className="sr-only" tabIndex={-1}>
            ARTICLE UNAVAILABLE
          </h1>
          <ErrorState section="ARTICLE" retry={articleResult.retry} />
        </section>
      </main>
    );
  }

  if (articleResult.status === 'empty' || !article) {
    return (
      <main className="reader-page" data-page>
        <section className="reader-page__content" data-out>
          <h1 className="sr-only" tabIndex={-1}>
            ARTICLE NOT FOUND
          </h1>
          <EmptyState hint="THIS ARTICLE ID DOES NOT EXIST." />
          <Button variant="outline" to="/journal">
            RETURN TO JOURNAL
          </Button>
        </section>
      </main>
    );
  }

  const related =
    allFeed.status === 'ready'
      ? allFeed.data
          .filter((item) => item.desk === article.desk && item.id !== article.id)
          .slice(0, 3)
      : [];

  return (
    <main ref={root} className="reader-page" data-page>
      <article className="reader-page__article" data-out>
        <header className="reader-opener" data-reader-opener>
          <div className="reader-opener__scope" aria-hidden="true">
            <ScopeRing size={260} numeral="26" ringText="TALOS *** READER *** 2026" />
          </div>
          <div className="reader-opener__copy">
            <p className="t-micro">
              {article.desk?.toUpperCase() ?? 'JOURNAL'} / {article.source}
            </p>
            <h1 className="t-display-md" tabIndex={-1}>
              {article.title}
            </h1>
          </div>
        </header>

        <div className="reader-page__layout">
          <aside className="reader-page__meta" data-reader-meta>
            <dl>
              <dt className="t-micro">DESK</dt>
              <dd className="t-micro">{article.desk?.toUpperCase() ?? 'JOURNAL'}</dd>
              {article.publishedAt && (
                <>
                  <dt className="t-micro">DATE</dt>
                  <dd className="t-micro tnum">{String(article.publishedAt).slice(0, 10)}</dd>
                </>
              )}
              {article.source && (
                <>
                  <dt className="t-micro">SOURCE</dt>
                  <dd className="t-micro">{article.source}</dd>
                </>
              )}
              {article.readingMinutes != null && (
                <>
                  <dt className="t-micro">READ</dt>
                  <dd className="t-micro tnum">{article.readingMinutes} MIN</dd>
                </>
              )}
            </dl>
            <ArrowLine
              className="reader-page__progress"
              orientation="vertical"
              progress={progress}
              startLabel="START"
              endLabel="END"
            />
          </aside>

          <div className="reader-page__body" data-reader-body>
            {article.hasBody ? (
              <ReaderBody
                title={article.title}
                excerpt={article.excerpt}
                markdown={articleResult.body ?? ''}
                author={article.author}
                source={article.source}
                desk={article.desk?.toUpperCase()}
                publishedAt={article.publishedAt?.slice(0, 10)}
                readingMinutes={article.readingMinutes}
                hasBody
                related={related}
              />
            ) : (
              <div className="reader-page__attribution">
                <SpecCard
                  title={article.source ?? 'SOURCE'}
                  rows={[
                    ...(article.author ? [{ label: 'AUTHOR', value: article.author }] : []),
                    { label: 'SOURCE', value: article.source ?? 'TALOS' },
                  ]}
                >
                  {article.excerpt && <p className="t-body">{article.excerpt}</p>}
                </SpecCard>
                {article.url && (
                  <Button
                    variant="blue"
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    READ ORIGINAL
                  </Button>
                )}
                {related.length > 0 && (
                  <div className="reader-page__related">
                    {related.map((item) => (
                      <SpecCard
                        key={item.id}
                        title={item.title}
                        to={`/journal/${item.id}`}
                        rows={[
                          { label: 'SOURCE', value: item.source ?? 'TALOS' },
                          { label: 'DESK', value: item.desk?.toUpperCase() ?? 'JOURNAL' },
                        ]}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
