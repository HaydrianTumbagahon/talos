export function Tag({
  children,
  pressed: pressedProp,
  'aria-pressed': ariaPressed,
  className = '',
  ...props
}) {
  const pressed = ariaPressed ?? pressedProp ?? false;

  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={`ui-tag${pressed ? ' is-selected' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
