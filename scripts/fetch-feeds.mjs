import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import process from 'node:process';
import { XMLParser } from 'fast-xml-parser';

const DATA_DIR = path.resolve('public/data');
const BODIES_DIR = path.join(DATA_DIR, 'bodies');
const DESKS = ['ai', 'web', 'apps', 'audio', 'gaming'];
const TIMEOUT_MS = 10_000;
const CONCURRENCY = 3;

const DEVTO_TAGS = {
  ai: ['ai', 'machinelearning'],
  web: ['webdev', 'javascript', 'react'],
  apps: ['mobile', 'programming'],
};

const HN_QUERIES = {
  ai: ['artificial intelligence', 'machine learning'],
  web: ['web development', 'javascript', 'browser'],
  apps: ['mobile development', 'developer tools'],
};

const RSS_CANDIDATES = {
  audio: [
    ['What Hi-Fi', 'https://www.whathifi.com/feeds/all'],
    ['Headfonics', 'https://headfonics.com/feed/'],
    ['Engadget Audio', 'https://www.engadget.com/entertainment/audio/rss.xml'],
  ],
  gaming: [
    ['Eurogamer', 'https://www.eurogamer.net/?format=rss'],
    ['Ars Technica Gaming', 'https://arstechnica.com/gaming/feed/'],
    ['Rock Paper Shotgun', 'https://feeds.feedburner.com/rockpapershotgun'],
  ],
};

await mkdir(DATA_DIR, { recursive: true });
await mkdir(BODIES_DIR, { recursive: true });

const htmlEntities = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};

function stripHtml(value = '') {
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|#?[a-z]+);/gi, (match, entity) => {
      const lower = entity.toLowerCase();
      if (lower.startsWith('#x')) return String.fromCodePoint(Number.parseInt(lower.slice(2), 16));
      if (lower.startsWith('#')) return String.fromCodePoint(Number.parseInt(lower.slice(1), 10));
      return htmlEntities[lower] ?? ' ';
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(value, length = 280) {
  const clean = stripHtml(value).replace(/\s+/g, ' ').trim();
  if (clean.length <= length) return clean;
  return `${clean.slice(0, length - 1).trimEnd()}…`;
}

function sha10(value) {
  return createHash('sha1').update(value).digest('hex').slice(0, 10);
}

async function readJson(fileName, fallback = null) {
  try {
    return JSON.parse(await readFile(path.join(DATA_DIR, fileName), 'utf8'));
  } catch {
    return fallback;
  }
}

async function fetchText(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'TalosFeedBot/1.0 (+https://talos.example)' },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJson(url) {
  const text = await fetchText(url);
  return JSON.parse(text);
}

async function mapLimit(items, limit, mapper) {
  const results = new Array(items.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await mapper(items[index], index);
    }
  });
  await Promise.all(workers);
  return results;
}

function newestFirst(items) {
  return [...items].sort((a, b) => {
    const aTime = Date.parse(a.publishedAt || '') || 0;
    const bTime = Date.parse(b.publishedAt || '') || 0;
    return bTime - aTime;
  });
}

