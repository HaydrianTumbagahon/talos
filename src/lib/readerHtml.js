import DOMPurify from 'dompurify';
import { marked } from 'marked';

export function buildReaderHtml(markdown) {
  const parsed = marked.parse(markdown ?? '', { gfm: true, breaks: false });
  const sanitized = DOMPurify.sanitize(parsed, { USE_PROFILES: { html: true } });
  const documentFragment = new DOMParser().parseFromString(sanitized, 'text/html');

  documentFragment.querySelectorAll('h1').forEach((node) => {
    const heading = documentFragment.createElement('h2');
    heading.replaceChildren(...node.childNodes);
    node.replaceWith(heading);
  });
  documentFragment.querySelectorAll('h2').forEach((node) => node.classList.add('t-display-md'));
  documentFragment.querySelectorAll('h3').forEach((node) => node.classList.add('t-statement'));
  documentFragment.querySelectorAll('p').forEach((node) => node.classList.add('t-body'));
  documentFragment
    .querySelectorAll('blockquote')
    .forEach((node) => node.classList.add('reader-blockquote'));
  documentFragment.querySelectorAll('pre').forEach((node) => node.classList.add('reader-code'));
  documentFragment.querySelectorAll('code').forEach((node) => node.classList.add('t-micro'));

  documentFragment.querySelectorAll('a').forEach((node) => {
    const href = node.getAttribute('href') ?? '';
    node.classList.add('reader-link');
    if (/^https?:\/\//.test(href)) {
      node.setAttribute('target', '_blank');
      node.setAttribute('rel', 'noopener noreferrer');
      node.insertAdjacentHTML('beforeend', '<span aria-hidden="true"> ↗</span>');
    }
  });

  documentFragment.querySelectorAll('ul, ol').forEach((node) => node.classList.add('reader-list'));
  documentFragment.querySelectorAll('img').forEach((node) => {
    node.classList.add('reader-image');
    node.setAttribute('loading', 'lazy');
    node.setAttribute('decoding', 'async');
    const figure = documentFragment.createElement('figure');
    figure.className = 'photo reader-photo';
    figure.append(node);
    node.parentElement?.replaceWith(figure);
  });

  return documentFragment.body.innerHTML;
}
