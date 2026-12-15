import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ConcentricIcon, RegMark } from '../motifs/index.js';
import { TransitionLink } from '../motion/TransitionProvider.jsx';
import { getLenis } from '../motion/runtime.js';
import MobileTileReveal from './MobileTileReveal.jsx';

const desks = [
  ['ai', 'AI'],
  ['web', 'WEB'],
  ['apps', 'APPS'],
  ['jobs', 'JOBS'],
  ['audio', 'AUDIO'],
  ['gaming', 'GAMING'],
];

export function Nav({ deskCounts = {} }) {
  const location = useLocation();
  const mobileId = useId();
  const deskGroup = useRef(null);
  const deskButton = useRef(null);
  const mobileToggle = useRef(null);
  const mobilePanel = useRef(null);
  const [desksOpen, setDesksOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    getLenis()?.stop();
    const firstFrame = requestAnimationFrame(() => {
      mobilePanel.current?.querySelector('button, a[href]')?.focus();
    });
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setMobileOpen(false);
      mobileToggle.current?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      cancelAnimationFrame(firstFrame);
      document.removeEventListener('keydown', closeOnEscape);
      if (document.documentElement.dataset.covering !== 'true') getLenis()?.start();
    };
  }, [mobileOpen]);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  const handleDeskBlur = (event) => {
    if (!deskGroup.current?.contains(event.relatedTarget)) setDesksOpen(false);
  };

  const trapMobileFocus = (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [...mobilePanel.current.querySelectorAll('button:not(:disabled), a[href]')];
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const currentDesk = (slug) => location.pathname === `/desk/${slug}`;

  return (
    <>
      <header className="site-nav">
        <TransitionLink className="site-nav__brand" to="/" aria-label="Talos home">
          <ConcentricIcon size={40} tile={false} />
          <span className="t-micro">TALOS</span>
        </TransitionLink>
        <nav className="site-nav__links t-micro" aria-label="Main navigation">
          <TransitionLink
            to="/journal"
            aria-current={location.pathname === '/journal' ? 'page' : undefined}
          >
            + JOURNAL
          </TransitionLink>
          <span className="site-nav__separator" aria-hidden="true">
            ***
          </span>
          <div
            ref={deskGroup}
            className="site-nav__desk-group"
            onMouseEnter={() => setDesksOpen(true)}
            onMouseLeave={() => setDesksOpen(false)}
            onFocus={() => setDesksOpen(true)}
            onBlur={handleDeskBlur}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setDesksOpen(false);
                deskButton.current?.focus();
              }
            }}
          >
            <button
              ref={deskButton}
              type="button"
              className="site-nav__desks-button"
              aria-expanded={desksOpen}
              aria-haspopup="true"
              aria-controls={`${mobileId}-desk-panel`}
              onFocus={() => setDesksOpen(true)}
              onClick={() => setDesksOpen(true)}
            >
              + DESKS
            </button>
            <div id={`${mobileId}-desk-panel`} className="site-nav__desk-panel" hidden={!desksOpen}>
              <span className="site-nav__desk-edge bg-check-seam" aria-hidden="true" />
              {desks.map(([slug, label]) => (
                <TransitionLink
                  key={slug}
                  className="site-nav__desk-link t-statement"
                  to={`/desk/${slug}`}
                  aria-current={currentDesk(slug) ? 'page' : undefined}
                >
                  <span>+ {label}</span>
                  <span className="t-numeral tnum">{deskCounts[slug] ?? '—'}</span>
                </TransitionLink>
              ))}
            </div>
          </div>
          <span className="site-nav__separator" aria-hidden="true">
            ***
          </span>
          <TransitionLink
            to="/about"
            aria-current={location.pathname === '/about' ? 'page' : undefined}
          >
            + ABOUT
          </TransitionLink>
        </nav>
        <button
          ref={mobileToggle}
          type="button"
          className="site-nav__toggle"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
          aria-controls={`${mobileId}-mobile-panel`}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="site-nav__toggle-crosshair" aria-hidden="true" />
        </button>
      </header>
      {mobileOpen && (
        <div
          ref={mobilePanel}
          id={`${mobileId}-mobile-panel`}
          className="site-nav__mobile-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onKeyDown={trapMobileFocus}
        >
          <MobileTileReveal />
          <span className="site-nav__mobile-edge bg-check-seam" aria-hidden="true" />
          <button
            type="button"
            className="site-nav__mobile-close"
            aria-label="Close navigation"
            onClick={() => {
              setMobileOpen(false);
              mobileToggle.current?.focus();
            }}
          >
            ×
          </button>
          <nav aria-label="Mobile navigation">
            <TransitionLink to="/journal" onClick={() => setMobileOpen(false)}>
              + JOURNAL
            </TransitionLink>
            {desks.map(([slug, label]) => (
              <TransitionLink key={slug} to={`/desk/${slug}`} onClick={() => setMobileOpen(false)}>
                + {label}
              </TransitionLink>
            ))}
            <TransitionLink to="/about" onClick={() => setMobileOpen(false)}>
              + ABOUT
            </TransitionLink>
            <RegMark />
          </nav>
        </div>
      )}
    </>
  );
}