function dedupe(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = item.url;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function normalizedArticle({
  id,
  source,
  sourceId,
  desk,
  title,
  excerpt,
  url,
  image,
  author,
  publishedAt,
  tags,
  readingMinutes,
  hasBody,
}) {
  return {
    id,
    source,
    sourceId,
    desk,
    title: stripHtml(title).trim() || 'UNTITLED TECH NOTE',
    excerpt: truncate(excerpt),
    url,
    image: image || null,
    author: stripHtml(author).trim() || null,
    publishedAt: publishedAt || null,
    tags: Array.isArray(tags) ? [...new Set(tags.map((tag) => stripHtml(tag).trim()).filter(Boolean))] : [],
    readingMinutes,
    hasBody,
  };
}

const oldDeskData = {};
for (const desk of DESKS) {
  oldDeskData[desk] = await readJson(`${desk}.json`, []);
}

const sourceSummary = [];
const freshByDesk = { ai: [], web: [], apps: [], audio: [], gaming: [] };

async function devtoFetch(desk) {
  const collected = [];
  for (const tag of DEVTO_TAGS[desk]) {
    const url = `https://dev.to/api/articles?tag=${encodeURIComponent(tag)}&per_page=30`;
    try {
      const articles = await fetchJson(url);
      for (const article of articles) {
        collected.push(
          normalizedArticle({
            id: `devto-${article.id}`,
            source: 'DEV.TO',
            sourceId: String(article.id),
            desk,
            title: article.title,
            excerpt: article.description || article.tag_list?.join(' ') || '',
            url: article.canonical_url || `https://dev.to${article.path}`,
            image: article.cover_image || article.social_image || null,
            author: article.user?.name || article.user?.username || null,
            publishedAt: article.published_at || article.published_timestamp || null,
            tags: article.tag_list || [],
            readingMinutes: null,
            hasBody: false,
          }),
        );
      }
      sourceSummary.push({ name: `Dev.to (${tag})`, ok: true, count: articles.length });
    } catch (error) {
      sourceSummary.push({ name: `Dev.to (${tag})`, ok: false, count: 0 });
      process.stderr.write(`WARNING: dropped Dev.to tag ${tag}: ${error.message}\n`);
    }
  }
  freshByDesk[desk].push(...dedupe(collected));
}

await Promise.all([devtoFetch('ai'), devtoFetch('web'), devtoFetch('apps')]);

async function hackerNewsFetch(desk) {
  const collected = [];
  for (const query of HN_QUERIES[desk]) {
    const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(query)}&tags=story&hitsPerPage=30`;
    try {
      const payload = await fetchJson(url);
      for (const hit of payload.hits ?? []) {
        const canonicalUrl = hit.url || hit.story_url || `https://news.ycombinator.com/item?id=${hit.objectID}`;
        collected.push(
          normalizedArticle({
            id: `hn-${hit.objectID}`,
            source: 'HACKER NEWS',
            sourceId: String(hit.objectID),
            desk,
            title: hit.title,
            excerpt: hit.story_text || hit.comment_text || '',
            url: canonicalUrl,
            image: null,
            author: hit.author || null,
            publishedAt: hit.created_at || null,
            tags: [],
            readingMinutes: null,
            hasBody: false,
          }),
        );
      }
      sourceSummary.push({ name: `Hacker News (${query})`, ok: true, count: payload.hits?.length ?? 0 });
    } catch (error) {
      sourceSummary.push({ name: `Hacker News (${query})`, ok: false, count: 0 });
      process.stderr.write(`WARNING: dropped Hacker News query ${query}: ${error.message}\n`);
    }
  }
  freshByDesk[desk].push(...dedupe(collected));
}

await Promise.all([hackerNewsFetch('ai'), hackerNewsFetch('web'), hackerNewsFetch('apps')]);

const xmlParser = new XMLParser({ ignoreAttributes: false, trimValues: true });

function firstText(value) {
  if (Array.isArray(value)) return firstText(value[0]);
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') return firstText(value['#text'] ?? value.value ?? '');
  return '';
}

function rssItems(payload) {
  if (payload?.rss?.channel?.item) {
    return Array.isArray(payload.rss.channel.item) ? payload.rss.channel.item : [payload.rss.channel.item];
  }
  if (payload?.feed?.entry) {
    return Array.isArray(payload.feed.entry) ? payload.feed.entry : [payload.feed.entry];
  }
  return [];
}

async function rssFetch(desk) {
  for (const [name, url] of RSS_CANDIDATES[desk]) {
    try {
      const xml = await fetchText(url);
      const payload = xmlParser.parse(xml);
      const entries = rssItems(payload);
      if (entries.length === 0) throw new Error('feed returned no entries');

      const collected = entries.slice(0, 40).map((entry) => {
        const atomLink = entry.link;
        let canonicalUrl = '';
        if (typeof atomLink === 'string') canonicalUrl = atomLink;
        else if (Array.isArray(atomLink)) canonicalUrl = atomLink.find((link) => link['@_href'])?.['@_href'] ?? '';
        else if (atomLink?.['@_href']) canonicalUrl = atomLink['@_href'];
        canonicalUrl = canonicalUrl || firstText(entry.guid) || firstText(entry.id);

        const enclosure = entry.enclosure;
        let image = null;
        if (typeof enclosure === 'object') image = enclosure['@_url'] || null;
        if (!image && entry['media:thumbnail']) image = firstText(entry['media:thumbnail']);

        const title = firstText(entry.title);
        const description = firstText(entry.description ?? entry.summary ?? entry.content);
        const date = firstText(entry.pubDate ?? entry.published ?? entry.updated);
        const author = firstText(entry.author?.name ?? entry.dc?.creator ?? entry['dc:creator']);
        const sourceId = sha10(canonicalUrl);

        return normalizedArticle({
          id: `rss-${sourceId}`,
          source: name.toUpperCase(),
          sourceId,
          desk,
          title,
          excerpt: description,
          url: canonicalUrl,
          image,
          author,
          publishedAt: date ? new Date(date).toISOString() : null,
          tags: [],
          readingMinutes: null,
          hasBody: false,
        });
      }).filter((item) => item.url);

      freshByDesk[desk].push(...dedupe(collected));
      sourceSummary.push({ name, ok: true, count: collected.length });
      process.stdout.write(`SOURCE OK: ${name} (${collected.length})\n`);
    } catch (error) {
      sourceSummary.push({ name, ok: false, count: 0 });
      process.stderr.write(`WARNING: dropped RSS feed ${name}: ${error.message}\n`);
    }
  }
}

