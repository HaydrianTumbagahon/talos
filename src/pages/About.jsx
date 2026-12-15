import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { talosCompany, talosTeam, talosValues } from '../data/talos.js';
import { Asterisks, ScopeRing } from '../components/motifs/index.js';
import SplitHeading from '../components/motion/SplitHeading.jsx';
import { PhotoCard } from '../components/ui/PhotoCard.jsx';
import Timeline from '../sections/Timeline.jsx';
import { batchReveal } from '../lib/motion.js';

gsap.registerPlugin(useGSAP);

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const triggers = batchReveal(root.current, '[data-section]:not(.about-opener)');
        return () => triggers.forEach((trigger) => trigger.kill());
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <main ref={root} className="about-page" data-page data-out>
      <header className="about-opener" data-section data-archetype="B">
        <div className="about-opener__ring">
          <ScopeRing size={360} numeral="19" ringText="TALOS *** NORTHBRIDGE *** 2019" />
        </div>
        <div className="about-opener__copy">
          <p className="t-micro">INDEPENDENT JOURNAL / STUDIO</p>
          <SplitHeading className="t-display-lg">TECH CHANGES. CONTEXT STILL MATTERS.</SplitHeading>
          <p className="t-statement">
            Talos reports on the systems people use, build, and depend on.
          </p>
        </div>
        <Asterisks className="about-opener__asterisks" />
      </header>

      <section
        className="about-section about-statement"
        aria-labelledby="about-statement-title"
        data-section
        data-archetype="F"
      >
        <header className="about-section__header">
          <p className="t-micro">
            FOUNDED {talosCompany.founded} / {talosCompany.city.toUpperCase()}
          </p>
          <h2 className="t-display-md" id="about-statement-title">
            A JOURNAL BUILT FOR THE DETAILS.
          </h2>
        </header>
        <p className="about-statement__body t-serif">
          We follow what changes, who it reaches, and what the numbers leave out.
        </p>
        <dl className="about-numbers">
          <div>
            <dt className="t-micro">ARTICLES PUBLISHED</dt>
            <dd className="t-numeral tnum">
              {talosCompany.numbers.articlesPublished.toLocaleString('en-US')}
            </dd>
          </div>
          <div>
            <dt className="t-micro">MONTHLY READERS</dt>
            <dd className="t-numeral tnum">
              {talosCompany.numbers.monthlyReaders.toLocaleString('en-US')}
            </dd>
          </div>
          <div>
            <dt className="t-micro">EDITORIAL DESKS</dt>
            <dd className="t-numeral tnum">{talosCompany.numbers.desks}</dd>
          </div>
        </dl>
      </section>

      <section
        className="about-section about-values"
        aria-labelledby="about-values-title"
        data-section
        data-archetype="F"
      >
        <header className="about-section__header">
          <p className="t-micro">EDITORIAL STANDARD</p>
          <h2 className="t-display-md" id="about-values-title">
            FOUR RULES FOR USEFUL REPORTING.
          </h2>
        </header>
        <ol className="about-values__list">
          {talosValues.map((value, index) => (
            <li key={value}>
              <span className="about-values__index t-numeral tnum" aria-hidden="true">
                0{index + 1}
              </span>
              <p className="t-statement">{value}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="about-section about-team"
        aria-labelledby="about-team-title"
        data-section
        data-archetype="F"
      >
        <header className="about-section__header">
          <p className="t-micro">THE PEOPLE BEHIND THE DESKS</p>
          <h2 className="t-display-md" id="about-team-title">
            SIX PEOPLE. SIX EDITORIAL LENSES.
          </h2>
        </header>
        <div className="about-team__grid">
          {talosTeam.map((person) => (
            <article className="about-team__member" key={person.name}>
              <PhotoCard
                as="div"
                title={person.name}
                alt={`Portrait of ${person.name}, ${person.role}`}
                seed={person.seed}
                width={800}
                height={600}
              />
              <p className="about-team__role t-micro">{person.role}</p>
              <p className="about-team__bio t-body">{person.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <Timeline compact />

      <section
        className="about-notice"
        aria-labelledby="about-notice-title"
        data-section
        data-archetype="E"
      >
        <h2 className="t-display-md" id="about-notice-title">
          A FICTIONAL COMPANY. A REAL DESIGN STUDY.
        </h2>
        <p className="t-statement">TALOS IS A FICTIONAL COMPANY — DEMO PROJECT</p>
      </section>

      <section
        className="about-contact"
        aria-labelledby="about-contact-title"
        data-section
        data-archetype="F"
      >
        <div>
          <p className="t-micro">STUDIO CONTACT</p>
          <h2 className="t-display-md" id="about-contact-title">
            SEND A CLEAR QUESTION.
          </h2>
        </div>
        <a className="about-contact__email t-statement" href={`mailto:${talosCompany.contact}`}>
          {talosCompany.contact}
        </a>
      </section>
    </main>
  );
}
