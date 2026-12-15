import { Asterisks, RegMark } from '../motifs/index.js';

export function SectionHeader({ number, title, claim, className = '' }) {
  return (
    <header className={`section-header ${className}`.trim()}>
      <div className="section-header__meta">
        <span className="section-header__marks" aria-label="Registration marks">
          <RegMark />
          <RegMark />
          <RegMark />
        </span>
        {number && <span className="t-micro tnum">{number}</span>}
        <Asterisks />
      </div>
      <h2 className="t-display-lg">{title}</h2>
      {claim && <p className="t-statement">{claim}</p>}
    </header>
  );
}