await Promise.all([rssFetch('audio'), rssFetch('gaming')]);

async function fetchDevtoBodies(desk) {
  const candidates = freshByDesk[desk].filter((item) => item.source === 'DEV.TO').slice(0, 8);
  await mapLimit(candidates, CONCURRENCY, async (article) => {
    try {
      const payload = await fetchJson(`https://dev.to/api/articles/${article.sourceId}`);
      const markdown = typeof payload.body_markdown === 'string' ? payload.body_markdown : '';
      if (!markdown) return;
      const wordCount = stripHtml(markdown).split(/\s+/).filter(Boolean).length;
      article.readingMinutes = Math.max(1, Math.ceil(wordCount / 200));
      article.hasBody = true;
      await writeFile(
        path.join(BODIES_DIR, `${article.id}.json`),
        `${JSON.stringify({ id: article.id, markdown }, null, 2)}\n`,
      );
    } catch (error) {
      process.stderr.write(`WARNING: Dev.to body unavailable for ${article.id}: ${error.message}\n`);
    }
  });
}

await Promise.all([fetchDevtoBodies('ai'), fetchDevtoBodies('web'), fetchDevtoBodies('apps')]);

for (const desk of DESKS) {
  const fresh = newestFirst(dedupe(freshByDesk[desk]));
  if (fresh.length === 0) {
    freshByDesk[desk] = oldDeskData[desk];
  } else {
    const oldForDesk = Array.isArray(oldDeskData[desk]) ? oldDeskData[desk] : [];
    const failedSources = new Set(
      sourceSummary
        .filter((source) => !source.ok)
        .map((source) => source.name.toUpperCase()),
    );
    const preserved = oldForDesk.filter((item) => {
      const sourceName = String(item.source || '').toUpperCase();
      return [...failedSources].some((name) => name.includes(sourceName) || sourceName.includes(name));
    });
    freshByDesk[desk] = newestFirst(dedupe([...fresh, ...preserved])).slice(0, 100);
  }
}

const oldJobs = await readJson('jobs.json', { listings: [], stats: {}, sampleSize: 0, sources: [] });
const jobListings = [];

try {
  const remotive = await fetchJson('https://remotive.com/api/remote-jobs?category=software-dev');
  const jobs = remotive.jobs ?? [];
  for (const job of jobs) {
    const title = stripHtml(job.title);
    const company = stripHtml(job.company_name);
    const location = stripHtml(job.candidate_required_location || 'Remote');
    const remote = /remote/i.test(location) || /remote/i.test(job.category || '');
    jobListings.push({
      id: `remotive-${job.id}`,
      title,
      company,
      location,
      remote,
      tags: Array.isArray(job.tags) ? job.tags : [],
      salary: job.salary ? stripHtml(job.salary) : null,
      publishedAt: job.publication_date || null,
      url: job.url,
      source: 'REMOTIVE',
    });
  }
  sourceSummary.push({ name: 'Remotive', ok: true, count: jobs.length });
} catch (error) {
  sourceSummary.push({ name: 'Remotive', ok: false, count: 0 });
  process.stderr.write(`WARNING: dropped Remotive: ${error.message}\n`);
}

