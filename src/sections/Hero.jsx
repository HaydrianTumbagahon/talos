import { useRef } from 'react';
import { useFeed } from '../lib/data.js';
import {
  ArrowLine,
  Barcode,
  ConcentricIcon,
  DitherBar,
  ExitSign,
  LensStar,
  Sawtooth,
  ScopeRing,
  Sunburst,
} from '../components/motifs/index.js';
import ScatterStatement from '../components/motion/ScatterStatement.jsx';
import { HeroSpec } from '../components/ui/HeroSpec.jsx';
import { StackedTitle } from '../components/ui/StackedTitle.jsx';
import { useHeroMotion } from './useHeroMotion.js';

const ringWords = [
  [
    { text: 'IS', col: 2, row: 3, align: 'left' },
    { text: 'THE', col: 7, row: 3, align: 'right' },
  ],
  [
    { text: 'FUTURE', col: 2, row: 3, align: 'left' },
    { text: 'ALREADY', col: 6, row: 5, align: 'right' },
  ],
  [{ text: 'SHIPPED?', col: 4, row: 5, span: 5, align: 'center' }],
];

export default function Hero() {
  const feed = useFeed('all');
  const root = useRef(null);
  useHeroMotion(root);

  return (
    <section ref={root} className="hero-poster" data-section data-archetype="B" data-hero>
      <div className="hero-poster__split">
        <div className="hero-poster__photo photo" data-layer="photo">
          <img
            src="https://picsum.photos/seed/talos-hero/1400/1800"
            alt="Grayscale Talos editorial field"
            width="1400"
            height="1800"
            loading="eager"
            decoding="async"
            data-hero-photo
          />
          <div className="hero-poster__mosaic" aria-hidden="true" data-pixel-mosaic>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((block) => (
              <span key={block} />
            ))}
          </div>
          <ExitSign className="hero-poster__exit hero-poster__exit--photo" />
          <Sawtooth className="hero-poster__sawtooth" />
          <div className="hero-poster__blue-bar" aria-hidden="true" />
          <Barcode className="hero-poster__barcode" />
        </div>

        <div className="hero-poster__seam bg-check-seam" aria-hidden="true" data-layer="seam" />

        <div className="hero-poster__rings" data-layer="rings">
          {ringWords.map((words, index) => (
            <div className="hero-poster__ring" key={index} data-ring-index={index + 1}>
              <ScopeRing
                size={480}
                numeral="26"
                labelLeft="180"
                labelRight="270"
                ringText={index === 2 ? 'TALOS *** 2026' : undefined}
              />
              <ScatterStatement
                words={words}
                label="IS THE FUTURE ALREADY SHIPPED?"
                className="hero-poster__statement"
              />
            </div>
          ))}
        </div>

        <StackedTitle />

        <aside className="hero-poster__black-card" data-layer="black-card">
          <Sunburst className="hero-poster__sunburst" idle fill="var(--color-ray)" />
          <ConcentricIcon className="hero-poster__concentric" size={156} tile={false} />
          <div className="hero-poster__card-labels t-micro" aria-hidden="true">
            <span>LEGACY</span>
            <span>NOW</span>
          </div>
          <ArrowLine className="hero-poster__arrow" orientation="vertical" />
        </aside>

        <div className="hero-poster__panel bg-stripes" data-layer="panel">
          <ExitSign className="hero-poster__exit hero-poster__exit--panel" surface="blue" />
          <div className="hero-poster__panel-checkers bg-check-blue" aria-hidden="true" />
          <p className="hero-poster__panel-copy t-justify">
            + + + THE BEST TIME TO BUILD IS ——— NOW.
          </p>
          <StackedTitle blue />
          <div className="hero-poster__lens-stars" aria-label="2008 through 2026">
            {[0, 1, 2].map((row) => (
              <div className="hero-poster__lens-row" key={row}>
                {[0, 1, 2].map((star) => (
                  <LensStar key={star} width={220} height={44} fill="var(--color-black)" />
                ))}
              </div>
            ))}
            <p className="t-micro">
              2008 <span aria-hidden="true">…</span> 2026
            </p>
          </div>
          <HeroSpec feed={feed} />
          <DitherBar className="hero-poster__dither" blocks={32} />
        </div>

        <div className="hero-poster__baseline" aria-hidden="true" />
      </div>
    </section>
  );
}
