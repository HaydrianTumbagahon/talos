import { TransitionLink } from '../motion/TransitionProvider.jsx';

function ArrowBox() {
  return (
    <span className="ui-button__arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M3 12h16m-6-6 6 6-6 6" strokeLinecap="square" strokeLinejoin="miter" />
      </svg>
    </span>
  );
}

function Crosshair({ iconRef }) {
  return (
    <svg
      ref={iconRef}
      aria-hidden="true"
      className="ui-button__crosshair"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 2v7m0 6v7M2 12h7m6 0h7" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function Button({
  children,
  variant = 'solid',
  size = 'md',
  to,
  href,
  type = 'button',
  disabled = false,
  loading = false,
  circle = false,
  onClick,
  className = '',
  tabIndex,
  iconRef,
  ...props
}) {
  const unavailable = disabled || loading;
  const classes = [
    'ui-button',
    `ui-button--${variant}`,
    `ui-button--${size}`,
    circle && 'ui-button--circle',
    unavailable && 'is-disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      {circle ? (
        <Crosshair iconRef={iconRef} />
      ) : (
        <span className="ui-button__label">{children}</span>
      )}
      {!circle && variant !== 'link' && <ArrowBox />}
      {loading && <span className="sr-only">LOADING</span>}
    </>
  );
  const handleClick = (event) => {
    if (unavailable) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  };
  const common = {
    ...props,
    'aria-busy': loading || undefined,
    'aria-disabled': unavailable || undefined,
    className: classes,
    onClick: handleClick,
    tabIndex: unavailable ? -1 : tabIndex,
  };

  if (to) {
    return (
      <TransitionLink to={to} {...common}>
        {content}
      </TransitionLink>
    );
  }

  if (href) {
    return (
      <a href={href} {...common}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} disabled={unavailable} {...common}>
      {content}
    </button>
  );
}