try {
  const arbeitnow = await fetchJson('https://arbeitnow.com/api/job-board-api');
  const jobs = arbeitnow.data ?? [];
  for (const job of jobs) {
    const tags = [job.remote ? 'remote' : null, ...(job.tags ?? [])].filter(Boolean);
    jobListings.push({
      id: `arbeitnow-${job.slug || sha10(job.url)}`,
      title: stripHtml(job.title),
      company: stripHtml(job.company_name),
      location: stripHtml(job.location || 'Remote'),
      remote: Boolean(job.remote) || /remote/i.test(job.location || ''),
      tags,
      salary: job.salary ? stripHtml(job.salary) : null,
      publishedAt: job.created_at ? new Date(job.created_at * 1000).toISOString() : null,
      url: job.url,
      source: 'ARBEITNOW',
    });
  }
  sourceSummary.push({ name: 'Arbeitnow', ok: true, count: jobs.length });
} catch (error) {
  sourceSummary.push({ name: 'Arbeitnow', ok: false, count: 0 });
  process.stderr.write(`WARNING: dropped Arbeitnow: ${error.message}\n`);
}

const jobsOk = sourceSummary.filter((source) => ['Remotive', 'Arbeitnow'].includes(source.name) && source.ok);
const freshJobs = newestFirst(dedupe(jobListings));
if (freshJobs.length === 0 && oldJobs.listings?.length) {
  freshJobs.push(...oldJobs.listings);
}

const tagCounts = new Map();
for (const job of freshJobs) {
  for (const rawTag of job.tags ?? []) {
    const tag = stripHtml(rawTag).toLowerCase();
    if (tag) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
  }
}
const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([tag, count]) => ({ tag, count }));
const remoteCount = freshJobs.filter((job) => job.remote).length;
const remoteRatio = freshJobs.length ? remoteCount / freshJobs.length : 0;

const weekCounts = new Map();
for (const job of freshJobs) {
  const date = job.publishedAt ? new Date(job.publishedAt) : null;
  if (!date || Number.isNaN(date.getTime())) continue;
  const week = new Date(date);
  week.setUTCHours(0, 0, 0, 0);
  week.setUTCDate(week.getUTCDate() - week.getUTCDay());
  const key = week.toISOString().slice(0, 10);
  weekCounts.set(key, (weekCounts.get(key) ?? 0) + 1);
}
const listingsPerWeek = [...weekCounts.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([week, count]) => ({ week, count }));

const jobsPayload = {
  listings: freshJobs,
  stats: { topTags, remoteRatio, listingsPerWeek },
  sampleSize: freshJobs.length,
  sources: [...new Set(jobsOk.map((source) => source.name))],
};

await writeFile(path.join(DATA_DIR, 'jobs.json'), `${JSON.stringify(jobsPayload, null, 2)}\n`);

for (const desk of DESKS) {
  await writeFile(path.join(DATA_DIR, `${desk}.json`), `${JSON.stringify(newestFirst(freshByDesk[desk]), null, 2)}\n`);
}

const allItems = newestFirst(dedupe(DESKS.flatMap((desk) => freshByDesk[desk])));
await writeFile(path.join(DATA_DIR, 'all.json'), `${JSON.stringify(allItems, null, 2)}\n`);

const failedSourceCount = sourceSummary.filter((source) => !source.ok).length;
const sparseDesks = DESKS.filter((desk) => freshByDesk[desk].length < 12);
const stale = failedSourceCount > 0 || sparseDesks.length > 0;

const meta = {
  generatedAt: new Date().toISOString(),
  sources: sourceSummary,
  stale,
  counts: Object.fromEntries(DESKS.map((desk) => [desk, freshByDesk[desk].length])),
  sparseDesks,
};
await writeFile(path.join(DATA_DIR, 'meta.json'), `${JSON.stringify(meta, null, 2)}\n`);

process.stdout.write('\nTalos feed refresh summary\n');
process.stdout.write(`Generated: ${meta.generatedAt}\n`);
for (const desk of DESKS) {
  process.stdout.write(`${desk.toUpperCase()} : ${freshByDesk[desk].length}${freshByDesk[desk].length < 12 ? ' (BELOW 12)' : ''}\n`);
}
process.stdout.write(`JOBS : ${freshJobs.length} listings\n`);
process.stdout.write(`STALE : ${stale ? 'yes' : 'no'}\n`);
for (const source of sourceSummary) {
  process.stdout.write(`${source.ok ? 'OK' : 'DROP'} : ${source.name} (${source.count})\n`);
}
