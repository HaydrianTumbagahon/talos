import { Asterisks, ScopeRing } from '../components/motifs/index.js';
import SplitHeading from '../components/motion/SplitHeading.jsx';
import { Button } from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <main className="not-found" data-page data-out>
      <header className="not-found__opener" data-section data-archetype="B">
        <div className="not-found__ring">
          <ScopeRing size={360} numeral="404" ringText="ROUTE *** LOST *** TALOS 2026" />
        </div>
        <div className="not-found__copy">
          <p className="t-micro">ROUTE / UNKNOWN</p>
          <SplitHeading className="t-display-lg">
            PAGE NOT FOUND. THEN → NOW → NOWHERE.
          </SplitHeading>
          <Button to="/journal" variant="outline">
            RETURN TO JOURNAL
          </Button>
        </div>
        <Asterisks className="not-found__asterisks" />
      </header>
    </main>
  );
}
