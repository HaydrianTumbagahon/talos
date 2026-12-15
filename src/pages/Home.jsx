import { useFeed } from '../lib/data.js';
import { Ticker } from '../components/ui/Ticker.jsx';
import Hero from '../sections/Hero.jsx';
import PinnedQuestion from '../sections/PinnedQuestion.jsx';
import LatestJournal from '../sections/LatestJournal.jsx';
import Timeline from '../sections/Timeline.jsx';
import BlueTakeover from '../sections/BlueTakeover.jsx';
import Desks from '../sections/Desks.jsx';
import HardwareGallery from '../sections/HardwareGallery.jsx';
import LatestFeed from '../sections/LatestFeed.jsx';

export default function Home() {
  const feed = useFeed('all');
  const items =
    feed.status === 'ready'
      ? feed.data.slice(0, 8).map((article) => ({
          id: article.id,
          title: article.title,
          to: `/journal/${article.id}`,
        }))
      : [{ id: 'sync', title: 'SYNCING TALOS JOURNAL', to: '/journal' }];

  return (
    <main className="home-page" data-page data-out>
      <Ticker className="home-page__ticker ticker--static" items={items} motion={false} />
      <Hero />
      <PinnedQuestion />
      <LatestJournal />
      <Timeline />
      <BlueTakeover />
      <Desks />
      <HardwareGallery />
      <LatestFeed />
    </main>
  );
}
