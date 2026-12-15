export function Grain({ className = '' }) {
  return <div aria-hidden="true" className={`grain ${className}`.trim()} data-grain />;
}
