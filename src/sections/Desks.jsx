import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFeed } from '../lib/data.js';
import { D, E, S } from '../lib/motion.js';
import { BlackCard } from '../components/ui/BlackCard.jsx';
import { SpecCard } from '../components/ui/SpecCard.jsx';
import { BlueCard } from '../components/ui/BlueCard.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const desks = [
  { slug: 'ai', label: 'AI', copy: 'MODELS, POLICY, AND THE COST OF SIGNAL.' },
  { slug: 'web', label: 'WEB', copy: 'BROWSERS, FRAMEWORKS, AND SHIPPING STACKS.' },
  { slug: 'apps', label: 'APPS', copy: 'PLATFORMS, MOBILE, AND DESKTOP TOOLS.' },
  { slug: 'jobs', label: 'JOBS', copy: 'TECH WORK, SAMPLE SKILLS, AND REMOTE RATIO.' },
  { slug: 'audio', label: 'AUDIO', copy: 'HEADPHONES, IEMS, DACs, AND MUSIC TECH.' },
  { slug: 'gaming', label: 'GAMING', copy: 'GPUs, DISPLAYS, INPUT, AND HANDHELDS.' },
];

function DeskCard({ desk, index, feed }) {
  const count = feed.status === 'ready' ? (feed.data?.length ?? 0) : null;

  if (index === 0) {
    return (
      <BlackCard title={desk.label} desk="DESK" date="LIVE" to={`/desk/${desk.slug}`}>
        <p className="t-micro">{desk.copy}</p>
        <p className="t-numeral tnum">{count ?? '—'} ITEMS</p>
      </BlackCard>
    );
  }

  if (index === 3) {
    return (
      <BlueCard title={desk.label} to={`/desk/${desk.slug}`}>
        <p className="t-micro">{desk.copy}</p>
        <p className="t-numeral tnum">{count ?? '—'} ITEMS</p>
      </BlueCard>
    );
  }

  return (
    <SpecCard
      title={desk.label}
      to={`/desk/${desk.slug}`}
      rows={[
        { label: 'DESK', value: desk.label },
        { label: 'ITEMS', value: count === null ? 'SYNCING' : String(count) },
      ]}
    >
      <p className="t-micro">{desk.copy}</p>
    </SpecCard>
  );
}

export default function Desks() {
  const root = useRef(null);
  const ai = useFeed('ai');
  const web = useFeed('web');
  const apps = useFeed('apps');
  const jobs = useFeed('jobs');
  const audio = useFeed('audio');
  const gaming = useFeed('gaming');
  const feeds = [ai, web, apps, jobs, audio, gaming];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!root.current) return undefined;
        const cards = [...root.current.querySelectorAll('[data-desk-card]')];
        if (cards.length === 0) return undefined;
        gsap.set(cards, { clipPath: 'inset(100% 0 0 0)', autoAlpha: 0 });

        const intro = gsap.timeline({ paused: true });
        intro.to(cards, {
          clipPath: 'inset(0)',
          autoAlpha: 1,
          duration: D.base,
          stagger: S.cards,
          ease: E.out,
        });

        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top 80%',
          end: 'bottom 20%',
          onEnter: () => intro.timeScale(1).play(),
          onEnterBack: () => intro.timeScale(1).play(),
          onLeave: () => intro.timeScale(2).reverse(),
          onLeaveBack: () => intro.timeScale(2).reverse(),
        });

        return () => {
          trigger.kill();
          intro.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="desks-section"
      data-section
      data-archetype="F"
      aria-labelledby="desks-title"
    >
      <SectionHeader number="07 / 10" title="SIX DESKS" claim="ONE EDITORIAL MAP FOR THE STACK" />
      <div className="desks-section__grid">
        {desks.map((desk, index) => (
          <div key={desk.slug} className="desks-section__card" data-desk-card>
            {feeds[index].status === 'loading' ? (
              <Skeleton
                variant={index === 0 ? 'card-black' : index === 3 ? 'hero-stat' : 'card-spec'}
                surface={index === 3 ? 'blue' : index === 0 ? 'black' : 'lilac'}
              />
            ) : feeds[index].status === 'error' ? (
              <SpecCard
                title={desk.label}
                to={`/desk/${desk.slug}`}
                rows={[{ label: 'DESK', value: 'SIGNAL LOST' }]}
              />
            ) : (
              <DeskCard desk={desk} index={index} feed={feeds[index]} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
