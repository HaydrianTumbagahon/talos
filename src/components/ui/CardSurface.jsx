import { TransitionLink } from '../motion/TransitionProvider.jsx';

export default function CardSurface({
  as: Element = 'article',
  to,
  href,
  onClick,
  rootRef,
  className,
  children,
  ...props
}) {
  if (to) {
    return (
      <TransitionLink ref={rootRef} className={className} onClick={onClick} to={to} {...props}>
        {children}
      </TransitionLink>
    );
  }

  if (href) {
    return (
      <a ref={rootRef} className={className} href={href} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  if (onClick) {
    return (
      <button ref={rootRef} className={className} onClick={onClick} type="button" {...props}>
        {children}
      </button>
    );
  }

  return (
    <Element ref={rootRef} className={className} {...props}>
      {children}
    </Element>
  );
}
