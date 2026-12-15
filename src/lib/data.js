import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const cache = new Map();
const MINIMUM_LOADING_MS = 400;

function waitMinimum(startedAt) {
  const remaining = MINIMUM_LOADING_MS - (Date.now() - startedAt);
  return remaining > 0
    ? new Promise((resolve) => setTimeout(resolve, remaining))
    : Promise.resolve();
}

function refreshScrollTrigger() {
  requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
}

async function readJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

export function useFeed(key) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(() => {
    const cached = cache.get(`feed:${key}`);
    return cached
      ? { status: 'ready', data: cached.data, meta: cached.meta, retry: () => {} }
      : { status: 'loading', data: null, meta: null, retry: () => {} };
  });

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    const startedAt = Date.now();
    const base = import.meta.env.BASE_URL;

    const load = async () => {
      try {
        const cached = cache.get(`feed:${key}`);
        const [data, meta] = cached
          ? [cached.data, cached.meta]
          : await Promise.all([
              readJson(`${base}data/${key}.json`, controller.signal),
              readJson(`${base}data/meta.json`, controller.signal),
            ]);
        await waitMinimum(startedAt);
        if (controller.signal.aborted) return;

        cache.set(`feed:${key}`, { data, meta });
        setResult({ status: 'ready', data, meta, retry });
        refreshScrollTrigger();
      } catch {
        await waitMinimum(startedAt);
        if (controller.signal.aborted) return;

        const cached = cache.get(`feed:${key}`);
        if (cached) {
          setResult({ status: 'ready', data: cached.data, meta: cached.meta, retry });
          refreshScrollTrigger();
        } else {
          setResult({ status: 'error', data: null, meta: null, retry });
        }
      }
    };

    load();
    return () => controller.abort();
  }, [attempt, key, retry]);

  return result;
}

export function useArticle(id) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({
    status: 'loading',
    article: null,
    body: null,
    retry: () => {},
  });

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    const startedAt = Date.now();

    const load = async () => {
      try {
        const base = import.meta.env.BASE_URL;
        const all =
          cache.get('feed:all')?.data ??
          (await readJson(`${base}data/all.json`, controller.signal));
        if (!cache.has('feed:all')) cache.set('feed:all', { data: all, meta: null });

        const article = all.find((item) => item.id === id);
        if (!article) {
          await waitMinimum(startedAt);
          if (!controller.signal.aborted) {
            setResult({ status: 'empty', article: null, body: null, retry });
            refreshScrollTrigger();
          }
          return;
        }

        let body = null;
        if (article.hasBody) {
          const bodyCacheKey = `body:${id}`;
          body =
            cache.get(bodyCacheKey)?.body ??
            (await readJson(`${base}data/bodies/${id}.json`, controller.signal).then(
              (payload) => payload.markdown,
            ));
          cache.set(bodyCacheKey, { body });
        }

        await waitMinimum(startedAt);
        if (controller.signal.aborted) return;
        setResult({ status: 'ready', article, body, retry });
        refreshScrollTrigger();
      } catch {
        await waitMinimum(startedAt);
        if (controller.signal.aborted) return;
        setResult({ status: 'error', article: null, body: null, retry });
      }
    };

    load();
    return () => controller.abort();
  }, [attempt, id, retry]);

  return result;
}

export function useJobs() {
  const result = useFeed('jobs');
  if (result.status !== 'ready') return result;
  return {
    ...result,
    listings: result.data?.listings ?? [],
    stats: result.data?.stats ?? null,
    sampleSize: result.data?.sampleSize ?? 0,
    sources: result.data?.sources ?? [],
  };
}
