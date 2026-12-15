import { Asterisks, LensStar, ScopeRing, Star4 } from '../components/motifs/index.js';
import { getDeskConfig } from './deskData.js';

export default function DeskOpener({ slug }) {
  const config = getDeskConfig(slug);
  return (
    <header className="desk-opener" data-desk-opener>
      <div className="desk-opener__scope">
        <ScopeRing size={320} numeral={config.numeral} ringText={config.ring} />
      </div>
      <div className="desk-opener__copy">
        <p className="t-micro">DESK / {slug.toUpperCase()}</p>
        <h1 className="t-display-lg" tabIndex={-1}>
          {slug.toUpperCase()}
        </h1>
        <p className="t-statement">{config.statement}</p>
        {slug === 'audio' || slug === 'gaming' ? (
          <Star4 size={64} fill="var(--color-blue-500)" />
        ) : (
          <LensStar width={300} height={60} fill="var(--color-lilac)" />
        )}
      </div>
      <Asterisks className="desk-opener__asterisks" />
    </header>
  );
}
