import { forwardRef } from 'react';
import { useTransition } from './TransitionContext.js';

export const TransitionLink = forwardRef(function TransitionLink(
  { to, href = to, onClick, children, ...rest },
  ref,
) {
  const { go } = useTransition();

  const handleClick = (event) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.currentTarget.target !== '' ||
      event.currentTarget.hasAttribute('download') ||
      !href ||
      href.includes('#')
    ) {
      return;
    }

    const destination = new URL(href, window.location.href);
    if (
      destination.origin !== window.location.origin ||
      destination.protocol !== window.location.protocol ||
      !['http:', 'https:'].includes(destination.protocol)
    ) {
      return;
    }

    event.preventDefault();
    go(`${destination.pathname}${destination.search}`);
  };

  return (
    <a ref={ref} href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
});
